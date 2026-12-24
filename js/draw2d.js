/* 2D 畫面零件。每個圖形都經過 paint()，同一張圖可以換成十種畫法。 */
let T=1;                       // 目前畫法 1–10
const INK='#2b1b3d',PINK='#ff5c9a';
const hex=c=>{c=c.slice(1);if(c.length<4)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const mix=(a,b,k)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')};
function paint(c,o={}){
  const f=(fill,s,w)=>`fill="${fill}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round"`:''}`;
  if(o.raw)return f(c);
  switch(T){
    case 2:return f(c,mix(c,'#3a2a20',.38),o.w??3);
    case 4:return f(c,o.bg?'':'#38284f',o.w??5);
    case 5:return f(c,o.bg?'':'#15101c',o.w??5);
    case 7:return f(mix(c,'#d9c3ae',.14));
    case 8:return f(mix(c,'#0b0f2e',o.bg?.86:c===SKIN||c==='#ff9fae'?.12:.62),o.bg?'':mix(c,'#ffffff',.15),o.w??3);
    case 9:return f(c,o.bg?'':mix(c,'#1d2733',.4),7);
    case 10:return o.key?f(PINK,INK,o.w??2.6):f('#ffffff',o.bg?'':INK,o.w??2.6);
    default:return f(c);
  }}
const shade=(m,o)=>T===1&&!o?.bg&&!o?.raw?m.replace(/fill="[^"]*"/,'fill="url(#gloss)"'):'';
const el=(m,o)=>m+shade(m,o);
const R=(x,y,w,h,r,c,o)=>el(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${T===4?0:r}" ${paint(c,o)}/>`,o);
const C=(x,y,r,c,o)=>el(`<circle cx="${x}" cy="${y}" r="${r}" ${paint(c,o)}/>`,o);
const E=(x,y,a,b,c,o)=>el(`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${paint(c,o)}/>`,o);
const P=(d,c,o)=>el(`<path d="${d}" ${paint(c,o)}/>`,o);
const lineCol=c=>T===10?INK:T===8?mix(c,'#ffffff',.2):c;
const Ln=(d,c,w=6)=>`<path d="${d}" fill="none" stroke="${lineCol(c)}" stroke-width="${T===10?Math.min(w,2.6):w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* 粗膠囊（手臂、手指），有外框的畫法先畫外框 */
const Cap=(d,c,w)=>{const out={2:mix(c,'#3a2a20',.38),4:'#38284f',5:'#15101c',8:c===SKIN?'#ff8fc0':c,10:INK}[T],k=T===10||T===8?5:T===2?6:9;
  const inn=T===8?mix(c,'#0b0f2e',c===SKIN?.12:.62):T===10?'#ffffff':T===7?mix(c,'#d9c3ae',.14):c;
  const s=(col,ww)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${ww}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return(out?s(out,w+k):'')+s(inn,w)};
const G=(tr,s,x='')=>`<g transform="${tr}" ${x}>${s}</g>`;
const O=(s,x='')=>`<g class="obj" ${T===3?'filter="url(#cut)"':T===6?'filter="url(#stick)"':''} ${x}>${s}</g>`;
const tx=(x,y,s,z=20,c='#2b1b3d',a='start',w=700,x2='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="${w}" ${x2}>${s}</text>`;
const SKIN='#ffd9c0';

/* 介面色：手機、機台螢幕裡用的 */
const UI=()=>({
 1:{bg:'#fff',ink:'#3b2450',ac:'#ff4f8f',on:'#fff',soft:'#ffe7f0',alt:'#27b3c9',mark:'#ffe14d',r:16},
 2:{bg:'#fffaf0',ink:'#4a3426',ac:'#e4572e',on:'#fff',soft:'#fdeccd',alt:'#3f8f6b',mark:'#ffd95a',r:14},
 3:{bg:'#fff',ink:'#2f3a5c',ac:'#e24a5b',on:'#fff',soft:'#eaf1f7',alt:'#2c7da0',mark:'#ffd166',r:8},
 4:{bg:'#fbf7dc',ink:'#33264d',ac:'#d63a6a',on:'#fff',soft:'#e9e0b4',alt:'#2f7d5b',mark:'#ffd23f',r:0},
 5:{bg:'#fff',ink:'#15101c',ac:'#e8112d',on:'#fff',soft:'#ededed',alt:'#15101c',mark:'#ffe600',r:4},
 6:{bg:'#fff',ink:'#43345a',ac:'#e8608c',on:'#fff',soft:'#f1ecfb',alt:'#5a78d1',mark:'#ffef7a',r:12},
 7:{bg:'#fff8f0',ink:'#4b3540',ac:'#d9593d',on:'#fff',soft:'#f7e0d2',alt:'#4d8b83',mark:'#ffd36b',r:20},
 8:{bg:'#141a40',ink:'#f3f0ff',ac:'#ff4fa3',on:'#1a0520',soft:'#26306a',alt:'#4fe3ff',mark:'#fff06a',r:14},
 9:{bg:'#fff',ink:'#1d2733',ac:'#d8232a',on:'#fff',soft:'#e8eef4',alt:'#0a62b5',mark:'#ffd500',r:6},
 10:{bg:'#fff',ink:'#2b1b3d',ac:'#ff5c9a',on:'#2b1b3d',soft:'#f4f2f6',alt:'#2b1b3d',mark:'#ffd3e4',r:10}}[T]);
