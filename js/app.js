/* 頁面控制：流程、步驟、自動播放、過場。各站版本與頁面風格固定用選定的搭配，其他版本仍留在 scenes2d.js、scenes3d.js、data.js */
{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const S={st:0,beat:0,style:2,v:[3,5,6,6,6,1,1,1,1],play:true,seen:false};/* seen：這一站已經播到最後一步，之後循環也維持「下一站」 */
const ICON=['M4 10v5h3l7 4V6l-7 4zM17 9q3 3.500 0 7','M3 7h18v3.500a2 2 0 0 0 0 4V18H3v-3.500a2 2 0 0 0 0-4zM14 8v9','M6 5h12v15H6zM9 3h6v4H9zM9 11h6M9 15h4','M5 3h14v9H5zM8 12v8h8v-8M10 16h4','M3 6h18v13H3zM3 7l9 7 9-7','M9 4h6l-1 7h4v5H6v-5h4zM5 19h14','M6 4h12v9H6zM4 11v6h16v-6M7 17v3M17 17v3','M9 4h6v7a3 3 0 0 1-6 0zM6 10a6 6 0 0 0 12 0M12 16v4','M8 12V6m3 5V4m3 7V5m3 7V8M8 12l-3-2 3 8q4 4 8 0l1-6'];
const isR=(s=STATIONS[S.st])=>!s.d3,bts=(s=STATIONS[S.st])=>beatsOf(s);
const cur=()=>STATIONS[S.st],ver=()=>S.v[S.st],code=(i=S.st)=>`${i+1}-${S.v[i]}`;

/* 示意畫面先載入，走到第 1、3 站時不會閃白 */
['m_b','m_h','m_f','d_b','d_h','l_b','i_b','i_f'].forEach(n=>{new Image().src=`demo/${n}.webp`});

/* 流程 */
T=1;const WALK=`<svg class="walker" viewBox="-70 -190 150 200" aria-hidden="true">${hero({wave:1})}</svg>`;
function flow(anim){$('flow').classList.toggle('mv',!!anim);$('flow').innerHTML=STATIONS.map((s,i)=>`<li class="${i<S.st?'done':''} ${i===S.st?'on':''}"><button id="f${i}" data-st="${i}" ${i===S.st?'aria-current="step"':''}><i class="node"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[i]}"/></svg></i><b>${i+1}</b><span>${s.n}</span>${i===S.st?WALK:''}</button></li>`).join('');
 const b=$('f'+S.st).parentNode,o=$('flow');if(o.scrollWidth>o.clientWidth)o.scrollTo({left:b.offsetLeft-o.clientWidth/2+b.offsetWidth/2,behavior:still?'auto':'smooth'})}

/* 主畫面 */
let show=null,raf=0,last=0,acc=0,job=0,cd=0,mobile=null;
/* 手機場景的寬高跟著實際畫面比例走 */
const frame=(w,h)=>{const q=w/Math.max(1,h);return q<600/560?[600,Math.round(600/q)]:[Math.round(560*q),560]};let drawn=0;
const size=()=>[$('screen').offsetWidth,$('screen').offsetHeight],isM=w=>w<560||PHONE();
/* 第 5 站（第 3 站的系統回信也會震動、響鈴）：先是沒有通知的鎖定畫面，過場結束後手機震動、通知彈進來、響提示音，手指才出現 */
let ml=0;function mail(){const f=$('flat'),d=Math.max(0,HOLD-performance.now())+550;f.style.setProperty('--mail',d+'ms');f.querySelector('.note')?.addEventListener('animationend',e=>e.animationName==='notein'&&aimReal(f));ml=setTimeout(()=>Music.cue('mail'),d)}
function three(){return three.p||(three.p=new Promise((ok,no)=>{if(window.THREE)return ok();const s=document.createElement('script');s.src=window.__three||'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=ok;s.onerror=no;document.head.append(s)}))}
function loop(t){raf=requestAnimationFrame(loop);if(document.hidden)return;let dt=Math.max(.001,Math.min(.05,(t-last)/1000||.016));last=t;dt*=RATE[cur().id]||1;const clay=ver()===7;acc+=dt;if(clay&&acc<.095)return;show.step(clay?acc:dt);acc=0}
function stop3(){cancelAnimationFrame(raf);raf=0}
async function draw(snap=true){
 const s=cur(),id=++job,[w,h]=size();mobile=isM(w);drawn=w/h;clearInterval(cd);clearTimeout(ml);$('nudge').hidden=true;AUTO=S.play&&!still;$('screen').dataset.art=ver();$('screen').style.setProperty('--sp',speed());$('screen').classList.toggle('d3',!!s.d3);
 if(!s.d3){stop3();$('gl').hidden=$('labels').hidden=true;$('flat').hidden=false;$('wait').hidden=true;await mount2d($('flat'),s.id,ver(),S.beat,...(mobile?[...frame(w,h),1]:[960,600]));if(id!==job)return false;if((s.id==='letter'&&!S.beat||s.id==='survey'&&S.beat===4)&&!still)mail();
  if(s.id==='ticket'&&S.beat===0){let n=2;const t0=Math.max(performance.now(),HOLD)+500/speed(),put=()=>document.querySelectorAll('.cd').forEach(e=>e.textContent=n?`11:59:${60-n}`:'12:00:00');put();cd=setInterval(()=>{if(document.hidden||performance.now()<t0||(!S.play&&!still&&n===2))return;n--;put();if(n<=0){clearInterval(cd);setTimeout(()=>{if(id===job)go(S.st,1)},350/speed())}},still?600:1000/speed())}
  return true}
 $('flat').hidden=true;$('gl').hidden=$('labels').hidden=false;
 if(!show||show.key!==code()){$('wait').hidden=false;$('waitmsg').textContent='3D 畫面準備中'}
 try{await three();if(id!==job)return false;show||(show=new Show3D($('gl'),$('labels')))}catch(e){console.error(e);$('waitmsg').textContent='這台裝置開不了 3D，先看靜態畫面';return false}
 if(show.key!==code()){stop3();show.w.w=w;show.w.h=h;show.open(s.id,ver());show.key=code();show.go(S.beat,true)}else show.go(S.beat,snap);
 $('wait').hidden=true;if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}
 return true}
let tapped=false;
function text(){$('taptip').hidden=tapped||S.st>0;const s=cur(),B=bts(),b=B[S.beat],end=S.seen=S.seen||S.beat===B.length-1,fin=end&&S.st===8;
 $('cn').textContent=S.st+1;$('ct').textContent=s.n;$('bt').textContent=b[0];$('bp').innerHTML=b[1].includes('\n')?b[1].split('\n').map(x=>`<span class="ln">${x.replace(/（.*?）/g,'<span class="nw">$&</span>')}</span>`).join(''):b[1];
 if(typeof b[2]==='string'){const n=document.createElement('small');n.textContent=b[2];$('bp').append(n)}else if(b[2]){const a=document.createElement('a');a.href=b[2][1];a.target='_blank';a.rel='noopener';a.textContent=b[2][0];const n=document.createElement('small');n.textContent=b[2][2];$('bp').append(document.createElement('br'),a,n)}
 $('bp').hidden=!b[1];
 {const g=s.id==='exchange'?GD.html(S.beat):s.id==='show'&&S.beat===2?GD.rules(['line','bag']):s.id==='bye'?GD.rules(['rec','five','show','staff']):'',e=$('goods');e.hidden=!g;e.className=s.id==='show'||s.id==='bye'?'rules':S.beat===4?'stamp':'';e.innerHTML=g}
 $('dots').hidden=B.length<2;$('dots').innerHTML=B.map((x,i)=>`<button data-beat="${i}" class="${i===S.beat?'on':i<S.beat?'done':''}" aria-label="第 ${i+1} 步：${x[0].replace('\u200b','')}" ${i===S.beat?'aria-current="step"':''}></button>`).join('');
 $('prev').disabled=!S.st&&!S.beat;const to=end&&!fin?STATIONS[S.st+1].n:'',lab=fin?'從頭再看一次':to?`下一站：${to}`:'下一步';$('next').classList.toggle('to',!!to);$('next').classList.toggle('fin',fin);$('next').innerHTML=to?`<span><small>下一站<i>：</i></small>${to}</span><i class="run"></i>`:fin?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 3.5v5h-5M19.2 8.5A8 8 0 1 0 19.5 14.8"/></svg><span>${lab}</span>`:`<span>${lab}<small class="ap">（自動播放中）</small></span>`;$('next').setAttribute('aria-label',lab);$('hint').hidden=!end;$('tapnext').setAttribute('aria-label',S.beat<B.length-1?'下一步':lab);
 {const ib=s.id==='ticket'||s.id==='pickup'||s.id==='survey'&&S.beat===2;$('demo').hidden=!ib&&s.id!=='letter';$('demo').textContent=ib?'僅為示意圖，實際流程與畫面會有差異':'日期與時間依實際情況為準';$('demo').className=s.id==='ticket'||s.id==='pickup'&&end?'low':''}
 paint()}
/* quiet：不要換站過場（重播、測試用） */
let wt=0;
let ut=0;
function go(st,beat,snap,quiet){const same=st===S.st;if(!same||!beat||beat<S.beat)resetR();const fwd=same&&beat===S.beat+1;S.st=st;S.beat=beat;S.seen=same&&S.seen||beat===bts().length-1;run++;clearTimeout(wt);clearTimeout(ut);if(!same&&!quiet){S.play=true;AUTO=!still}/* 換站一律從自動播放開始 */
 const put=()=>{text();const id=job+1;draw(snap??!fwd).then(ok=>{if(ok&&id===job)auto()})};
 if(same){put();return}flow(!quiet);if(!quiet)Music.chapter(still);if(quiet||still){put();return}wipe();wt=setTimeout(put,480)}
/* 換站過場：海報色帶斜著掃過，中間是站號和站名 */
let HOLD=0;/* 過場蓋住畫面的時間，不算進步驟的停留 */
function swapIn(id,html,ms=1000){const o=$(id),n=o.cloneNode(false);n.innerHTML=html;n.hidden=false;o.replaceWith(n);HOLD=performance.now()+ms*.8;clearTimeout(swapIn[id]);swapIn[id]=setTimeout(()=>{n.hidden=true;n.innerHTML=''},ms)}
const wipe=()=>swapIn('wipe',`<i></i><i></i><i></i><p><b>${S.st+1}</b><span>${cur().n}</span></p>`,1600);
/* 同一站重新開始：畫面中央收成圓再打開，和換站不同 */
const again=()=>{const st=S.st;Music.replay();if(still){go(st,0,true);return}swapIn('again',`<i></i><p><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 3.5v5h-5M19.2 8.5A8 8 0 1 0 19.5 14.8"/></svg>再看一次</p>`,1600);const id=run;setTimeout(()=>{if(run===id)go(st,0,true)},1020)};

/* 自動播放的速度：每一段停留都乘上 PACE，數字越小越快；RATE 是 3D 各站的動作倍率（見送維持原速） */
/* 個別步驟再加快：站別 → 每一步的倍率，沒寫的是 1 */
const SPEED={ticket:[1.25,1.2,1.24,1.24,1.24,1.24],survey:[1.92],pickup:[1.95,1,2,2.05,2.05,1.95,1.36],exchange:[1,2.1]};
/* 演示做完到手指點下一步的等待，縮成幾倍：第 4 站輸入序號、第 5 站收到信 */
const REST={pickup:[1,.5],letter:[.45]};
const speed=()=>SPEED[cur().id]?.[S.beat]||1;
const PACE=.7,RATE={exchange:1.4,enter:1.4,show:1.2};
/* 自動播放：示範捲動、點按和填寫，停留到讀得完再走下一步；最後一步播完，在同一站從頭循環 */
let run=0;
const paint=()=>{$('next').classList.toggle('auto',S.play&&!still);$('play').lastElementChild.textContent=S.play?'暫停':'自動播放';$('play').setAttribute('aria-label',S.play?'暫停自動播放':'自動播放');$('play').firstElementChild.innerHTML=S.play?'<path d="M7 4v16M17 4v16"/>':'<path d="M7 4l12 8-12 8z"/>';$('say').setAttribute('aria-live',S.play?'off':'polite')};
function setPlay(on){clearTimeout(ut);S.play=on;AUTO=on&&!still;paint();if(on){if(cur().id==='ticket'&&S.beat===0)go(0+S.st,0,true);else auto(1)}else run++}
async function auto(cont){const id=++run,s=cur(),n=bts().length,f=$('flat'),ok=()=>id===run;
 const nudge=()=>{if(s.id==='notice'&&S.beat===0)$('nudge').hidden=false};
 if(!S.play){nudge();return}
 const t0=Math.max(performance.now(),HOLD),sp=speed(),fast=s.id==='survey'&&S.beat===3?1.5:sp,nap=async ms=>{ms*=PACE/fast;const t=performance.now();do await new Promise(r=>setTimeout(r,Math.min(100,ms)));while(ok()&&(document.hidden||performance.now()-t<ms));return ok()};
 const [a,b]=bts()[S.beat],read=PACE/sp*(cont?2200:Math.max(s.id==='show'?8400:s.d3?7100:4200,1700+(a+b).length*110));
 while(performance.now()<t0)if(!await nap(100))return;
 if(s.d3){do{if(!await nap(250))return}while(!(show&&show.key===code()&&show.idle())||performance.now()-t0<(n>1?read:0));if(s.id==='show'&&!S.beat&&!await nap(1000/PACE))return;/* 安可後多跳 0.7 秒（說明變長已多出約 0.38 秒，這裡補足） */if(s.id==='show'&&S.beat===1&&!await nap(320/PACE))return;if(!await nap(300))return}
 else{if(!await nap(cont?500:1500))return;
  if(!hotsReal(f).some(e=>e.dataset.a)){await rollReal(f,ok,sp);if(!ok())return}nudge();
  for(let g=0;g<80;g++){const A=hotsReal(f).filter(e=>e.dataset.a);if(!A.length)break;const quick=A.every(e=>/^key/.test(e.dataset.a));
   await rollReal(f,ok,fast);if(!await nap(quick?150:620))return;hitReal(f,quick);if(!await nap(quick?130:260))return;
   for(const e of A)if(/^fill/.test(e.dataset.a)){const v=SVQ.find(q=>'fill:'+q[0]===e.dataset.a)[2];for(let i=1;i<=v.length;i++){e.textContent=v.slice(0,i);if(!await nap(v.length>8?45:95))return}}
   A.forEach(e=>realAct(e.dataset.a));redrawReal(f);if(!await nap(quick?60:320))return}
  if(s.id==='ticket'&&S.beat===0)return;/* 倒數到 12:00 會自己往下走 */
  const cut=REST[s.id]?.[S.beat]||1,from=performance.now(),until=from+Math.max(0,t0+read-from)*cut;while(performance.now()<until)if(!await nap(Math.min(200,(until-performance.now())/PACE)))return;
  if(hotsReal(f).length){await rollReal(f,ok,sp);if(!await nap(300*cut))return;hitReal(f);if(!await nap(420))return}else if(!await nap(900))return}
 S.beat<n-1?go(S.st,S.beat+1):again()}
const leave=()=>S.st<8?go(S.st+1,0):go(0,0);
const step=()=>S.beat<bts().length-1?go(S.st,S.beat+1):leave();/* 點畫面：往下一步 */
const next=()=>S.seen?leave():step();/* 大按鈕：看完一輪後一律換站 */
const prev=()=>S.beat?go(S.st,S.beat-1):S.st&&go(S.st-1,bts(STATIONS[S.st-1]).length-1);
function style(){const r=document.documentElement;r.dataset.look=S.style;const f=STYLES[S.style-1][2],id='font'+S.style;if(!$(id)){const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${f}&display=swap`;document.head.append(l)}}

/* 擬真螢幕：點按 */
const tapReal=e=>{const b=e.target.closest('button');if(!b)return;if('n' in b.dataset){step();return}if(b.dataset.a){realAct(b.dataset.a);redrawReal($('flat'));auto(1)}};
$('flat').addEventListener('click',tapReal);
/* 「點擊畫面可前往下一步」：第 1 站出現，點過一次畫面就收起來 */
$('screen').addEventListener('click',()=>{tapped=true;$('taptip').hidden=true;Music.tap()},true);
$('nudge').onclick=()=>step();$('play').onclick=()=>setPlay(!S.play);
/* 使用者自己捲螢幕：先讓他看，停手 3 秒後自動接著播 */
for(const ev of ['wheel','touchmove'])$('flat').addEventListener(ev,e=>{if(!S.play||!e.target.closest('[data-scroll]'))return;run++;clearTimeout(ut);ut=setTimeout(()=>{if(S.play)auto(1)},3000)},{passive:true});
$('flat').addEventListener('scroll',()=>aimReal($('flat')),{capture:true,passive:true});

/* 事件 */
$('flow').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.st;go(i,0);$('f'+i).focus({preventScroll:true})}};
$('next').onclick=next;$('tapnext').onclick=step;$('prev').onclick=prev;
$('dots').onclick=e=>{const b=e.target.closest('button');if(b)go(S.st,+b.dataset.beat)};
addEventListener('keydown',e=>{if(e.key==='ArrowRight')step();else if(e.key==='ArrowLeft')prev()});
let rt=0;const ro=new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{const[w,h]=size();if(!w)return;if(cur().d3){if(show&&show.key&&(show.w.w!==w||show.w.h!==h)){show.w.size(w,h);show.aim(true)}}else if(mobile!==null&&(isM(w)!==mobile||mobile&&!cur().d3&&Math.abs(w/h/drawn-1)>.06))draw().then(ok=>ok&&auto(1));else if(isR()){fitReal($('flat'));aimReal($('flat'))}},120)});ro.observe($('screen'));

function start(d){if(d&&d.S)Object.assign(S,d.S);style();flow();text();
 const intro=window.__shot||d&&d.S?null:Opening.play();/* 開場播完或跳過後，第 1 站才開始自動播放 */
 draw().then(async ok=>{if(intro){await intro;ok=true;Music.chapter(true)}ok&&auto()});setTimeout(()=>three().catch(()=>{}),2500)}
window.__go=(st,b,v,look,play)=>{S.style=look||S.style;S.v[st]=v;S.play=!!play;style();go(st,b,true,true)};window.__play=setPlay;window.__show3=()=>show;
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));hot?.ready?hot.ready(start):start(hot?.data??{});
}
