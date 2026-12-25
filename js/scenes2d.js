/* 第 1–5 站：手機與機台的螢幕內容、構圖方式、每一版的搭配 */
const CARD={
 notice:[[['公演日期','12/18 到 12/20','RESET 公演 12 月場'],['去哪裡看','IG、官網、X','X 就是 Twitter']],[['範例場次','12/20 17:00','共四場'],['在哪裡','烏梅劇院','華山 1914 園區']],[['開始售票','12/4 12:00','以官網公告為準'],['票價','1,000 元','每次限購一張']]],
 survey:[[],[],[['找法一','ibon 訂單','看座位編號'],['找法二','紙本票','兩個號碼都有印']],[['填寫截止','12/13 23:59','日期為本次範例，\n實際截止日依官方公告為主'],['line','可登記同行者、','女性優先席、會員限定席']],[['mail','問卷系統回信',['標題類似','「SurveyCake |','謝謝您填寫了問卷」']],['再確認一次','有填寫成功嗎？','場次和編號也對一下']]],
 letter:[[['什麼時候','預計公演前1~2天寄送','※時間依官方公告為主'],['think',['該不會忘記填問卷？','難道我信箱打錯了？'],'也看一下垃圾信件']],[['領紀念票卡','15:30 到 16:55','依實際情況為準，盡量不要壓線去'],['遲到的話','聽工作人員安排','依照指示入場']]],
 /* 只留看的人需要的資訊，不重複畫面上已有的內容 */
 pickup:[[],[['取票序號在哪','訂單查詢','ibon 售票網'],['mail','取票通知信',['訂單成立後會收到，標題類似','【ibon售票系統】取票通知：','TPE48–RESET公演']]],[],[],[],[],[]]};