let u=UI();
const U=(x,y,w,h,r,c,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(r,u.r*1.4)}" fill="${c}"${s?` stroke="${s}" stroke-width="${T===5||T===4?4:2.5}"`:''}/>`;
const btn=(x,y,w,h,s,hot=1,z=21)=>U(x,y,w,h,14,hot?u.ac:u.soft,T===5||T===10||T===4?u.ink:'')+tx(x+w/2,y+h/2+z*.36,s,z,hot?u.on:u.ink,'middle',900);
const demo=(y=470,x=135)=>tx(x,y,'練習畫面',13,u.ink,'middle',500,'opacity=".7"');

/* Q 版角色，腳底在 (0,0)，高約 200。成員與主角都是原創造型 */
const CAST=[['#5b3a2e','#ff6f9f',0],['#2d2438','#4fb8d8',1],['#8a4b2d','#ffc53d',2],['#c98544','#8f7ae0',3],['#3c2a52','#5fc08a',0],['#6b2f3c','#ff8f5a',1],['#241d2b','#ef5d7f',2],['#a8693f','#58a6f0',3]];
function chibi(hair,dress,k=0,o={}){
  const b=[['M-50 -118Q-88 -92 -74 -44Q-56 -56 -46 -92z','M50 -118Q88 -92 74 -44Q56 -56 46 -92z'],['M-56 -140Q-70 -60 -50 -44H50Q70 -60 56 -140z'],['M30 -178Q96 -196 82 -116Q74 -82 56 -78Q66 -120 34 -150z'],['M-54 -140Q-64 -84 -46 -74H46Q64 -84 54 -140z']][k].map(d=>P(d,hair)).join('');
  const arm=(s,up)=>Cap(up?`M${s*24} -62Q${s*46} -78 ${s*52} -112`:`M${s*24} -62Q${s*40} -50 ${s*40} -34`,SKIN,13);
  return b+Cap('M-12 -28V-8M12 -28V-8',SKIN,13)+P('M-22 -12h17v12h-22zM5 -12h17l5 12h-22z','#fff')
   +arm(-1,o.both)+arm(1,o.wave||o.both)
   +P(`M-22 -76H22L38 -24Q0 -10 -38 -24z`,dress)+(T===10?'':P('M-38 -24Q0 -10 38 -24l3 8Q0 -2 -41 -16z','#fff',{w:2}))+P('M0 -68l-14 -9v18zM0 -68l14 -9v18z',mix(dress,'#ffffff',.55),{w:2,key:1})
   +C(0,-122,50,SKIN)+P('M-52 -118Q-56 -180 0 -180T52 -118Q40 -128 34 -146Q10 -126 -20 -138Q-34 -124 -52 -118z',hair)
   +(o.acc?P('M-34 -170l-16 -14v22zM-34 -170l14 -16l4 22z',o.acc,{w:2.5,key:1}):'')
   +(o.shut?Ln('M-26 -110q8 -8 16 0M10 -110q8 -8 16 0',INK,4):E(-19,-110,6.5,9,INK,{raw:1})+E(19,-110,6.5,9,INK,{raw:1})+C(-17,-114,2.6,'#fff',{raw:1})+C(21,-114,2.6,'#fff',{raw:1}))
   +E(-33,-96,8,5,'#ff9fae',{raw:1})+E(33,-96,8,5,'#ff9fae',{raw:1})+(o.shut||o.wave?P('M-8 -97Q0 -82 8 -97z','#d9415f',{w:2,key:1}):Ln('M-6 -96q6 6 12 0',INK,3.4));
}
const hero=(o={})=>chibi('#6b4330','#ffcf33',3,{acc:'#ff5c9a',...o});

