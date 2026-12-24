/* 3D Q 版引擎：材質、角色、鏡頭。look 1–10 對應十種畫法。 */
const LOOK={
 1:{sky:'#9fe3f3',fl:'#9adf7c',sun:1.05,amb:.72,out:0,rough:.55,round:.14},
 2:{sky:'#fff3da',fl:'#b9d98a',sun:.7,amb:.95,out:.018,oc:'#5a4030',toon:1,round:.1},
 3:{sky:'#a9d9de',fl:'#a8d38e',sun:.95,amb:.8,out:.022,oc:'#ffffff',lam:1,round:.02,cut:1},
 4:{sky:'#7cc7f0',fl:'#79c25a',sun:.9,amb:.8,out:.03,oc:'#38284f',lam:1,round:0,px:1},
 5:{sky:'#ffe600',fl:'#ffffff',sun:.8,amb:.75,out:.04,oc:'#15101c',toon:1,round:.03},
 6:{sky:'#fdfbf4',fl:'#fdfbf4',sun:.35,amb:1,out:.05,oc:'#ffffff',lam:1,round:.1,cut:1},
 7:{sky:'#f3c9b4',fl:'#c9d79a',sun:1,amb:.62,out:0,rough:1,round:.2,clay:1},
 8:{sky:'#0d1136',fl:'#20275c',sun:.25,amb:.55,out:0,rough:.6,round:.06,night:1},
 9:{sky:'#8fd3ff',fl:'#3fa34d',sun:1,amb:.68,out:0,rough:.28,round:.02,brick:1},
 10:{sky:'#ffffff',fl:'#ffffff',sun:.12,amb:1.02,out:.016,oc:'#2b1b3d',lam:1,round:.02,line:1}};