/* ---------- 構圖 ---------- */
const RIG={
 hands(S,d){d.dev(S.W/2,S.m?400:326,S.m?1.26:1.08,0,{hands:'LR'})},
 overhead(S,d){d.dev(S.W/2+(S.m?0:20),S.m?375:300,S.m?1.2:1,-7,{hands:'LR'})},
 onehand(S,d){if(S.m){d.dev(270,305,1.05,5,{hands:'R'});S.card(300,678,460,-2,...(d.cards[0]||[0,0,0]),{top:1})}else{d.dev(320,318,1.02,5,{hands:'R'});S.card(742,190,330,3,...(d.cards[0]||[0,0,0]));S.card(766,372,300,-3,...(d.cards[1]||[0,0,0]),{mark:0})}},
 duo(S,d){if(S.m){/* 手機在上、電腦在下，兩個都完整露出 */const x=S.ox,H=S.H,k=H*.575/524,q=H*.355/394;S.screen(x+300,H*.985-222*q,q,0,d.wide,{lap:1});d.dev(x+152,H*.018+262*k,k,0,{l:262});if(d.cards[0])S.card(x+446,H*.018+262*k-(d.b?0:H*.09),290,2,...d.cards[0]);return}if(0){S.screen(300,190,1.12,0,d.wide,{lap:1});d.dev(410,580,.78,5,{hands:'R'});S.card(150,560,236,-4,...(d.cards[1]||[0,0,0]),{top:1})}else{S.screen(310,280,1.16,0,d.wide,{lap:1});d.dev(766,330,.98,5,{hands:'R'})}},
 monitor(S,d){if(S.m){S.screen(300,270,1.22,0,d.wide);S.card(300,650,460,0,...(d.cards[1]||[0,0,0]),{top:1})}else{S.screen(480,256,1.36,0,d.wide)}
  const y=S.H;S.a+=O(R(S.W/2-190,y-74,380,60,10,'#eef1f6')+[...Array(18)].map((_,i)=>R(S.W/2-176+(i%9)*40,y-66+Math.floor(i/9)*24,32,18,3,'#ffffff',{w:2})).join(''));S.t+=S.m?'':[-1,1].map(k=>G(`translate(${S.W/2} ${y}) scale(${k} 1)`,Cap('M290 60Q230 20 170 0','#ff8fb3',74)+Cap('M170 -8L128 -34',SKIN,50))).join('')},
 page(S,d){const one=!d.cards.length;if(one){d.dev(S.W/2,S.m?S.oy+292:312,S.m?Math.min(1.24,.94*S.H/560):1.1,-4,{});return}
  if(S.m){const x=S.ox,y=S.oy,c=d.cards,k=S.H/560>1.1?1:0;d.dev(x+150,y+(d.pk?296:292),d.pk?.86:.88,-3,{});/* 上下兩張便籤的高度，讓中間留空隙：信件便籤比較高 */const Y=c[0][0]==='mail'?[108,312]:c[1][0]==='mail'?[126,318]:c[1][0]==='line'?[132,306]:d.st==='letter'?[136,316]:[130,296];S.card(x+446,y+Y[0],290,2,...c[0]);S.card(x+446,y+Y[1],290,-2,...c[1],{mark:0});return}
  if(S.m){d.dev(300,310,1.08,-4,{});S.card(300,684,470,2,...d.cards[0],{top:1})}else{d.dev(290,300,1,-6,{});S.card(690,150,380,3,...(d.cards[0]||[0,0,0]));S.card(660,330,330,-4,...(d.cards[1]||[0,0,0]),{mark:0});S.a+=O(G('translate(600 505)',P('M0 -40l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z','#ffd34f')))}},
 float(S,d){if(S.m){d.dev(300,408,.98,0,{hands:'LR'});S.card(300,76,460,-1,...(d.cards[0]||[0,0,0]),{top:1});S.card(300,694,400,1,...(d.cards[1]||[0,0,0]),{top:1,mark:0})}else{d.dev(480,322,1.02,0,{hands:'LR'});S.card(158,196,266,-4,...(d.cards[0]||[0,0,0]),{top:1});S.card(802,196,266,4,...(d.cards[1]||[0,0,0]),{top:1})}},
 zoom(S,d){if(!d.pk){d.dev(S.W/2,S.H/2+(S.m?0:20),S.m?1.42:1.12,0,{zoom:d.pk});return}const s=S.m?1.8:1.5,f=d.sc.focus||220;d.dev(S.W/2,S.H/2-(f-240)*s*(S.m?.5:.8),s,0,{zoom:1})},
 letter(S,d){const x=S.m?300:560,y=S.m?330:270,s=S.m?1.2:1.06;S.a+=O(G(`translate(${x} ${y})`,P('M-290 -40L0 -250L290 -40V330H-290z',mix(u.ac,'#ffffff',.35))));S.a+=O(G(`translate(${x} ${y}) scale(${s})`,R(-150,-245,300,500,10,'#ffffff')));S.u+=G(`translate(${x} ${y}) scale(${s}) translate(-135 -236)`,d.sc.html?'':`<g clip-path="inset(0)">${T===4||T===9?U(-15,-9,300,500,0,'#fff'):''}${d.sc.u}</g>`);if(d.sc.html)S.dev('paper',x,y,s,0,-135,-236,d.sc.html);S.t+=G(`translate(${x} ${y})`,P('M-290 200L0 330L290 200V480H-290z',mix(u.ac,'#ffffff',.18))+C(0,330,34,'#ffd24a')+P('M0 346Q-28 324 -13 312Q-4 308 0 320Q4 308 13 312Q28 324 0 346z','#fff'));
  if(!S.m)S.a+=O(G('translate(150 560) scale(1.5)',hero({wave:1,shut:d.b===2})));if(!S.m)S.card(158,130,250,-4,...(d.cards[1]||[0,0,0]),{top:1})},
 panels(S,d){const m=S.m,A=m?'16,16 584,16 584,548 16,508':'16,16 606,16 536,584 16,584',B=m?'16,530 584,570 584,744 16,744':'628,16 944,16 944,276 596,276',Cc='594,298 944,298 944,584 558,584';
  const pan=(p,i,s)=>`<clipPath id="pp${i}${Scene.k}"><polygon points="${p}"/></clipPath><g clip-path="url(#pp${i}${Scene.k})">${s}</g><polygon points="${p}" fill="none" stroke="#15101c" stroke-width="9"/>`;
  S.a=`<rect x="-20" y="-20" width="${S.W+40}" height="${S.H+40}" fill="#fff"/>`+pan(A,'a',G(m?'translate(-130 -110)':'translate(-200 0)',ENV.burst(S.W,S.H,'#ffe600','#fff')))+pan(B,'b',`<rect width="${S.W}" height="${S.H}" fill="#ff5c9a"/><rect width="${S.W}" height="${S.H}" fill="url(#dots)"/>`)+(m?'':pan(Cc,'c',`<rect width="${S.W}" height="${S.H}" fill="#4fc3e8"/><rect width="${S.W}" height="${S.H}" fill="url(#dots)"/>`+G('translate(752 742) scale(2.5)',hero({wave:d.b>0,shut:d.last}))));
  S.a=`<defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="3" fill="#15101c" opacity=".22"/></pattern></defs>`+S.a;
  if(m){d.dev(196,266,.86,-3,{});S.a+=G('translate(478 470) scale(1.25)',hero({wave:1,shut:d.last}));S.card(300,656,480,2,...(d.cards[0]||[0,0,0]),{top:1})}else{d.dev(286,302,.98,-4,{});S.card(776,146,280,4,...(d.cards[0]||[0,0,0]),{top:1})}},
};
/* 每站 10 版：[背景, 構圖]（第 2 站與第 4 站另有左右分割） */
const PLAN2={
 notice:[['sea','hands'],['sky','overhead'],['book','duo'],['room','monitor'],['burst','panels'],['notebook','page'],['cafe','onehand'],['train','float'],['bricks','hands'],['plain','zoom']],
 survey:[['desk','onehand'],['train','hands'],['book','float'],['room','monitor'],['burst','panels'],['notebook','page'],['sky','hands'],['city','float'],['bricks','duo'],['plain','zoom']],
 letter:[['sky','hands'],['room','onehand'],['book','letter'],['city','monitor'],['burst','panels'],['notebook','page'],['desk','letter'],['city','float'],['sea','hands'],['plain','zoom']],
 pickup:[['store','hands'],['store','onehand'],['book','float'],['store','hands'],['burst','panels'],['notebook','page'],['store','zoom'],['store','float'],['bricks','onehand'],['plain','hands']]};