/* ---------- 背景 ---------- */
const cloud=(x,y,s=1)=>G(`translate(${x} ${y}) scale(${s})`,P('M-62 18a24 24 0 0 1 8-47 36 36 0 0 1 66-10 28 28 0 0 1 46 22 19 19 0 0 1-3 35z','#ffffff',{w:3/s}));
const tree=(x,y,s=1,c='#4fb56a')=>G(`translate(${x} ${y}) scale(${s})`,R(-6,-26,12,28,4,'#9a6540')+C(0,-52,32,c)+C(-10,-62,11,mix(c,'#ffffff',.3),{raw:T!==10,w:1}));
const house=(x,y,s,c,r)=>G(`translate(${x} ${y}) scale(${s})`,R(-26,-44,52,46,5,c)+P('M-36 -42L0 -78L36 -42z',r)+R(-8,-22,16,24,4,'#7b4b38')+R(10,-36,11,11,2,'#bff0ff'));
/* 六角小島 */
const isle=(x,y,s,top,extra='')=>G(`translate(${x} ${y}) scale(${s})`,E(0,58,150,26,'#2aa5c4',{bg:1})+P('M-130 0L-70 42H70L130 0V24L70 68H-70L-130 24z','#d99a62')+P('M-130 0L-70 -42H70L130 0L70 42H-70z',top)+extra);
const ENV={
 sea(W,H){const m=W/2;return R(-20,-20,W+40,H+40,0,'#8fe0f2',{bg:1})+C(W*.86,70,44,'#ffe27a')+cloud(W*.16,95,1.1)+cloud(W*.7,62,.8)
  +R(-20,H*.4,W+40,H,0,'#34b9d3',{bg:1})+[.5,.62,.75].map((k,i)=>[.1,.36,.7,.92].map(q=>Ln(`M${W*q+i*30} ${H*k}q12 -10 24 0t24 0`,'#a6edf5',5)).join('')).join('')
  +isle(m*.32,H*.43,.95,'#8ed66b',tree(-60,0,.9)+house(10,14,1,'#fff1d8','#ff7fa8')+tree(74,2,.6))+isle(W*.86,H*.39,.7,'#ffd86b',house(-20,10,1,'#e9f7ff','#5a8fe0')+tree(56,0,.8,'#3fa77c'))
  +P(`M-20 ${H*.86}Q${W*.25} ${H*.78} ${m} ${H*.85}T${W+20} ${H*.82}V${H+20}H-20z`,'#ffe6ab')+[.08,.2,.88].map((q,i)=>P(`M${W*q} ${H*.93}l7 13 15 2-11 10 3 15-14-7-14 7 3-15-11-10 15-2z`,['#ff8b7a','#ff9cc0','#ffb84d'][i],{key:i===1})).join('')},
 sky(W,H){return R(-20,-20,W+40,H+40,0,'#8ccff5',{bg:1})+cloud(W*.17,130,1.6)+cloud(W*.85,90,1.3)+cloud(W*.8,H*.5,1)+cloud(W*.12,H*.52,.9)
  +G(`translate(${W*.13} ${H*.33}) rotate(14)`,P('M0 -44L30 0L0 58L-30 0z','#ff8a5c',{key:1})+Ln('M0 58q24 30 0 54t0 50','#ffffff',4))
  +G(`translate(${W*.89} ${H*.3})`,E(0,0,32,40,'#ffd24a')+Ln('M0 40v30','#b67a2c',4)+R(-10,68,20,16,4,'#b9794c'))
  +Array.from({length:Math.ceil(W/46)},(_,i)=>P(`M${i*46-20} ${H+20}Q${i*46-6} ${H-90-(i*37%50)} ${i*46+18} ${H-120-(i*53%60)}Q${i*46+20} ${H-60} ${i*46+36} ${H+20}z`,i%2?'#6cc35e':'#4fae58')).join('')
  +[.05,.19,.8,.94].map((q,i)=>G(`translate(${W*q} ${H-76-(i%2)*36})`,[0,72,144,216,288].map(a=>G(`rotate(${a})`,E(0,-14,8,13,i%2?'#ffffff':'#ff9cc4',{w:2,key:!(i%2)}))).join('')+C(0,0,8,'#ffd24a',{w:2}))).join('')},
 room(W,H){return R(-20,-20,W+40,H+40,0,'#ffe9c9',{bg:1})+Array.from({length:Math.ceil(W/80)},(_,i)=>R(i*80,-20,36,H*.74,0,'#ffdfb4',{bg:1})).join('')
  +R(W*.05,54,W*.2,170,10,'#ffffff')+R(W*.05+12,66,W*.2-24,146,6,'#9fdcf5')+cloud(W*.15,130,.6)+P(`M${W*.05-14} 46h${W*.2+28}v18h${-W*.2-28}z`,'#ef8fb0')
  +R(W*.76,60,W*.18,12,3,'#b87b4d')+[0,1,2,3].map(i=>R(W*.775+i*24,16+(i%2)*8,18,44-(i%2)*8,3,['#5aa9e6','#ff6f91','#ffc75f','#7bc47f'][i],{key:i===1})).join('')
  +R(W*.78,104,W*.13,134,6,'#fff')+G(`translate(${W*.845} 232) scale(.6)`,chibi(...CAST[1]))
  +R(-20,H*.72,W+40,H*.4,0,'#d79a63')+R(-20,H*.72,W+40,16,0,'#efb983')+G(`translate(${W*.07} ${H*.76})`,R(-24,-34,48,50,8,'#ff8f6b')+[-1,0,1].map(a=>G(`rotate(${a*28} 0 -30)`,E(0,-60,12,34,'#5cb870'))).join(''))+G(`translate(${W*.93} ${H*.78})`,R(-22,-44,44,48,8,'#7ec8e3')+Ln('M22 -32q22 4 0 24','#7ec8e3',8))},
 desk(W,H){return R(-20,-20,W+40,H+40,0,'#e8b27c',{bg:1})+[.16,.34,.52,.7,.88].map(k=>Ln(`M0 ${H*k}Q${W*.4} ${H*k-12} ${W} ${H*k+6}`,'#d79b62',4)).join('')
  +G(`translate(${W*.13} ${H*.24})`,C(0,0,62,'#ffffff')+C(0,0,46,'#8a5636')+P('M0 18Q-30 -4 -14 -18Q-4 -24 0 -12Q4 -24 14 -18Q30 -4 0 18z','#f3d9bb',{w:2,key:1}))
  +G(`translate(${W*.11} ${H*.7}) rotate(-14)`,R(-60,-74,120,148,8,'#fff')+R(-60,-74,120,30,8,'#ff7f9f',{key:1})+[0,1,2,3,4,5,6,7,8].map(i=>R(-46+(i%3)*34,-30+Math.floor(i/3)*30,22,20,4,i===4?'#ffd84d':'#e9eef6',{w:2})).join(''))
  +G(`translate(${W*.88} ${H*.2})`,[0,60,120,180,240,300].map(a=>G(`rotate(${a})`,E(0,-34,17,36,'#58b46c'))).join('')+C(0,0,20,'#ffb0a0'))+G(`translate(${W*.93} ${H*.66}) rotate(18)`,R(-9,-90,18,150,6,'#5a8fe0')+P('M-9 60h18l-9 26z','#ffdcb5'))},
 cafe(W,H){let s='';for(let y=0;y*70<H+70;y++)for(let x=0;x*70<W+70;x++)if((x+y)%2)s+=R(x*70-10,y*70-10,70,70,0,'#ffc9cf',{bg:1});
  return R(-20,-20,W+40,H+40,0,'#fff1ea',{bg:1})+(T===10?'':s)
  +G(`translate(${W*.14} ${H*.25})`,C(0,0,82,'#ffffff')+C(0,0,60,'#f1d2bd',{w:2})+P('M-34 24L0 -48L40 20Q4 38 -34 24z','#ffe08f')+P('M-34 24Q4 38 40 20l-2 14Q4 52 -33 38z','#ff8b8b')+C(2,-14,12,'#e8394f',{key:1}))
  +G(`translate(${W*.88} ${H*.24})`,C(0,0,70,'#c9e6df')+C(0,0,48,'#ffffff')+C(0,0,38,'#7d4a30')+Ln('M-14 -4q14 -14 28 0t-28 12','#eccda8',5))
  +G(`translate(${W*.12} ${H*.74}) rotate(20)`,R(-52,-36,104,72,10,'#8fc9ba')+R(-40,-8,80,8,3,'#ffffff',{w:1}))+G(`translate(${W*.9} ${H*.7}) rotate(12)`,Ln('M0 -70V60','#c0c5cc',11)+E(0,-84,17,26,'#cfd5db'))},
 train(W,H){const wy=H*.1,wh=H*.42;let c='';for(let i=0;i*64<W;i++){const h=70+(i*71%110);c+=R(i*64,wy+wh-h,54,h+4,2,['#3d4f91','#574089','#2f6f8f'][i%3])+[0,1,2,3].map(k=>R(i*64+9+(k%2)*22,wy+wh-h+14+Math.floor(k/2)*26,12,13,1,'#ffe27a',{w:1.5,raw:T===8,key:k===1&&i%3===0})).join('')}
  return R(-20,-20,W+40,H+40,0,'#cfe0ee',{bg:1})+R(-20,wy,W+40,wh,18,'#26305f')+C(W*.8,wy+52,24,'#ffeaa8')+c+[.02,.34,.66,.98].map(q=>R(W*q-14,-20,28,H*.6,6,'#eef4f9')).join('')
  +R(-20,H*.05,W+40,12,6,'#a9b8c6')+[.14,.26,.76,.88].map(q=>Ln(`M${W*q} ${H*.06}v50`,'#8292a3',7)+`<circle cx="${W*q}" cy="${H*.06+72}" r="20" fill="none" stroke="${lineCol('#ff9f45')}" stroke-width="${T===10?3:9}"/>`).join('')
  +R(-20,H*.6,W+40,H*.2,14,'#3aa7a3')+[.2,.5,.8].map(q=>Ln(`M${W*q} ${H*.6}v${H*.2}`,'#2a8783',5)).join('')+R(-20,H*.8,W+40,H*.3,0,'#7d92a6')},
 city(W,H){let s='';for(let i=0;i*70<W+70;i++){const h=150+(i*97%190);s+=R(i*70-20,H-h,64,h+20,4,['#5a4aa8','#3b63b8','#8a4aa0'][i%3])+Array.from({length:Math.floor(h/36)*2-2},(_,k)=>(i*7+k*5)%3?R(i*70-8+(k%2)*26,H-h+16+Math.floor(k/2)*34,14,16,2,['#ffe27a','#ff8fc0','#7fe8ff'][(i+k)%3],{w:2}):'').join('')}
  return R(-20,-20,W+40,H+40,0,'#2a2f7a',{bg:1})+C(W*.82,92,46,'#fff0b0')+[...Array(26)].map((_,i)=>C(i*173%W,(i*89)%(H*.45),1.5+i%3,'#ffffff',{raw:1})).join('')+s},
 book(W,H){return R(-20,-20,W+40,H+40,0,'#a7d8de',{bg:1})+O(P(`M${W*.03} ${H*.16}Q${W*.27} ${H*.06} ${W/2} ${H*.15}Q${W*.73} ${H*.06} ${W*.97} ${H*.16}V${H*.97}Q${W*.73} ${H*.87} ${W/2} ${H*.96}Q${W*.27} ${H*.87} ${W*.03} ${H*.97}z`,'#fff8ea')+Ln(`M${W/2} ${H*.15}V${H*.96}`,'#e3d3b4',6))
  +O(P(`M${W*.05} ${H*.6}Q${W*.2} ${H*.42} ${W*.36} ${H*.6}T${W*.68} ${H*.58}T${W*.95} ${H*.56}V${H*.9}Q${W*.73} ${H*.83} ${W/2} ${H*.92}Q${W*.27} ${H*.83} ${W*.05} ${H*.92}z`,'#9ccf8a'))+O(tree(W*.12,H*.66,1.4,'#5fae72')+tree(W*.88,H*.64,1.5,'#e79a5b'))+O(cloud(W*.17,H*.25,1)+cloud(W*.84,H*.23,1.1))+O(house(W*.24,H*.7,1.15,'#fdf1d9','#e2655f'))+O(house(W*.77,H*.7,1.15,'#dcecf5','#4f82b8'))},
 burst(W,H,a='#ffe600',b='#ffffff'){let s='';for(let i=0;i<36;i++){const q=i*10*Math.PI/180,q2=q+.085;s+=`<path d="M${W/2} ${H*.5}L${W/2+1300*Math.cos(q)} ${H*.5+1300*Math.sin(q)}L${W/2+1300*Math.cos(q2)} ${H*.5+1300*Math.sin(q2)}z" fill="${a}"/>`}return`<rect x="-20" y="-20" width="${W+40}" height="${H+40}" fill="${b}"/>`+s},
 notebook(W,H,h){let s='';/* h：主角的位置 [x,y,大小]，手機版整個人放在畫面裡的空位 */h=h||[W*.94,H*.9,.75];for(let x=20;x<W;x+=34)s+=`<path d="M${x} -20V${H+20}" stroke="#dbe5f3" stroke-width="2"/>`;for(let y=20;y<H;y+=34)s+=`<path d="M-20 ${y}H${W+20}" stroke="#dbe5f3" stroke-width="2"/>`;
  return`<rect x="-20" y="-20" width="${W+40}" height="${H+40}" fill="#fdfbf4"/>`+s+O(G(`translate(${W*.08} ${H*.12}) rotate(-12)`,P('M0 -34l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z','#ffd34f')))+(h[2]?O(G(`translate(${h[0]} ${h[1]}) rotate(8) scale(${h[2]})`,hero({wave:1}))):'')+O(G(`translate(${W*.07} ${H*.9}) scale(.9)`,P('M0 24Q-44 -10 -20 -30Q-6 -38 0 -18Q6 -38 20 -30Q44 -10 0 24z','#ff7fa5')))},
 bricks(W,H){return R(-20,-20,W+40,H+40,0,'#8fd3ff',{bg:1})+R(-20,H*.68,W+40,H*.4,0,'#3fa34d',{bg:1})+[[.08,130,110,'#ffd500'],[.24,190,90,'#d8232a'],[.8,170,100,'#0a62b5'],[.93,120,110,'#ff8a1f']].map(([q,h,w,c])=>R(W*q-w/2,H*.7-h,w,h,0,c)+[0,1].map(i=>R(W*q-w/2+16+i*(w-56),H*.7-h+24,26,34,0,'#ffffff')).join('')+R(W*q-13,H*.7-46,26,46,0,'#5a3825')).join('')+R(W*.42,40,110,40,0,'#fff',{bg:1})+R(W*.04,60,90,34,0,'#fff',{bg:1})+R(W*.12-20,H*.7+30,40,70,0,'#1d7a36')+R(W*.88-20,H*.7+20,40,70,0,'#1d7a36')},
 plain(W,H){return`<rect x="-20" y="-20" width="${W+40}" height="${H+40}" fill="#fff"/>`+Ln(`M-20 ${H*.78}H${W+20}`,INK,2.6)+`<circle cx="${W*.5}" cy="${H*.46}" r="${H*.4}" fill="#ffe3ee"/>`},
 store(W,H){const sh=(x,w)=>R(x,H*.2,w,H*.52,8,'#f4f7fa')+[0,1,2].map(r=>R(x+8,H*.2+(r+1)*H*.165,w-16,9,2,'#b8c4cf',{w:2})+Array.from({length:Math.floor((w-24)/34)},(_,i)=>i%3===2?R(x+14+i*34,H*.2+(r+1)*H*.165-36,26,36,5,['#ff8b5e','#6cc6b8','#ffd24a'][(i+r)%3]):R(x+16+i*34,H*.2+(r+1)*H*.165-46,20,46,8,['#e85d75','#5aa9e6','#8ac26a','#b58be0'][(i*2+r)%4])).join('')).join('');
  return R(-20,-20,W+40,H+40,0,'#fdf3df',{bg:1})+R(-20,H*.74,W+40,H*.3,0,'#dfe6ea',{bg:1})+R(-20,-20,W+40,H*.14+20,0,'#2f9e76')+R(-20,H*.14,W+40,12,0,'#ff8f3f')+[.2,.5,.8].map(q=>R(W*q-50,H*.155+10,100,10,5,'#ffffff',{w:2})).join('')+sh(W*.02,W*.27)+sh(W*.71,W*.27)}
};

