/* 背景音樂與音效：預設開。開頁就試著播放；被瀏覽器擋住時，第一次點畫面或按鍵就響起。關掉後不再自己打開。全部是原創，用 Web Audio 合成，沒有音檔 */
const Music=(()=>{
 const VOL=.24,b=document.createElement('button');let ctx,gain,src,on=false,job=null,armed=true;
 b.id='bgm';b.type='button';
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><g class="w"><path d="M15.5 9.5q2 2.5 0 5"/><path d="M18.3 7q4 5 0 10"/></g><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg><span></span>';
 const show=s=>{const y=on||s==='wait';b.dataset.s=s;b.setAttribute('aria-pressed',y);b.setAttribute('aria-label',y?'關閉聲音':'開啟聲音');b.lastChild.textContent={off:'開聲音',load:'載入中',on:'關聲音',wait:'關聲音',err:'再試一次'}[s]};
 /* 背景音樂：自製原創曲，D 大調、每分鐘 112 拍、32 小節循環。沒有音檔，打開時在背景把整段算好 */
 const RATE=24000,BEAT=60/112,BARS=32,LOOP=Math.round(BARS*4*BEAT*RATE);
 /* 旋律：每小節一段，「音級.長度（八分音符）」，0 是 D5，- 是休息 */
 const MEL=['4.2 2.1 4.1 5.2 4.2','1.1 2.1 3.2 1.4','2.2 0.1 2.1 4.2 7.2','7.1 5.1 3.2 -.2 4.1 5.1','5.2 4.1 3.1 5.2 7.2','4.2 2.1 0.1 2.4','3.1 3.1 2.1 1.1 3.2 5.2','4.6 -.2',
  '4.2 2.1 4.1 5.2 7.2','6.1 4.1 3.2 1.4','2.2 0.1 2.1 4.2 7.2','10.1 7.1 5.2 -.2 5.1 6.1','7.2 6.1 5.1 3.2 5.2','4.1 5.1 4.1 2.1 0.4','1.1 2.1 3.1 4.1 6.2 4.2','7.6 -.2',
  '-.1 5.1 5.1 7.1 9.2 7.2','6.2 4.1 6.1 4.4','-.1 3.1 3.1 5.1 7.2 5.2','4.2 2.1 4.1 2.4','-.1 5.1 5.1 7.1 9.2 10.2','9.1 8.1 6.2 4.4','5.2 5.1 6.1 7.2 5.2','6.4 4.1 5.1 6.1 -.1',
  '4.2 2.1 4.1 5.2 4.2','1.1 2.1 3.2 1.4','2.2 0.1 2.1 4.2 7.2','7.1 5.1 3.2 -.2 4.1 5.1','5.2 4.1 3.1 5.2 9.2','7.2 6.1 4.1 2.4','3.1 4.1 5.1 3.1 6.2 4.2','7.5 -.3'];
 /* 和弦根音（音級，低八度算） */
 const CH=[0,4,5,3,3,0,4,0, 0,4,5,3,3,0,4,0, 5,2,3,0,5,2,3,4, 0,4,5,3,3,0,4,0],DEG=[0,2,4,5,7,9,11],hz=d=>293.66*2**(Math.floor(d/7)+DEG[(d%7+7)%7]/12);
 const compose=async()=>{const d=new Float32Array(LOOP),e8=BEAT/2,at=(bar,s)=>(bar*8+s+(s%2?.12:0))*e8,TAU=Math.PI*2;
  /* 直接把每個音加進同一段波形；超過結尾的尾音繞回開頭，循環才聽不出接縫 */
  const lay=(t,len,f)=>{const n=Math.round(len*RATE);let i=Math.round(t*RATE)%LOOP;for(let k=0;k<n;k++){d[i]+=f(k,n);if(++i===LOOP)i=0}};
  const sine=(t,f,len,v,a)=>{const w=TAU*f/RATE,c=2*Math.cos(w),A=a*RATE,q=Math.pow(.0004/v,1/(len*RATE-A));let y1=-Math.sin(w),y2=-Math.sin(2*w),e=v;lay(t,len,k=>{const y=c*y1-y2;y2=y1;y1=y;if(k<A)return y*v*k/A;e*=q;return y*e})};
  const tone=(t,f,len,v,type='sine',a=.006)=>{sine(t,f,len,type==='sine'?v:v*.81,a);if(type!=='sine'){sine(t,f*3,len,v*.09,a);sine(t,f*5,len,v*.032,a)}};
  const hiss=(t,f,len,v)=>{const w=TAU*f/RATE,al=Math.sin(w)/1.8,a0=1+al,b0=al/a0,a1=-2*Math.cos(w)/a0,a2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0,e=v;const m=Math.pow(.0004/v,1/(len*RATE));lay(t,len,()=>{const x=Math.random()*2-1,y=b0*(x-x2)-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;e*=m;return y*e})};
  const kick=t=>{let p=0,f=135,e=.42;const m=Math.pow(48/135,1/(.09*RATE)),q=Math.pow(.001,1/(.2*RATE));lay(t,.2,()=>{p+=TAU*f/RATE;if(f>48)f*=m;e*=q;return Math.sin(p)*e})};
  let last=performance.now();
  for(let b=0;b<BARS;b++){if(performance.now()-last>4){await new Promise(k=>setTimeout(k));last=performance.now()}/* 分段算，畫面才不會卡 */
   const r=CH[b],mid=b>=16&&b<24,end=b%8===7;let s=0;
   for(const w of MEL[b].split(' ')){const [n,l]=w.split('.'),t=at(b,s);if(n!=='-'){const f=hz(+n),d=Math.min(1.3,.45+l*.16);tone(t,f,d,.3,mid?'triangle':'sine');tone(t,f*3.01,.13,.07);tone(t,f*2,d*.6,.075);if(b>=8&&!mid&&l>1)tone(t,hz(+n-2),d*.8,.085)}s+=+l}
   for(const [q,k,l] of [[0,0,.42],[3,4,.26],[4,0,.36],[6,4,.3]])tone(at(b,q),hz(r+k)/(r>4?8:4),l,.3,'triangle',.012);
   for(const q of [2,6])for(const k of [0,2,4])tone(at(b,q),hz(r+k)/(r>3?2:1),.2,.075,'triangle');
   if(b>=8)[0,2,4,2,7,4,2,4].forEach((k,q)=>q%2&&tone(at(b,q),hz(r+k)*(r>3?1:2),.16,.035));
   kick(at(b,0));kick(at(b,4));if(b%4===3)kick(at(b,7));
   for(const q of [2,6]){hiss(at(b,q),1900,.09,.17);tone(at(b,q),420,.05,.06,'triangle',.002)}
   for(let q=0;q<8;q++)hiss(at(b,q),7500,.035,q%2?.05:.085);
   if(end)[7,9,11,14].forEach((k,i)=>tone(at(b,5)+i*e8*.5,hz(k),.5,.07))}
  const o=ctx.createBuffer(1,LOOP,RATE),y=o.getChannelData(0);for(let i=0;i<LOOP;i++)y[i]=d[i]*1.4;return o};
 const load=()=>job||(job=compose().catch(e=>{job=null;throw e}));
 const fade=(v,s)=>{const n=ctx.currentTime;gain.gain.cancelScheduledValues(n);gain.gain.setValueAtTime(gain.gain.value,n);gain.gain.linearRampToValueAtTime(v,n+s)};
 let st=0;const rest=()=>{clearTimeout(st);if(ctx)(on&&!document.hidden)?ctx.resume():ctx.suspend()};
 const audio=()=>{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination)}};
 async function toggle(){armed=false;on=!on;clearTimeout(st);
  if(!on){show('off');if(src){fade(0,.25);st=setTimeout(rest,300)}else rest();return}
  audio();ctx.resume();
  if(!src){show('load');try{const d=await load();if(!src){src=ctx.createBufferSource();src.buffer=d;src.loop=true;src.connect(gain);src.start()}}catch(e){console.error(e);job=null;on=false;show('err');rest();return}}
  if(!on)return;show('on');rest();fade(VOL,.6)}
 b.onclick=toggle;document.addEventListener('visibilitychange',rest);show('wait');document.body.append(b);
 const EV=['pointerup','touchend','click','keydown'],off=()=>EV.forEach(k=>removeEventListener(k,auto,true));
 const begin=()=>{if(armed&&ctx.state==='running'){off();toggle()}};
 function auto(e){if(!armed){off();return}if(e&&b.contains(e.target))return;audio();ctx.onstatechange=begin;ctx.resume().then(begin,()=>{})}
 EV.forEach(k=>addEventListener(k,auto,true));auto();addEventListener('load',()=>setTimeout(()=>load().catch(()=>{}),600));
 /* 點擊音效：短短一聲「啵」，直接合成，不用音檔。跟著右上角的聲音開關；soft 給連續按數字鍵用，比較輕 */
 const SFX=.42;let last=0;
 function tap(soft){if(!on||!ctx||ctx.state!=='running')return;const n=ctx.currentTime;if(n-last<.05)return;last=n;
  const v=SFX*(soft?.55:1),f=soft?760:560,o=ctx.createOscillator(),g=ctx.createGain(),o2=ctx.createOscillator(),g2=ctx.createGain();
  o.type='sine';o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*2.1,n+.07);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+.16);
  o2.type='triangle';o2.frequency.setValueAtTime(f*4,n);g2.gain.setValueAtTime(v*.3,n);g2.gain.exponentialRampToValueAtTime(.0001,n+.03);
  o.connect(g).connect(ctx.destination);o2.connect(g2).connect(ctx.destination);o.start(n);o.stop(n+.18);o2.start(n);o2.stop(n+.05);tap.n=(tap.n||0)+1}
 /* 過場音效：音高取自背景音樂的 D 大調，疊在音樂上才不會打架。at 是從現在起幾秒後 */
 const live=()=>on&&ctx&&ctx.state==='running';let fx=null,air=null;
 const out=()=>{if(fx){const g=fx.gain,n=ctx.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(0,n,.02)}fx=ctx.createGain();fx.gain.value=SFX;fx.connect(ctx.destination);return fx};/* 連續換站時，先收掉上一段 */
 const note=(to,f,at,len,v,type='triangle')=>{const n=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+len);o.connect(g).connect(to);o.start(n);o.stop(n+len+.02)};
 const whoosh=(to,f0,f1,at,len,v)=>{if(!air){air=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=air.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const n=ctx.currentTime+at,s=ctx.createBufferSource(),q=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=air;q.type='bandpass';q.Q.value=1.1;q.frequency.setValueAtTime(f0,n);q.frequency.exponentialRampToValueAtTime(f1,n+len);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+len*.55);g.gain.exponentialRampToValueAtTime(.0001,n+len);s.connect(q).connect(g).connect(to);s.start(n);s.stop(n+len+.02)};
 const count=k=>count[k]=(count[k]||0)+1;
 /* 進入新的一站：色帶掃進來「咻」，站名出現時四個音往上，色帶離開再輕輕「咻」一聲 */
 function chapter(bare){if(!live())return;const t=out(),a=bare?0:.34;if(!bare)whoosh(t,350,2600,0,.42,.9);[587.33,739.99,880,1174.66].forEach((f,i)=>note(t,f,a+i*.075,i===3?.6:.24,i===3?.6:.45));if(!bare)whoosh(t,2200,500,1.16,.38,.45);count('chapter')}
 /* 同一站重播：像倒帶，音往下轉；畫面重新打開時兩個音往上 */
 function replay(){if(!live())return;const t=out();whoosh(t,1800,300,0,.42,.55);[1174.66,880,739.99,587.33,440].forEach((f,i)=>note(t,f,.04+i*.065,.13,.4,'sine'));note(t,587.33,1.1,.16,.4);note(t,880,1.2,.4,.45);count('replay')}
 /* 第 6–9 站的動作音效，都比點擊聲輕。名稱在 scenes3d.js 使用 */
 let bus=null;const soft=(f0,f1,len,v,at=0,type='sine')=>{const n=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+len*.6);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+len);o.connect(g).connect(bus);o.start(n);o.stop(n+len+.02)};
 /* 一下拍手：起音很快的短雜音，加一點圓圓的「啪」。謝幕是一個人帶頭、大家各自用自己的拍子跟上 */
 const pat=(at,f,v)=>{if(!air)whoosh(bus,900,900,0,.01,.0002);const n=ctx.currentTime+at,s=ctx.createBufferSource(),q=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=air;q.type='bandpass';q.Q.value=1.6;q.frequency.value=f*1.5;g.gain.setValueAtTime(v*2.1,n);g.gain.exponentialRampToValueAtTime(.0005,n+.055);s.connect(q).connect(g).connect(bus);s.start(n,Math.random()*.8);s.stop(n+.07);soft(f*.95,f*.55,.05,v*.3,at,'triangle')};
 const CUE={
  mail:()=>{[0,.09,.18].forEach(a=>soft(125,110,.08,.55,a,'square'));[1174.66,1760,1479.98].forEach((f,i)=>{note(bus,f,.1+i*.13,.75,.55,'sine');note(bus,f*2,.1+i*.13,.3,.14,'sine')})},/* 收到信：震動加三聲鈴 */
  pop:()=>soft(520,880,.14,.5),/* 對話框冒出來 */
  look:()=>{soft(660,740,.1,.4);soft(740,880,.12,.4,.13)},/* 工作人員查看 */
  ok:()=>{note(bus,880,0,.22,.5);note(bus,1174.66,.12,.5,.5)},/* 通過 */
  spark:()=>[1174.66,1479.98,1760].forEach((f,i)=>note(bus,f,i*.07,.3,.34,'sine')),/* 拿到東西 */
  heart:()=>{note(bus,739.99,0,.18,.32,'sine');note(bus,1108.73,.1,.34,.32,'sine')},
  stamp:()=>{soft(190,60,.2,1);whoosh(bus,900,300,0,.07,.8);note(bus,1174.66,.2,.4,.3,'sine')},/* 蓋章 */
  zip:()=>{for(let i=0;i<13;i++)whoosh(bus,1500+i*220,2100+i*220,i*.028,.04,1.5)},/* 拉開包包 */
  beep:()=>note(bus,1760,0,.11,.42,'sine'),/* 探測棒 */
  yay:()=>[587.33,739.99,880].forEach((f,i)=>soft(f,f*1.12,.16,.5,i*.09,'triangle')),/* 噢！品品！ */
  sit:()=>{soft(150,80,.14,.7);note(bus,587.33,.12,.2,.4);note(bus,880,.22,.45,.45)},/* 找到座位 */
  lights:()=>{whoosh(bus,250,3200,0,.9,.5);[0,.3,.6].forEach(a=>soft(150,48,.22,.95,a));[587.33,739.99,880,1174.66].forEach(f=>note(bus,f,.9,.9,.2))},/* 開演 */
  encore:()=>{[[440,.0],[587.33,.25]].forEach(([f,a],k)=>{[1,1.012,.5].forEach((m,i)=>soft(f*m*.94,f*m*(k?1:1.04),k?.32:.22,i===2?.3:.26,a,'triangle'));pat(a,1000,.55);pat(a+.03,1250,.35)})},/* 大家一起喊：安、可 */
  clap:()=>{const N=8;for(let p=0;p<N;p++){const step=.17+p*.011,f=880+p*130;for(let a=p?.25+p*.07:0,i=0;a<3;a+=step*(.93+Math.random()*.14),i++){const k=Math.min(1,.45+a/1.2)*Math.min(1,(3.15-a)/.9);pat(a,f*(.95+Math.random()*.1),(p?.5:.95)*k)}}}};/* 謝幕掌聲 */
 function cue(k){if(!live()||!CUE[k])return;if(!bus){bus=ctx.createGain();bus.gain.value=SFX*.75;bus.connect(ctx.destination)}CUE[k]();count(k)}
 return{tap,chapter,replay,cue,counts:()=>({...count}),state:()=>({on,armed,ctx:ctx&&ctx.state,vol:gain&&gain.gain.value,len:src&&src.buffer.duration,taps:tap.n||0,chapters:count.chapter||0,replays:count.replay||0})}})();