const RIGHT=['sea','sky','book','room','burst','notebook','cafe','city','bricks','plain'];
function divider(t,W,H,slash){ /* 分界線上的點，由上到下 */
 const c=W/2,n=24,f=k=>{const d=slash?(.5-k)*W*(MOB?.22:.24):0;switch(t){case 2:return d+Math.sin(k*19)*9+Math.sin(k*47)*5;case 4:return d+(Math.floor(k*8)%2?26:-26);case 5:return (slash?1:.62)*(.5-k)*W*.26+(k>.42&&k<.5?50:k>=.5&&k<.6?-50:0);case 7:return d+Math.sin(k*15)*26;case 9:return Math.round((d+(Math.floor(k*10)%2?18:-18))/24)*24;default:return d}};
 return Array.from({length:n+1},(_,i)=>[c+f(i/n),-20+(H+40)*i/n])}
function split(S,L,Rr,slash){const {W,H}=S,p=divider(T,W,H,slash),s=p.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' '),k=Scene.k++;
 const half=(e,dx)=>G(`translate(${dx} 0)`,e==='burst'?ENV.burst(W,H,dx<0?'#ffb3cf':'#a5e3f7','#fff'):ENV[e](W,H));
 S.a+=`<clipPath id="l${k}"><polygon points="-20,-20 ${s} -20,${H+20}"/></clipPath><clipPath id="r${k}"><polygon points="${W+20},-20 ${s} ${W+20},${H+20}"/></clipPath><g clip-path="url(#l${k})">${half(L,-W/4)}</g><g clip-path="url(#r${k})">${half(Rr,W/4)}</g>`;
 const pl=(c,w,x='')=>`<polyline points="${s}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
 S.a+={1:pl('#fff',18),2:pl('#7a4a2f',12)+pl('#ffd95a',5),3:pl('#b9a27c',4)+pl('#fff',14,'opacity=".6"'),4:pl('#38284f',26)+pl('#ffd23f',12),5:pl('#15101c',26)+pl('#ffe600',12),6:pl('#a9dcd0',34)+pl('#fff',34,'stroke-dasharray="4 18" opacity=".55"'),7:pl('#fff3e4',24),8:pl('#4fe3ff',14,'opacity=".35"')+pl('#fff',4),9:pl('#fff',22),10:pl(INK,2.6)}[T];return p}
const pill=(S,x,s,y=32,w)=>{w=w||s.length*22+36;S.t+=U(x-w/2,y-21,w,42,21,T===10?'#fff':u.ink,u.bg)+tx(x,y+8,s,21,T===10?u.ink:u.bg,'middle',900)};
function calendar(S,x,y,s){const c=T===8?u.ink:'#2b1b3d';S.a+=O(G(`translate(${x} ${y}) scale(${s})`,R(-160,-120,320,250,16,'#ffffff')+R(-160,-120,320,48,16,'#ff7f9f',{key:1})));
 S.u+=G(`translate(${x} ${y}) scale(${s})`,(T===8?U(-160,-120,320,250,16,u.bg,u.alt):'')+tx(0,-87,'搶到票後，演出前都可以領',21,T===8?u.ink:T===10?INK:'#fff','middle',900)+Array.from({length:21},(_,i)=>{const d=i,on=d>=4&&d<=19,xx=-129+(i%7)*43,yy=-42+Math.floor(i/7)*58;return d<1?'':(on?`<rect x="${xx-19}" y="${yy-19}" width="38" height="42" rx="${T===4?0:9}" fill="${u.mark}"/>`:d===20?`<rect x="${xx-19}" y="${yy-19}" width="38" height="42" rx="${T===4?0:9}" fill="${u.ac}"/>`:'')+tx(xx,yy+9,d,21,on?'#2b1b3d':d===20?u.on:c,'middle',on||d===20?900:500)}).join('')+tx(0,120,'12/20 演出',17,c,'middle',700))}

function scene2d(st,v,beat,W,H){T=v;u=UI();const S=new Scene(W,H),m=S.m,i=v-1,rb=beat;if(REAL[st])beat=REAL[st].q[beat];
 const RS=(k,ks)=>({html:k,ks});
 if(st==='ticket'){const p=split(S,'store',RIGHT[i],T===5);const k=RS(KS.ticket[rb]),s=RS(SC.ticket[rb]);
  const X=S.ox,Y=S.oy;S.kiosk(m?X+146:236,m?Y+300:316,m?.84:1.12,0,k,{print:beat===2?104:0});
  S.phone(m?X+452:724,m?Y+290:344,m?.82:1.04,0,s,{hands:'R'});
  pill(S,m?X+146:236,'在 ibon 機台搶',m?Y+26:32);pill(S,m?X+452:724,'在手機網頁搶',m?Y+26:32);
  if(T===4&&!beat)S.t+=G(`translate(${W/2} ${H*.5})`,U(-46,-34,92,68,0,'#d63a6a','#38284f')+tx(0,17,'VS',46,'#fff','middle',900));
  if(beat===2)S.confetti();return S}
 if(st==='pickup'&&beat===3){split(S,'store',RIGHT[i],1);const X=S.ox,Y=S.oy;S.kiosk(m?X+142:224,m?Y+286:330,m?.74:.86,0,RS(KS.pickup[6]),{print:104});
  calendar(S,m?X+452:712,m?Y+158:188,m?.84:1.02);S.ticket(m?X+452:722,m?Y+372:436,m?.74:.86,-4);
  pill(S,m?X+142:224,'機台搶到',m?Y+26:36);pill(S,m?X+452:724,'網頁搶到',m?Y+26:36);pill(S,m?X+142:236,'當場到櫃檯付款領票',m?Y+486:H-62);pill(S,m?X+452:716,'演出前去 7-11 領',m?Y+486:H-62);return S}
 const [e,rig]=PLAN2[st][i];if(rig!=='panels')S.env(e,m&&e==='notebook'?[S.ox+520,H-10,st==='survey'&&(beat===0||beat===2)||st==='pickup'&&beat===2?0:.8]:0);
 const sc=RS(st==='pickup'?KS.pickup[rb]:SC[st][rb]),cards=CARD[st][st==='pickup'?rb:beat],last=beat===2;
 if(st==='survey'&&!beat){/* 兩種方式並排：首頁 banner、活動列表 */const X=S.ox,Y=S.oy,y=m?Y+304:336,k=m?.84:1.02;S.phone(m?X+152:266,y,k,m?0:-3,RS(HOMEPG),{});S.phone(m?X+448:694,y,k,m?0:3,sc,{});pill(S,m?X+152:266,'從首頁 banner',m?Y+26:34);pill(S,m?X+448:694,'從活動列表',m?Y+26:34);return S}
 const d={sc,cards,pk:st==='pickup',st,b:beat,last,wide:sc,dev(x,y,s,rot,o){
  if(st==='pickup'){if(beat===2&&m){S.kiosk(x,S.oy+150,.6,rot,RS(()=>slip()),{tap:0});S.ticket(x,S.oy+372,1.2,-5,{hi:1});S.hold(x,S.oy+392,1.2)}else if(beat===2){if(!o.zoom)S.kiosk(x+(m?0:20),y-110,s*.6,rot,RS(()=>slip()),{tap:0});const k=o.zoom?1.7:m?s*1.18:Math.min(1.35,s*1.32);S.ticket(Math.min(x,W-190*k)||x,o.zoom?H/2:y+60,m?Math.min(k,1.35):k,rot-3,{hi:1});S.hold(Math.min(x,W-190*k)||x,(o.zoom?H/2:y+60)+18*k,k)}
   else{const z=o.zoom?(m?1.62:1.75):s*1.02*(rig==='hands'&&!m?1.12:1);S.kiosk(x,o.zoom?H/2+z*30:y-10*s,z,rot,sc,{tap:beat?1:o.zoom||m?1:1})}
  }else{const n=[S.a.length,S.u.length,S.t.length];S.phone(x,y,s,rot,sc,o);
   /* 收到信時整支手機一起震動 */if(st==='letter'&&!beat||st==='survey'&&beat===4)['a','u','t'].forEach((k,i)=>S[k]=S[k].slice(0,n[i])+`<g class="buzz">${S[k].slice(n[i])}</g>`);
   if(st==='survey'&&beat===2&&m){S.ticket(S.ox+446,S.oy+464,.78,-4,{hi:2})}else if(st==='survey'&&beat===2){const k=m?.98:.9;rig==='float'&&!m?S.ticket(480,520,.86,-3,{hi:1}):S.ticket(m?300:rig==='onehand'||rig==='page'?700:Math.min(W-190,x+(rig==='zoom'?170:250)),m?(rig==='hands'?640:rig==='panels'?440:rig==='zoom'?640:560):rig==='panels'?440:484,rig==='panels'?(m?.7:.78):k,-5,{hi:2})}}}};
 RIG[rig](S,d);if(rig==='monitor'&&st==='survey'&&beat===2)S.ticket(m?300:770,m?470:470,m?.95:.85,-5,{hi:1});
 return S}

/* 把場景放進頁面：4 畫成像素、9 畫成積木，其他直接用 SVG */
function mount2d(host,st,v,beat,W,H,mob){MOB=!!mob;
 const S=scene2d(st,v,beat,W,H),open=(c,x='')=>`<svg class="${c}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" ${x}>`;
 const fil={2:'filter="url(#crayon)"',7:'filter="url(#clay)"'}[v]||'',ras=v===4||v===9;
 const label=`${STATIONS.find(s=>s.id===st).n}：${beatsOf(STATIONS.find(s=>s.id===st))[beat][0]}`;
 host.innerHTML=(ras?`<canvas class="lay ${v===4?'px':''}"></canvas>`:open('lay','aria-hidden="true"')+DEFS+`<g ${fil}>${S.a}</g></svg>`)+open('lay t'+v,`role="img" aria-label="${label}"`)+S.u+'</svg>'+open('lay t'+v,'aria-hidden="true"')+S.t+'<g class="tapr"></g></svg>'+(v===5?'<i class="lay tone"></i>':'');
 host.classList.add('real');mountReal(host,S);
 if(!ras)return Promise.resolve();
 const cv=host.firstChild,cell=v===4?5:15,w=Math.round(W/cell),h=Math.round(H/cell),img=new Image;
 return new Promise(ok=>{img.onload=()=>{const small=document.createElement('canvas'),k=v===4?1:2;small.width=w*k;small.height=h*k;const q=small.getContext('2d',{willReadFrequently:true});q.drawImage(img,0,0,w*k,h*k);const D=q.getImageData(0,0,w*k,h*k);
  if(v===4){const a=D.data;for(let i=0;i<a.length;i++)if(i%4<3)a[i]=Math.round(a[i]/28)*28;cv.width=w;cv.height=h;cv.getContext('2d').putImageData(D,0,0)}
  else{cv.width=W;cv.height=H;const g=cv.getContext('2d'),a=D.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){let r=[0,0,0];for(const[dx,dy]of[[0,0],[1,0],[0,1],[1,1]]){const i=((y*2+dy)*w*2+x*2+dx)*4;for(let c=0;c<3;c++)r[c]+=a[i+c]/4}r=r.map(c=>Math.min(255,Math.round(c/20)*20));const X=x*cell,Y=y*cell,c=(m)=>`rgb(${r.map(q=>Math.min(255,q*m|0))})`;g.fillStyle=c(.82);g.fillRect(X,Y,cell,cell);g.fillStyle=c(1);g.fillRect(X,Y,cell-1,cell-1);g.fillStyle=c(.74);g.beginPath();g.arc(X+7.6,Y+8.4,4.6,0,7);g.fill();g.fillStyle=c(1.1);g.beginPath();g.arc(X+7,Y+7,4.5,0,7);g.fill()}}
  ok()};img.onerror=()=>ok();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(open('')+DEFS+S.a+'</svg>')})}