/* ---------- 裝置 ---------- */
/* 手機版：場景畫在 600×560 的範圍裡置中，寬高依實際畫面延伸 */
let MOB=false;
/* 閃亮提示：亮光掃過號碼，旁邊的小星星一閃一閃 */
const shine=L=>L.map(([x,y,w,h],i)=>{const id='sh'+Scene.k++,d=i*.35;return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/></clipPath><g clip-path="url(#${id})"><path class="sweep" style="--w:${w+60}px;animation-delay:${d}s" d="M${x-40} ${y+h}l14-${h}h24l-14 ${h}z" fill="#fff" opacity=".6"/></g>`+[[x+w+3,y,.9],[x-1,y+h,.7],...(i===1?[[x+w*.8,y+h*.5,.7]]:[])].map((q,j)=>`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><path class="twinkle" style="animation-delay:${(d+j*.42).toFixed(2)}s" d="M0-17Q2-2 17 0Q2 2 0 17Q-2 2-17 0Q-2-2 0-17z" fill="#ffe500" stroke="#2b1b3d" stroke-width="2.5" stroke-linejoin="round"/></g>`).join('')}).join('');
class Scene{constructor(W,H){Object.assign(this,{W,H,m:MOB,ox:(W-600)/2,oy:(H-560)/2,a:'',u:'',t:'',n:0,devs:[]})}
 dev(k,x,y,s,rot,ox,oy,html,l){this.devs.push({k,x,y,s,rot,ox,oy,l,f:()=>html(k)})}
 env(k,...x){this.a+=ENV[k](this.W,this.H,...x);return this}
 /* 手機：螢幕座標 270×480 */
 phone(x,y,s,rot,sc,o={}){
  const tr=`translate(${x} ${y}) rotate(${rot}) scale(${s})`,id='c'+Scene.k++;
  if(o.hands){const h=k=>G(`scale(${k} 1)`,Cap('M250 420Q210 250 150 150','#ff8fb3',92)+Cap('M170 190Q150 140 140 70',SKIN,72));
   this.a+=G(tr,o.hands==='R'?h(1):h(-1)+h(1))}
  this.a+=O(G(tr,R(-151,-262,302,524,38,o.c||'#3c3550')+R(-135,-240,270,480,22,'#ffffff',{w:1})));
  if(sc.html)this.dev('phone',x,y,s,rot,-135,-240,sc.html,o.l);else this.u+=G(tr,`<clipPath id="${id}"><rect x="-135" y="-240" width="270" height="480" rx="${T===4?0:20}"/></clipPath><g clip-path="url(#${id})"><g transform="translate(-135 -240)">${U(0,0,270,480,0,u.bg)}${sc.u}</g></g>`);
  if(o.hands){const f=k=>[0,1,2,3].map(i=>Cap(`M${k*160} ${20+i*34}L${k*142} ${16+i*34}`,SKIN,25)).join('');this.t+=G(tr,(o.hands==='R'?'':f(-1))+f(1))}
  if(sc.tap&&o.tap!==0)this.t+=G(tr,this.tap(sc.tap[0]-135,sc.tap[1]-240));
  return this}
 finger(){return`${Cap('M64 92L13 17',SKIN,29)}${E(11,13,7,8,'#ffb3bd',{w:1.5})}`}
 tap(x,y){const c=(k,w)=>`<circle r="21" fill="none" stroke="${k}" stroke-width="${w}"/>`;return`<g transform="translate(${x} ${y})"><g class="ring">${c('#2b1b3d',13)+c('#fff',9.500)+c('#ff1f74',5)}</g><circle class="dot" r="5" fill="#ff1f74" stroke="#fff" stroke-width="3"/><g class="finger">${this.finger()}</g></g>`}
 /* ibon 機台：螢幕座標 300×250 */
 kiosk(x,y,s,rot,sc,o={}){
  const tr=`translate(${x} ${y}) rotate(${rot}) scale(${s})`,id='c'+Scene.k++;
  this.a+=O(G(tr,(o.sh===0?'':E(0,420,210,22,'#b7c2cb',{bg:1}))+R(-184,-250,368,670,34,'#f7f8fb')+P('M-184 -190V-216Q-184 -250 -150 -250H150Q184 -250 184 -216V-190z','#ff8f3f',{key:1})+R(-166,-166,332,282,18,'#39415c')+R(-166,136,150,94,10,'#d6dde6')+[0,1,2,3,4,5].map(i=>R(-154+(i%3)*44,148+Math.floor(i/3)*38,34,28,6,'#ffffff',{w:2})).join('')+R(6,146,158,18,8,'#39415c')+R(6,184,158,46,10,'#7fd0c3')+R(-184,262,368,16,0,'#2f9e76',{w:2})));
  this.u+=G(tr,tx(0,-207,'ibon 機台',27,T===8||T===10?u.ink:'#fff','middle',900)+(sc.html?'':`<clipPath id="${id}"><rect x="-150" y="-150" width="300" height="250" rx="${T===4?0:10}"/></clipPath><g clip-path="url(#${id})"><g transform="translate(-150 -150)">${U(0,0,300,250,0,u.bg)}${sc.u}</g></g>`));if(sc.html)this.dev('kiosk',x,y,s,rot,-150,-150,sc.html);
  if(o.print)this.u+=G(tr,`<g class="print">${U(22,154,126,o.print,4,'#fff',u.ink)}${tx(85,184,'繳費單',20,'#2b1b3d','middle',900)}${o.print>70?U(34,198,102,10,3,u.ac)+U(34,216,72,8,3,'#cfc6d8'):''}</g>`);
  if(sc.tap&&o.tap!==0)this.t+=G(tr,this.tap(sc.tap[0]-150,sc.tap[1]-150));
  return this}
 screen(x,y,s,rot,sc,o={}){ /* 電腦：把直式內容放進橫式外框 400×290 */
  const tr=`translate(${x} ${y}) rotate(${rot}) scale(${s})`,id='c'+Scene.k++;
  this.a+=O(G(tr,(o.lap?P('M-262 178H262L300 222H-300z','#c5ccd8')+R(-54,184,108,18,6,'#aab3c2',{w:2}):R(-30,170,60,60,6,'#8e98ab')+R(-100,224,200,18,9,'#aab3c2'))+R(-232,-172,464,350,22,'#3c3550')+R(-212,-152,424,300,8,'#ffffff',{w:1})));
  if(sc.html)this.dev('wide',x,y,s,rot,-212,-152,sc.html);else this.u+=G(tr,`<clipPath id="${id}"><rect x="-212" y="-152" width="424" height="300" rx="${T===4?0:6}"/></clipPath><g clip-path="url(#${id})"><g transform="translate(-212 -152)">${sc}</g></g>`);return this}
 card(x,y,w,rot,k,big,sub,o={}){ /* 重點卡：小標、大字、補充 */
  if(!k)return this;
  if(k==='think'){const q=[[0,0,w,58],[Math.min(30,w*.08),66,w*.94,58]];this.t+=G(`translate(${x} ${y-40}) rotate(${rot})`,q.map((b,i)=>U(b[0]-b[2]/2,b[1]-29,b[2],b[3],29,'#fff',u.ink)+tx(b[0],b[1]+9,big[i],Math.min(25,(b[2]-36)/big[i].length),u.ink,'middle',900)).join('')+[[w*.3,112,11],[w*.37,136,7]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#fff" stroke="${u.ink}" stroke-width="3"/>`).join('')+tx(-w*.12,122,sub,17,u.ink,'middle',700));return this}
  if(k==='mail'){this.a+=O(G(`translate(${x} ${y}) rotate(${rot})`,R(-w/2,-80,w,160,16,u.bg,{key:0})+(T===6?R(-34,-93,68,24,2,'#a9dcd0'):'')));this.u+=G(`translate(${x} ${y}) rotate(${rot})`,tx(0,-34,big,34,u.ink,'middle',900)+tx(0,-1,sub[0],17,u.ink,'middle',500)+tx(0,30,sub[1],19,u.ink,'middle',800)+tx(0,57,sub[2],19,u.ink,'middle',800));return this}
  if(k==='line'){this.t+=G(`translate(${x} ${y}) rotate(${rot})`,this.m?tx(0,-36,big+sub.split('、')[0]+'、',22,u.ink,'middle',700)+tx(0,-6,sub.split('、')[1],22,u.ink,'middle',700):tx(0,-26,big+sub,17,u.ink,'middle',700));return this}
  const two=sub&&sub.includes('\n')?sub.split('\n'):0,h=two?152:sub?126:92,z=Math.min(38,(w-30)/[...big].reduce((n,c)=>n+(/[\x00-\xff]/.test(c)?.58:1),0));
  const tr=`translate(${x} ${y}) rotate(${rot})`;
  const base=G(tr,(T===7?R(-w/2-7,-h/2-7,w+14,h+14,24,u.ac):'')+R(-w/2,-h/2,w,h,16,o.c||u.bg,{key:0})+(T===6?R(-34,-h/2-13,68,24,2,'#a9dcd0'):''));
  if(o.top){this.t+=base}else this.a+=O(base);
  const s=G(tr,(T===4||T===9||T===8?U(-w/2,-h/2,w,h,14,u.bg,T===8?u.alt:u.ink):'')+tx(0,-h/2+32,k,18,u.ink,'middle',700)+U(-w/2+14,-h/2+42,w-28,44,8,o.mark===0?'none':u.mark)+tx(0,-h/2+42+22+z*.36,big,z,T===8&&o.mark!==0?'#1a0520':u.ink,'middle',900)+(two?two.map((q,i)=>tx(0,h/2-40+i*25,q,this.m?21:18,u.ink,'middle',500)).join(''):sub?tx(0,h/2-15,sub,this.m?Math.min(23,(w-24)/[...sub].reduce((n,c)=>n+(/[\x00-\xff]/.test(c)?.55:1),0)):17,u.ink,'middle',500):''));
  if(o.top)this.t+=s;else this.u+=s;return this}
 ticket(x,y,s,rot,o={}){const tr=`translate(${x} ${y}) rotate(${rot}) scale(${s})`;
  const c=T===8?'#1c1030':u.ink;
  this.t+=O(G(tr,`<path d="M-190 -95H190V-22a22 22 0 0 0 0 44V95H-190V22a22 22 0 0 0 0 -44z" fill="#fffdf6" stroke="${T===3||T===6?'none':T===1||T===7?'#e4d3c0':INK}" stroke-width="${T===5||T===4?5:2.5}"/>`+`<path d="M-188 -93H188V-52H-188z" fill="${u.ac}"/>`+tx(-170,-65,'紙本票（示範）',22,u.on,'start',900)+(o.hi?`<rect x="-178" y="-49" width="222" height="24" rx="5" fill="${u.mark}" class="glow"/>`:'')+tx(-170,-31,'訂單編號 '+ORDER,16.5,'#2b1b3d','start',800)+tx(-170,-2,'RESET 公演',24,c,'start',900)+tx(-170,23,'12 月 20 日 17:00',19,c)+tx(-170,46,'華山 烏梅劇院',17,c)+(o.hi?`<rect x="-178" y="55" width="222" height="32" rx="6" fill="${u.mark}" class="glow"/>`:'')+tx(-170,79,'座位編號 '+SEATNO,20,'#2b1b3d','start',900)+`<path d="M64 -44V86" stroke="${u.ac}" stroke-width="3" stroke-dasharray="4 8"/>`+[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${80+i*10.6}" y="-34" width="${i%3?4:7}" height="86" fill="#2b1b3d"/>`).join('')+(o.hi?`<rect x="72" y="58" width="108" height="23" rx="5" fill="${u.mark}" class="glow"/>`:'')+tx(126,74,ORDER,12.5,'#2b1b3d','middle',800)));if(o.hi===2)this.t+=G(tr,shine([[-178,-49,222,24],[-178,55,222,32],[72,58,108,23]]));return this}
 hold(x,y,s){const h=k=>G(`translate(${x} ${y}) scale(${k*s} ${s})`,Cap('M330 330Q290 180 225 90','#ff8fb3',96)+Cap('M236 128Q222 96 206 62',SKIN,74));this.a=this.a+h(-1)+h(1);this.t+=[-1,1].map(k=>G(`translate(${x} ${y}) scale(${k*s} ${s})`,Cap('M212 72Q206 52 196 40',SKIN,30))).join('');return this}
 confetti(){const c=[u.ac,u.mark,u.alt,'#7bd389','#ff9f45'];this.t+=Array.from({length:46},(_,i)=>{const x=(i*83.7)%this.W,d=(i*.37)%2.4;return`<g class="conf" style="--d:${-d}s;--y:${this.H+80}px"><rect x="${x}" y="-90" width="${10+i%3*4}" height="${16+i%2*6}" rx="${T===4||T===9?0:3}" fill="${c[i%5]}" transform="rotate(${i*41} ${x} 0) translate(0 ${(i*137)%this.H*.0})"/></g>`+(i%2?`<rect x="${x}" y="${(i*137)%this.H}" width="12" height="18" rx="${T===4||T===9?0:3}" fill="${c[(i+2)%5]}" transform="rotate(${i*53} ${x} ${(i*137)%this.H})"/>`:'')}).join('');return this}
}
Scene.k=0;

const DEFS=`<defs>
<linearGradient id="gloss" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a1b6b" stop-opacity=".16"/></linearGradient>
<filter id="cut" x="-10%" y="-10%" width="120%" height="125%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="m"/><feFlood flood-color="#fff"/><feComposite in2="m" operator="in" result="w"/><feMerge result="s"><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge><feDropShadow in="s" dx="5" dy="9" stdDeviation="5" flood-color="#23405a" flood-opacity=".4"/></filter>
<filter id="stick" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="m"/><feFlood flood-color="#fff"/><feComposite in2="m" operator="in" result="w"/><feMerge result="s"><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge><feDropShadow in="s" dx="2" dy="4" stdDeviation="3" flood-color="#4b4170" flood-opacity=".38"/></filter>
<filter id="crayon" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="11" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55 .32" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .9  1.3 0 0 0 -.58" result="gr"/><feMerge><feMergeNode in="d"/><feMergeNode in="gr"/></feMerge></filter>
<filter id="clay" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d"/><feColorMatrix in="d" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .33 .5 .17 0 0" result="lum"/><feGaussianBlur in="lum" stdDeviation="5" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="8" result="f"/><feComposite in="b" in2="f" operator="arithmetic" k1="0" k2="1" k3=".22" k4="0" result="h"/><feDiffuseLighting in="h" surfaceScale="5" diffuseConstant="1.18" lighting-color="#fff6ea" result="l"><feDistantLight azimuth="235" elevation="56"/></feDiffuseLighting><feComposite in="l" in2="d" operator="arithmetic" k1="1.08" k2="0" k3="0" k4="0"/></filter>
</defs>`;
