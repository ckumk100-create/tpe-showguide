/* 開場：認識 TPE48 的契機 → 不知道怎麼進一步 → 來看公演。播完自動接第 1 站。人物都是原創 Q 版。 */
const Opening=(()=>{
const K='#2a0418',S='#ffd9c0';
/* 圖形：粗墨線、平塗 */
const p=(d,c,w=5,x='')=>`<path d="${d}" fill="${c}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const f=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`;
const l=(d,c=K,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const r=(x,y,w,h,q,c,s=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"${s?` stroke="${K}" stroke-width="${s}"`:''}/>`;
const e=(x,y,a,b,c,s=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${s?` stroke="${K}" stroke-width="${s}"`:''}/>`;
const g=(tr,s,c='',st='')=>`<g transform="${tr}"><g${c?` class="${c}"`:''}${st?` style="${st}"`:''}>${s}</g></g>`;
const t=(x,y,s,z,c,a='middle',w=900)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="${w}">${s}</text>`;
/* 同一個畫面，五張圖（活動、主持人兩場、IG、電視）依序出現：剛出現的最大，下一張來了才縮小，疊到旁邊。
   SIZE 是每張圖的原始大小；place() 給出每一格每張圖的 [中心 x, 中心 y, 寬度, 轉角]，主角 hero 是 [x, y, 縮放] */
const SIZE={a:[480,430],m:[480,430],b:[330,560],c:[480,392]},ART={a:()=>FineArt.park(),m:()=>FineArt.host(0),b:()=>FineArt.follow(),c:()=>FineArt.zap()};
function place(W,H){
 /* fit：放大那張圖的寬度，不超過可用的寬和高 */
 const fit=(k,w,h)=>Math.min(w,h*SIZE[k][0]/SIZE[k][1]);
 if(W>860){const L=W*.17,big=fit('a',W*.56,H-52),y=H/2,sm=Math.min(W*.29,360),ph=fit('b',W,H-34);return{
  a:{a:[W*.4,y,big,-2],hero:[W*.84,H-140,.95]},
  m:{a:[L,H*.29,sm,-5],m:[W*.49,y,big,2],hero:[W*.87,H-140,.86]},
  b:{a:[L,H*.27,sm,-5],m:[L+6,H*.73,sm,4],b:[W*.56,y,ph,2],hero:[W*.87,H-140,.86]},
  c:{a:[L*.95,H*.27,sm,-5],m:[L,H*.73,sm,4],b:[W*.86,H*.52,fit('b',W,H-110),4],c:[W*.53,y,fit('c',W*.55,H-60),-1],hero:[W*.5,H+240,.86]},
  h:{a:[W*.15,H*.25,sm*.96,-5],m:[W*.155,H*.72,sm*.96,4],b:[W*.865,H*.53,fit('b',W,H-96),4],c:[W*.51,H*.27,sm*1.02,-2],hero:[W*.51,H-136,.9]}}}
 /* 直式：上面留給右上角的按鈕，下面留給主角的頭 */
 const T=74,B=H-186,X=W/2,h=B-T,y=T+h/2,big=fit('a',W-46,h-24),mid=fit('a',W-110,h-90),s=Math.min(292,h*.6);return{
  a:{a:[X,y,big,-2],hero:[X,H-112,.8]},
  m:{a:[X-140,T+s*.46,s,-6],m:[X+24,B-mid*.45-8,mid,2],hero:[X,H-112,.8]},
  b:{a:[X-150,T+s*.45,s,-6],m:[X+150,T+s*.47,s,5],b:[X+34,T+(H-T-22)/2,fit('b',W,H-T-40),2],hero:[X-206,H-104,.7]},
  c:{a:[X-150,T+s*.45,s,-6],m:[X+150,T+s*.47,s,5],b:[X+150,H-(H-T)*.34,fit('b',W,(H-T)*.64),5],c:[X,T+h*.52,Math.min(W-50,h*1.1),-1],hero:[X-150,H-112,.78]},
  h:{a:[X-150,T+s*.45,s,-6],m:[X+150,T+s*.45,s,5],b:[X+168,H-(H-T)*.33,fit('b',W,(H-T)*.62),5],c:[X-156,Math.min(T+s*1.5,H-244-s*.42),s*.98,4],hero:[X-120,H-116,.8]}}}
function base(W,H){let bg=r(-10,-10,W+20,H+20,0,'#33c9e8',0);for(let y=0;y<H/46+1;y++)for(let x=0;x<W/46+1;x++)bg+=e(x*46+(y%2)*23,y*46,5,5,'#7fe0f3');
 return bg+'<g data-l="hero" class="mv"></g>'+Object.keys(ART).map(k=>`<g data-l="${k}" class="mv"></g>`).join('')+'<g data-l="q"></g>'}
const pic=k=>{const [w,h]=SIZE[k];return`<g class="pin">${r(-w/2-11,-h/2-11,w+22,h+22,5,'#fff',7)}<svg x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${ART[k]()}</svg>${r(-w/2,-h/2,w,h,0,'none',5)}</g>`};
const marks=o=>[[-150,-84,84,-14],[150,-104,100,12],[186,26,62,20]].map((q,i)=>g(`translate(${o[0]+q[0]*o[2]} ${o[1]+q[1]*o[2]}) rotate(${q[3]})`,`<text text-anchor="middle" font-size="${q[2]*o[2]}" font-weight="900" fill="${i===1?'#ff2f7d':'#ffe500'}" stroke="${K}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">？</text>`,'q',`animation-delay:${.05+i*.12}s`)).join('');

/* 來看公演吧 */
function goArt(W,H){const x0=W/2,m=Math.max(W,H),C=['#ff2f7d','#33c9e8','#fff',K];let s=r(-10,-10,W+20,H+20,0,'#ffe500',0),rays='';for(let i=0;i<20;i++){const a=i*18*Math.PI/180,b=a+.16;rays+=`M0 0L${(m*Math.cos(a)).toFixed()} ${(m*Math.sin(a)).toFixed()}L${(m*Math.cos(b)).toFixed()} ${(m*Math.sin(b)).toFixed()}z`}
 s+=g(`translate(${x0} ${H*.46})`,f(rays,'#fff3a0'));
 const ch=(y,c,w,cl)=>`<g class="${cl}">${Array.from({length:Math.ceil(W/110)+3},(_,i)=>`<path d="M${i*110-160} ${y-w}l${w} ${w}l${-w} ${w}" fill="none" stroke="${c}" stroke-width="${w*.52}" stroke-linejoin="miter"/>`).join('')}</g>`;
 s+=ch(H*.13,'#ff2f7d',42,'dash');
 const u=W>860?.64:Math.min(1.05,H/760);
 s+=g(`translate(${x0} ${H-150*u}) scale(${u})`,FineArt.hero('cheer'),'jump');
 for(let i=0;i<70;i++)s+=`<rect class="conf" x="${(i*173)%W}" y="-24" width="${10+i%3*5}" height="${8+i%4*4}" fill="${C[i%4]}" style="--h:${H+60}px;animation-duration:${1.7+i%5*.3}s;animation-delay:${-(i*.41%2.4).toFixed(2)}s"/>`;return s}

/* 標題畫面：開場和第 1 站之間 */
function titleArt(W,H){let s=r(-10,-10,W+20,H+20,0,'#ff2f7d',0);const n=W>860?9:5,w=W/n;for(const top of [1,0])for(let i=0;i<n;i++)s+=top?p(`M${i*w+4} -10H${(i+1)*w-4}V${H*.12}L${(i+.5)*w} ${H*.18}L${i*w+4} ${H*.12}z`,i%2?'#fff':'#ffe500',5):p(`M${i*w+4} ${H+10}H${(i+1)*w-4}V${H*.88}L${(i+.5)*w} ${H*.82}L${i*w+4} ${H*.88}z`,i%2?'#ffe500':'#fff',5);return s}

/* 每一格：[圖, 停留毫秒, 字幕]；圖是文字時，代表在同一個畫面加上那一層 */
const HOST='剛剛學校活動的主持人<wbr>好漂亮，<wbr>口才又好';
const SHOTS=[['a',2500,'活動上<wbr>認識了 TPE48'],['m',2600,HOST],['b',3100,'IG 上自己有關注的成員，<wbr>想更認識'],['c',3400,'電視上看到<wbr>好笑的綜藝節目'],['h',1700,'卻又不知道<wbr>該怎麼進一步'],[goArt,1600,['go','不如就來參加','TPE48 的','公演吧！！']],[titleArt,1250,['tt','<b>TPe</b>:','從零開始的','<b>48</b>場公演生活']]],TITLE=SHOTS.length-1,WAIT=600;/* 全部約 17 秒 */
let done=null;
/* 播放開場；播完或跳過後都會經過標題畫面，轉場結束才算完成 */
function play(only){const still=matchMedia('(prefers-reduced-motion: reduce)').matches,o=document.createElement('div');o.id='open';o.setAttribute('role','region');o.setAttribute('aria-label','開場動畫');
 o.innerHTML='<div class="shots"></div><button id="skip">跳過</button>';document.body.append(o);document.documentElement.classList.add('opening');const app=[document.querySelector('.app'),document.querySelector('.more')];app.forEach(x=>x.inert=true);
 const box=o.firstChild;let cur=-1,tm=0,sheet=null;
 const make=(cls,html)=>{const n=document.createElement('section');n.className='shot '+cls;n.innerHTML='<div class="pic"></div>'+html;box.append(n);const d=n.firstChild,w=d.clientWidth,h=d.clientHeight||1,q=w/h;n.dim=q<600/620?[600,Math.round(600/q)]:[Math.round(620*q),620];return n};
 const fill=(n,s)=>n.firstChild.innerHTML=`<svg viewBox="0 0 ${n.dim[0]} ${n.dim[1]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
 const say=c=>`<span>${c.split('<wbr>').join('</span><span>')}</span>`;
 const paint=(i,snap)=>{const [k,,cap]=SHOTS[i],sn=snap||still?' snap':'';
  if(typeof k==='string'){
   if(!sheet||snap){sheet=make('s'+sn,`<p>${say(cap)}</p>`);fill(sheet,base(...sheet.dim));sheet.at=place(...sheet.dim);
    for(let j=0;j<=i;j++)layer(SHOTS[j][0],1)}
   else{if(cap!==SHOTS[i-1][2]){const c=sheet.lastChild.cloneNode(false);c.innerHTML=say(cap);sheet.lastChild.replaceWith(c)}layer(k)}
   sheet.lastChild.classList.toggle('ask',k==='h');return sheet}
  sheet=null;const n=make(cap[0]+sn,`<h2>${cap.slice(1).map(x=>`<span>${x}</span>`).join('')}</h2>`);fill(n,k(...n.dim));if(k===titleArt)n.insertAdjacentHTML('beforeend','<em>非官方公演教學</em>');return n};
 /* 放上這一格的圖，並把前面的圖移到新的位置（css 的 .mv 會讓它滑過去）；now＝直接到位，不滑 */
 const layer=(k,now)=>{const at=sheet.at[k],el=x=>sheet.querySelector(`[data-l=${x}]`);
  if(k==='a')el('hero').innerHTML=`<g class="bob">${FineArt.hero()}</g>`;if(k==='h'){el('hero').innerHTML=`<g class="tilt">${FineArt.hero('think')}</g>`;el('q').innerHTML=marks(at.hero)}
  for(const x in at){const n=el(x),fresh=!n.firstChild,[X,Y,w,q]=at[x];if(fresh)n.innerHTML=pic(x);n.style.transition=fresh||now?'none':'';n.style.transform=x==='hero'?`translate(${X}px,${Y}px) scale(${w})`:`translate(${X}px,${Y}px) rotate(${q}deg) scale(${(w/(SIZE[x][0]+22)).toFixed(4)})`}};
 return new Promise(ok=>{
  let old=null;const show=i=>{cur=i;const n=paint(i),was=old;old=n;o.dataset.i=i;if(was&&was!==n)setTimeout(()=>was.remove(),500);tm=setTimeout(i===TITLE?end:()=>show(i+1),SHOTS[i][1])};
  const end=()=>{o.classList.add('out');setTimeout(()=>{done=null;removeEventListener('keydown',key,true);removeEventListener('resize',rs);app.forEach(x=>x.inert=false);document.documentElement.classList.remove('opening');o.remove();ok()},still?0:680)};
  const skip=()=>{if(cur>=TITLE)return;clearTimeout(tm);show(TITLE)};done=skip;
  const key=ev=>{if(ev.key==='Escape')skip();if(/^Arrow/.test(ev.key))ev.stopImmediatePropagation();if(/^(Arrow|Page|Home|End)/.test(ev.key)||ev.key===' '&&ev.target===document.body)ev.preventDefault()};
  for(const w of ['wheel','touchmove'])o.addEventListener(w,ev=>ev.preventDefault(),{passive:false});/* 蓋住時不捲動；不能用 overflow:hidden，捲軸一消失一出現，版面就會縮一下 */
  let rt=0;const rs=()=>{clearTimeout(rt);rt=setTimeout(()=>{if(cur<0||!o.isConnected||o.classList.contains('out'))return;const n=paint(cur,1);[...box.children].forEach(x=>x!==n&&x.remove());old=n},150)};
  addEventListener('keydown',key,true);addEventListener('resize',rs);o.lastChild.onclick=skip;
  if(only!=null){cur=only;old=paint(only,1);old.classList.remove('snap');return}
  /* 打開後先停一下，只有背景，第一張圖才出現 */
  old=make('snap','');fill(old,base(...old.dim));tm=setTimeout(()=>show(0),WAIT)})}
return{play,skip:()=>done?.()}})();