class World{
 constructor(cv){
  this.r=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:!!window.__shot});this.r.outputEncoding=THREE.sRGBEncoding;this.r.shadowMap.enabled=true;this.r.shadowMap.type=THREE.PCFSoftShadowMap;
  this.cam=new THREE.PerspectiveCamera(32,1.6,.1,260);this.pos=new THREE.Vector3;this.tgt=new THREE.Vector3;this.still=matchMedia('(prefers-reduced-motion: reduce)').matches}
 begin(look){
  if(this.sc)this.sc.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;if(m){m.map&&m.map.dispose();m.dispose()}});
  this.k=look;this.L=LOOK[look];this.sc=new THREE.Scene;this.mats={};this.ink=null;this.geos={};this.tick=[];this.labels=[];this.t=0;this.post=null;
  const L=this.L;this.sc.background=new THREE.Color(L.sky).convertSRGBToLinear();
  this.amb=new THREE.HemisphereLight('#ffffff',L.night?'#404a9a':L.line?'#ffffff':'#e8d3c5',L.amb*(L.night||L.line?.9:.74));this.sc.add(this.amb);
  const s=this.sun=new THREE.DirectionalLight(L.night?'#8fa0ff':'#fff4e0',L.sun*(L.line||L.night?1:.72));s.castShadow=!L.line;s.shadow.mapSize.set(1536,1536);s.shadow.bias=-.0006;s.shadow.normalBias=.03;const c=s.shadow.camera;c.left=c.bottom=-13;c.right=c.top=13;c.near=1;c.far=60;this.sc.add(s,s.target);
  if(L.clay){const n=document.createElement('canvas');n.width=n.height=128;const g=n.getContext('2d');g.fillStyle='#888';g.fillRect(0,0,128,128);for(let i=0;i<260;i++){const v=90+i*37%90;g.fillStyle=`rgba(${v},${v},${v},.35)`;g.beginPath();g.ellipse(i*53%128,i*89%128,4+i%9,2+i%5,i,0,7);g.fill()}this.bump=new THREE.CanvasTexture(n);this.bump.wrapS=this.bump.wrapT=1000}
 }
 light(x,z){this.sun.position.set(x-7,15,z+10);this.sun.target.position.set(x,0,z)}
 col(c){let q=new THREE.Color(c);return q.convertSRGBToLinear()}
 mat(c,o={}){const L=this.L,key=c+JSON.stringify(o);if(this.mats[key])return this.mats[key];let m;
  let cc=c;if(L.line&&!o.key)cc=o.dark?'#e9e6ee':'#ffffff';if(L.line&&o.key)cc='#ff8fbc';
  const color=this.col(cc);
  if(o.glow){m=new THREE.MeshBasicMaterial({color:this.col(L.line?'#ffd3e4':c)})}
  else if(L.toon){if(!this.ramp){const d=new Uint8Array([150,150,150,255,215,215,215,255,255,255,255,255]);this.ramp=new THREE.DataTexture(d,3,1,THREE.RGBAFormat);this.ramp.minFilter=this.ramp.magFilter=THREE.NearestFilter;this.ramp.needsUpdate=true}m=new THREE.MeshToonMaterial({color,gradientMap:this.ramp})}
  else if(L.lam)m=new THREE.MeshLambertMaterial({color});
  else m=new THREE.MeshStandardMaterial({color,roughness:L.rough,metalness:0,...(L.clay?{bumpMap:this.bump,bumpScale:.05}:{})});
  if(o.op){m.transparent=true;m.opacity=o.op;m.depthWrite=false}if(o.two)m.side=2;return this.mats[key]=m}
 outMat(){if(this.mats.out)return this.mats.out;const m=new THREE.MeshBasicMaterial({color:this.col(this.L.oc),side:THREE.BackSide}),w=this.L.out.toFixed(4);
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`vec3 nn=normal;
#ifdef USE_INSTANCING
nn=mat3(instanceMatrix)*nn;
#endif
vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=modelViewMatrix*mvPosition;mvPosition.xyz+=normalize(normalMatrix*nn)*${w}*(.5+.045*-mvPosition.z);gl_Position=projectionMatrix*mvPosition;`)};return this.mats.out=m}
 /* 幾何 */
 box(w,h,d,r){const L=this.L;r=Math.min(r??L.round,w/2.2,h/2.2,d/2.2);const k=['b',w,h,d,r].join();if(this.geos[k])return this.geos[k];let g;
  if(r<.012)g=new THREE.BoxGeometry(w,h,d);else{const s=new THREE.Shape,a=w/2-r,b=h/2-r;s.absarc(a,b,r*.999,0,Math.PI/2);s.absarc(-a,b,r*.999,Math.PI/2,Math.PI);s.absarc(-a,-b,r*.999,Math.PI,Math.PI*1.5);s.absarc(a,-b,r*.999,Math.PI*1.5,Math.PI*2);const bv=Math.min(r,d/2.05);g=new THREE.ExtrudeGeometry(s,{depth:d-2*bv,bevelEnabled:true,bevelThickness:bv,bevelSize:0,bevelOffset:0,bevelSegments:1,curveSegments:3});
   /* 圓邊：把前後端縮進去 */const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i);if(z<-bv*.5||z>d-2*bv+bv*.5){p.setX(i,p.getX(i)*(1-bv*.9/w*1.1));p.setY(i,p.getY(i)*(1-bv*.9/h*1.1))}}g.translate(0,0,-(d-2*bv)/2);g.computeVertexNormals()}
  if(L.out){const p=g.attributes.position,n=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const v=new THREE.Vector3(p.getX(i)/w,p.getY(i)/h,p.getZ(i)/d);const q=v.clone().set(Math.abs(v.x)>.4?Math.sign(v.x):0,Math.abs(v.y)>.4?Math.sign(v.y):0,Math.abs(v.z)>.4?Math.sign(v.z):0).normalize();n.set([q.x,q.y,q.z],i*3)}const o=g.clone();o.setAttribute('normal',new THREE.BufferAttribute(n,3));g.userData.hull=o}
  return this.geos[k]=g}
 sph(r,a=1){const k='s'+r;return this.geos[k]||(this.geos[k]=this.L.px?new THREE.SphereGeometry(r,8,6):new THREE.SphereGeometry(r,20,14))}
 cyl(a,b,h,n=18){const k=['c',a,b,h,n].join();return this.geos[k]||(this.geos[k]=new THREE.CylinderGeometry(a,b,h,this.L.px?8:n))}
 add(g,c,x=0,y=0,z=0,o={}){const m=new THREE.Mesh(g,this.mat(c,o.m));m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);if(o.s)m.scale.set(...(o.s.length?o.s:[o.s,o.s,o.s]));m.castShadow=!o.flat&&!(o.m&&(o.m.op||o.m.glow));m.receiveShadow=true;
  if(this.L.line&&!o.noout&&!(o.m&&o.m.op)&&/Box|Extrude|Cone/.test(g.type)){const k=g.userData.ed||(g.userData.ed=new THREE.EdgesGeometry(g,35));m.add(new THREE.LineSegments(k,this.ink||(this.ink=new THREE.LineBasicMaterial({color:'#2b1b3d'}))))}
  if(this.L.out&&!o.noout&&!(o.m&&o.m.op)){const e=new THREE.Mesh(g.userData.hull||g,this.outMat());m.add(e)}(o.to||this.sc).add(m);return m}
 B(w,h,d,c,x,y,z,o={}){const m=this.add(this.box(w,h,d,o.rd),c,x,y+h/2,z,o);
  if(this.L.brick&&o.stud!==0&&w>.45&&d>.45)this.studs(w,d,c,x,y+h,z,o.to);return m}
 studs(w,d,c,x,y,z,to){const p=.5,nx=Math.min(40,Math.floor(w/p)),nz=Math.min(40,Math.floor(d/p)),im=new THREE.InstancedMesh(this.cyl(.15,.15,.1,10),this.mat(c),nx*nz),M=new THREE.Matrix4;let i=0;for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)im.setMatrixAt(i++,M.makeTranslation(x+(a-(nx-1)/2)*p,y+.05,z+(b-(nz-1)/2)*p));im.receiveShadow=true;(to||this.sc).add(im)}
 inst(g,c,list,o={}){const im=new THREE.InstancedMesh(g,this.mat(c,o.m),list.length),d=new THREE.Object3D;const put=()=>{list.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.rotation.set(q[4]||0,q[3]||0,q[5]||0);d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.instanceMatrix.needsUpdate=true};put();im.castShadow=!o.flat;im.receiveShadow=true;im.frustumCulled=false;this.sc.add(im);if(this.L.out&&!o.noout){const e=new THREE.InstancedMesh(g.userData.hull||g,this.outMat(),list.length);e.instanceMatrix=im.instanceMatrix;e.frustumCulled=false;this.sc.add(e)}return{im,put,list}}
 /* 2D 圖貼到平面上 */
 pic(svg,w,h,vw,vh,x,y,z,o={}){const c=document.createElement('canvas'),q=o.q||1.6;c.width=vw*q;c.height=vh*q;const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;if(this.L.px)tex.magFilter=THREE.NearestFilter;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.4,side:o.two?2:0}));m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);(o.to||this.sc).add(m);
  const im=new Image;(this.wait=this.wait||[]).push(new Promise(k=>{im.onload=()=>{c.getContext('2d').drawImage(im,0,0,c.width,c.height);tex.needsUpdate=true;k();this.dirty=1};im.onerror=k}));im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${vw}" height="${vh}">${svg}</svg>`);return m}
 /* 角色：o={hair,dress,k,staff,stick} 回傳 group，腳底為原點，高約 1.15 */
 who(o={}){const g=new THREE.Group,L=this.L,b=new THREE.Group;g.add(b);g.userData={b,arms:[],legs:[],seed:Math.random()*9};const u=g.userData,H=o.hair||'#6b4330',D=o.dress||'#ffcf33',S='#ffd9c0',key=o.hero?{m:{key:1}}:{};
  if(L.cut){T=L===LOOK[3]?3:6;const mk=wv=>`<g transform="translate(110 226)"><defs>${DEFS.slice(6,-7)}</defs><g filter="url(#${T===3?'cut':'stick'})">${chibi(H,D,o.k||0,{acc:o.hero?'#ff5c9a':0,wave:wv,both:o.both&&wv})}</g></g>`;
   const p=[0,1].map(v=>this.pic(mk(v),1.3,1.42,220,240,0,.66,0,{to:b,two:1}));p[1].visible=false;u.p=p;const sh=new THREE.Mesh(new THREE.CircleGeometry(.36,16),this.mat('#46566a',{op:.25}));sh.rotation.x=-Math.PI/2;sh.position.y=.012;g.add(sh);this.sc.add(g);return g}
  const box=L.brick,A=(geo,c,x,y,z,q={})=>this.add(geo,c,x,y,z,{to:b,...q});
  if(box){A(this.cyl(.25,.25,.38,16),'#ffd500',0,.86,0);A(this.cyl(.1,.1,.08,10),H,0,1.13,0);A(this.box(.44,.36,.3,.02),D,0,.46,0,key)}
  else{A(this.sph(.33),S,0,.8,0,{s:[1,.94,.96]});if(o.hero){/* 主角：素色上衣、牛仔褲 */A(this.cyl(.15,.235,.3),D,0,.43,0,key);A(this.cyl(.21,.2,.13),'#5f8ccb',0,.235,0)}else A(this.cyl(.13,.31,.42),D,0,.38,0,key);if(!L.line&&!o.hero)A(this.cyl(.315,.325,.06),'#ffffff',0,.18,0,{noout:1})}
  /* 頭髮 */const hs=this.geos.hair||(this.geos.hair=new THREE.SphereGeometry(.365,20,12,0,Math.PI*2,0,Math.PI*.52));
  if(box){A(this.cyl(.28,.28,.16,16),H,0,1.02,0);A(this.box(.54,.36,.16,.02),H,0,.86,-.2)}else{A(hs,H,0,.82,-.025,{r:[-.34,0,0],noout:0});A(this.sph(.3),H,0,.76,-.12,{s:[1.1,1.05,.8],noout:1})}
  const k=o.k||0;if(k===0)[-1,1].forEach(s=>A(this.sph(.13),H,s*.4,.66,-.08,{s:[.85,1.9,.85],r:[0,0,s*.25]}));if(k===1)A(this.box(.66,.5,.22,.1),H,0,.62,-.17,{stud:0});if(k===2)A(this.sph(.14),H,.12,.84,-.42,{s:[.9,2,.9],r:[.4,0,0]});if(k===3)[-1,1].forEach(s=>A(this.sph(.12),H,s*.31,.68,.0,{s:[.8,1.5,1]}));
  if(o.hero){A(this.box(.13,.04,.04,.015),'#ff5c9a',-.24,1.02,.2,{r:[-.5,-.5,.7],m:{key:1}});u.pack=A(this.box(.3,.3,.16,.06),'#ff8f5a',0,.42,-.24,{stud:0,m:{key:1}})}
  if(o.staff){A(this.cyl(.3,.36,.1),'#3a4a7a',0,1.12,0);A(this.box(.13,.17,.02,0),'#ffffff',0,.4,.29,{noout:1})}
  /* 臉 */const f=box?.255:.315;[-1,1].forEach(s=>{A(this.sph(.043),'#2b1b3d',s*.125,.8,f-.012,{s:[.85,1.25,.5],noout:1,flat:1,m:{glow:1}});if(!box)A(this.sph(.05),'#ff9fae',s*.215,.715,f-.058,{s:[1,.6,.4],noout:1,flat:1})});A(this.box(.08,.028,.02,0),'#c4334f',0,.695,f+.002,{noout:1,flat:1,m:{glow:1}});
  [-1,1].forEach(s=>{const a=new THREE.Group;a.position.set(s*(box?.25:.17),box?.6:.52,0);b.add(a);this.add(this.cyl(.055,o.hero?.07:.06,.27,10),box||o.hero?D:S,0,-.13,0,{to:a});this.add(this.sph(.07),box?'#ffd500':S,0,-.27,0,{to:a});a.userData.s=s;a.rotation.z=s*.5;u.arms.push(a);
   if(o.stick&&s>0){this.add(this.cyl(.045,.045,.4,8),o.stick,0,-.48,0,{to:a,m:{glow:1},noout:1})}
   const l=new THREE.Group;l.position.set(s*.1,.2,0);b.add(l);this.add(this.cyl(o.hero?.085:.06,o.hero?.075:.06,.18,8),box?'#0a62b5':o.hero?'#5f8ccb':S,0,-.07,0,{to:l});this.add(this.box(.13,.09,.2,.03),'#ffffff',0,-.155,.03,{to:l,stud:0});u.legs.push(l)});
  this.sc.add(g);return g}
 /* 動作：walk / wave / cheer / dance / bow / idle */
 act(g,t,a){const u=g.userData,s=t+u.seed;if(u.p){const up=(a==='wave'&&!(u.k<.5))||a==='cheer'||(a==='dance'&&Math.sin(s*5)>0);u.p[0].visible=!up;u.p[1].visible=up;u.b.rotation.z=a==='walk'?Math.sin(s*9)*.1:a==='wave'||a==='dance'?Math.sin(s*6)*.09:0;u.b.position.y=a==='walk'?Math.abs(Math.sin(s*9))*.07:a==='dance'||a==='cheer'?Math.abs(Math.sin(s*5))*.12:0;u.b.rotation.x=a==='bow'?.62*(u.k??1):0;return}
  const [L,R]=u.arms,w=Math.sin(s*9);u.b.position.y=0;u.b.rotation.set(0,0,0);let lz=-.4,rz=.4,lx=0,rx=0;u.legs.forEach((l,i)=>l.rotation.x=0);
  if(a==='walk'){lx=w*.7;rx=-w*.7;u.legs[0].rotation.x=-w*.7;u.legs[1].rotation.x=w*.7;u.b.position.y=Math.abs(w)*.05}
  else if(a==='wave'){const q=u.k??1;rz=.4+(2.1+Math.sin(s*8)*.35)*q;u.b.rotation.z=Math.sin(s*4)*.04*q}
  else if(a==='cheer'){rz=2.7+Math.sin(s*5)*.25;lz=-2.7+Math.sin(s*5)*.25;u.b.position.y=Math.abs(Math.sin(s*5))*.06}
  else if(a==='dance'){const q=Math.sin(t*5);rz=1.7+q*.9;lz=-1.7+q*.9;u.b.position.y=Math.abs(Math.cos(t*5))*.12;u.b.rotation.y=q*.3;u.legs[0].rotation.x=q*.4;u.legs[1].rotation.x=-q*.4}
  else if(a==='bow'){const q=u.k??1;u.b.rotation.x=.72*q;lz=-.4+.25*q;rz=.4-.25*q}
  else if(a==='scan'){rz=1.25;lz=-1.25}
  else if(a==='give'){rx=-1.35;lx=-1.35;lz=-.05;rz=.05}
  else{u.b.position.y=Math.sin(s*2)*.012;u.b.scale.y=1+Math.sin(s*2)*.012}
  L.rotation.set(lx,0,lz);R.rotation.set(rx,0,rz)}
 label(s,x,y,z,o={}){this.labels.push({s,p:new THREE.Vector3(x,y,z),...o})}
 size(w,h){this.w=w;this.h=h;const L=this.L;const d=L&&L.px?Math.max(.18,240/w):Math.min(devicePixelRatio||1,window.__shot?1:w<600?2:1.6);this.r.setPixelRatio(d);this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
 look(f,dir,dist,snap){const k=Math.max(1,1.24/this.cam.aspect);this.nT=new THREE.Vector3(...f);this.nP=new THREE.Vector3(...dir).normalize().multiplyScalar(dist*k*(32/this.cam.fov)).add(this.nT);if(snap||this.still){this.tgt.copy(this.nT);this.pos.copy(this.nP)}}
 frame(dt){this.t+=dt;const e=1-Math.exp(-dt*(this.ez||3.2));if(this.nT){this.tgt.lerp(this.nT,e);this.pos.lerp(this.nP,e)}this.tick.forEach(f=>f(this.t,dt));this.post&&this.post();this.cam.position.copy(this.pos);this.cam.lookAt(this.tgt);this.r.render(this.sc,this.cam)}
}
