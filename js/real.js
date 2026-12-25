/* 擬真介面：手機、電腦、ibon 機台的螢幕內容（HTML，可以點）。
   官網和 IG 是重新畫的示意畫面；ibon 售票網、機台與 SurveyCake 參考公開頁面重畫。
   螢幕裡只放真實介面會有的內容，說明一律寫在螢幕外面。所有資料都是固定的示範字串，沒有任何輸入框，不會送出東西。 */
const RV={};const resetR=()=>{for(const k in RV)delete RV[k]};resetR();
const art=f=>{const t=T,o=u;T=1;u=UI();const s=f();T=t;u=o;return s};
const ic=(d,s=20,x='')=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" ${x}>${d.split('|').map(p=>`<path d="${p}"/>`).join('')}</svg>`;
const I={menu:'M3 6h18M3 12h18M3 18h18',find:'M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 0 0 0-13zM15.500 15.500L21 21',user:'M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM4 21q0-7 8-7t8 7',heart:'M12 20Q2 13 4 7.500Q7 3 12 8Q17 3 20 7.500Q22 13 12 20z',talk:'M4 5h16v11h-9l-5 4v-4H4z',send:'M3 4l18 7-18 9 4-9z',save:'M6 3h12v18l-6-5-6 5z',home:'M4 11l8-7 8 7v10h-6v-6h-4v6H4z',cart:'M2 4h3l3 11h10l3-8H6M9 20h.1M17 20h.1',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',back:'M15 4l-8 8 8 8',mail:'M3 6h18v13H3zM3 7l9 7 9-7',pin:'M12 21Q5 13 5 9a7 7 0 0 1 14 0q0 4-7 12zM12 7v4',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',plus:'M12 4v16M4 12h16',minus:'M4 12h16',phone:'M6 3l4 1 1 5-3 2q2 4 5 5l2-3 5 1 1 4q-2 3-5 3Q5 18 3 7q0-3 3-4z',ok:'M4 13l5 5L20 6',down:'M5 9l7 7 7-7',turn:'M20 5v5h-5M20 10a8 8 0 1 0 1 5',pc:'M4 5h16v11H4zM2 20h20'};
/* 原創示意海報，不用官方圖 */
const rposter=(w=600,h=300,t=1)=>art(()=>{const n=w>h*1.5?5:3,s=h/(w>h*1.500?265:300);return`<svg class="po" viewBox="0 0 ${w} ${h}" role="img" aria-label="RESET 公演示意圖"><rect width="${w}" height="${h}" fill="#f4a58c"/><path d="M0 0H${w}V${h*.62}Q${w*.7} ${h*.4} ${w*.4} ${h*.66}T0 ${h*.58}z" fill="#f3c0c8"/>${[.1,.27,.72,.92].map((q,i)=>`<path transform="translate(${w*q} ${h*(.14+i%2*.12)}) scale(${h/300})" d="M0-26Q3-3 20 0Q3 3 0 26Q-3 3-20 0Q-3-3 0-26z" fill="#fff"/>`).join('')}${Array.from({length:n},(_,i)=>i).sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2)).map(i=>`<g transform="translate(${w/2+(i-(n-1)/2)*w*.155*(n===3?1.65:1)} ${h-4}) scale(${s*.72})">${chibi(...CAST[i],{wave:i%2===0,both:i===(n>>1)})}</g>`).join('')}${t?`<text x="${w/2}" y="${h*.23}" text-anchor="middle" font-size="${h*.17}" font-weight="900" fill="#8c2f55" stroke="#fff" stroke-width="${h*.03}" paint-order="stroke">RESET 公演</text>`:''}</svg>`});
/* 公告貼文主圖：原創海報 */
const igpic=()=>`<div class="igp">${rposter(600,400)}<b>12 月公演　12/4 中午開賣</b></div>`;
/* 票區圖：依公開的分區圖重畫 */
const ZONES=[['O',10,'左區 O 排','#fbc590'],['N',52,'左區 N 排','#f5862a'],['P',506,'右區 P 排','#ffd24a'],['Q',548,'右區 Q 排','#ffe28e']];
const zmap=(cls='')=>`<svg class="zm ${cls}" viewBox="0 0 600 440" role="img" aria-label="票區圖：舞台左側 O、N 排，右側 P、Q 排，中區 A 到 M 排"><rect width="600" height="440" fill="#fff"/><g text-anchor="middle" font-weight="700" font-size="20">${ZONES.map(z=>`<rect x="${z[1]}" y="14" width="42" height="150" fill="${z[3]}"/>${[...z[2].replace(/ /g,'')].map((c,i)=>`<text x="${z[1]+21}" y="${44+i*28}">${c}</text>`).join('')}`).join('')}<rect x="146" y="14" width="308" height="150"/><text x="300" y="102" fill="#fff" font-size="38">舞台</text><rect x="156" y="182" width="288" height="52"/><path d="M156 182l50 52M206 182l-50 52M394 182l50 52M444 182l-50 52" stroke="#fff" stroke-width="2"/><rect x="206" y="182" width="188" height="52" fill="#6f9fcd"/><text x="300" y="215" fill="#fff">中區 A-B 排</text><rect x="156" y="234" width="288" height="96" fill="#3a78a8"/><text x="300" y="291" fill="#fff" font-size="24">中區 C-I 排</text><rect x="60" y="330" width="480" height="98" fill="#23506d"/><text x="300" y="388" fill="#fff" font-size="24">中區 J-M 排</text></g></svg>`;

const hot=c=>c?' data-hot':'';
const nx=(l,cls='',h=1,x='')=>`<button class="${cls}" data-n${hot(h)} ${x}>${l}</button>`;
const ac=(l,a,cls='',h=0,x='')=>`<button class="${cls}" data-a="${a}"${hot(h)} ${x}>${l}</button>`;

/* ---------- 外框：手機狀態列、瀏覽器 ---------- */
const bar=(t,c='')=>`<div class="st ${c}"><b>${t}</b><i>練習畫面</i><span>${ic('M3 19v-4M8 19v-7M13 19V9M18 19V5',17)}<em></em></span></div>`;
const urlOf=o=>o.snap?'官方網站（示意）':`${o.app?o.tab:o.url}（示範）`;
const wrap={phone:(body,o)=>`<div class="scr phone ${o.app?'isapp':''}">${o.lock?'':bar(o.t||'20:10',o.dark)}${o.app?'':`<div class="addr">${ic(I.lock,13)}<span>${urlOf(o)}</span>${ic(I.turn,15)}</div>`}${o.head||''}<div class="page" data-scroll>${body}</div>${o.foot||''}<div class="hb"></div></div>`,
 wide:(body,o)=>`<div class="scr wide"><div class="tabs1"><span>${o.tab}</span><i>練習畫面</i></div><div class="addr"><u></u><u></u><span>${ic(I.lock,13)} ${urlOf(o)}</span></div>${o.head||''}<div class="page" data-scroll>${body}</div>${o.foot||''}</div>`,
 paper:(body,o)=>`<div class="scr paper"><div class="page" data-scroll>${body}</div>${o.foot||''}</div>`};

/* ---------- 官網：重新畫的示意畫面（demo/），沒有官方標誌、圖片與真的連結。標記的位置是圖上的 y 座標，from 是開始捲動的地方，to 是停下來的地方 ---------- */
const SITE={m:[390,2263],d:[1100,2277],l:[390,742],i:[390,756]};
const LINK=[56,2001,278,42],MARK={m:{info:692,sale:1135,svq:1712},d:{info:850,sale:1242,svq:1760}};
const shot=(k,{from,to,hot:h,list,home,t}={})=>{const w=k==='wide',f=home?'i':list?'l':w?'d':'m',[W,H]=SITE[f],y=v=>typeof v==='string'?MARK[f][v]??0:v,pc=v=>(v/H*100).toFixed(3)+'%',mk=(n,v)=>v===undefined?'':`<i class="mk0" data-${n} style="top:${pc(y(v))}"></i>`,im=(n,a='')=>`<img src="demo/${n}.webp" alt="${a}" draggable="false">`;
 return wrap[k](`<div class="snap" style="aspect-ratio:${W}/${H}">${im(f+'_b',home?'官網首頁示意畫面，最上面是 RESET 公演的 banner':list?'官網活動列表示意畫面':'官網 12 月公演頁示意畫面，有場次、開賣時間、票價和問卷連結')}${mk('from',from)}${mk('to',to)}${h?`<button class="lnk" data-n data-hot aria-label="${h[4]}" style="left:${h[0]/W*100}%;top:${pc(h[1])};width:${h[2]/W*100}%;height:${h[3]/H*100}%"></button>`:''}</div>`,{snap:1,tab:'公演官網',t,head:`<div class="snaph">${im(w?'d_h':'m_h')}</div>`,foot:w?'':`<div class="snaph">${im(home?'i_f':'m_f')}</div>`})};

/* ---------- ibon 售票網（灰底、桃紅導覽列、六步驟） ---------- */
const IB={url:'ibon 售票系統',tab:'ibon 售票系統'};
const ibHead=w=>`<header class="ib-h">${w?'':ic(I.menu,22)}<b>ibon <i>售票系統</i></b>${w?`<em></em><span>${ic(I.find,14)} 詳細搜尋</span><span>退票查詢</span><span>訂單查詢</span><span class="pk">王小台</span>`:`<em></em>${ic(I.find,19)+ic(I.user,19)}`}</header><nav class="ib-n">${['訂房','高鐵聯票','旅遊','展覽','運動','娛樂'].map(x=>`<span>${x}</span>`).join('')}</nav>`;
const STEP=['選擇活動','選擇票區','座位/數量','填寫資訊','購票確認','訂票完成'];
const ibStep=n=>`<ol class="ib-s">${STEP.map((x,i)=>`<li class="${i===n?'on':''}"><b>${i+1}</b><span>${x}</span></li>`).join('')}</ol><h2 class="ib-t">TPE48 公演～RESET (2026.12月)～</h2>`;
const kv=(a,c='')=>`<dl class="kv ${c}">${a.map(q=>`<div class="${q[2]||''}"><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join('')}</dl>`;
const ibEvent=(w,open)=>`${ibHead(w)}<div class="ib-b"><section class="ib-top">${rposter(600,310)}<div><h2>TPE48 公演～RESET (2026.12月)～</h2><p>售票平台：<b>ibon 機台、線上購票</b></p><p>票券型態：<b>ibon 紙券</b></p></div></section><div class="ib-now">${open?'<b>開賣了</b>':'<b>還沒開賣</b>'}<span>現在 <strong class="${open?'':'cd'}">${open?'12:00:00':'11:59:58'}</strong></span></div><div class="ib-row hd"><span>演出日期</span><span>場地</span><span></span></div>${SHOWS.map((d,i)=>`<div class="ib-row"><span>${ic(I.cal,14)} 2026/${d[0]}(${d[1]}) ${d[2]}</span><span>${ic(I.pin,14)} 烏梅劇院</span><span>${open?nx(ic(I.pc,15)+' 線上購票','buy',i===3):`<button class="buy off" disabled>${ic(I.pc,15)} 線上購票</button>`}<small>2026/12/4 12:00 開始</small></span></div>`).join('')}</div>`;
const tick=(w)=>`<div class="ib-tb"><div class="hd"><span>名稱</span><span>票種</span><span>數量</span><span>價格(NT$)</span></div><div><span>RESET 公演<br>12/20(日) 17:00</span><span>全票</span><span>1</span><span>1,000</span></div></div>`;
const ORDER='A1234567890123',PICK='12345678',SEATNO='18';

/* 問卷題目：[代號, 題目, 示範答案或選項序號, 選項] */
const SVQ=[['ses','參加場次',0,['12/20 (日) 17:00 場次']],['seat','座位編號','18'],['ord','訂單編號',ORDER],['nm','姓名','王小台'],['pid','身分證字號','A000000000'],['em','Email','demo@example.com'],['kind','您的票券種類是？',0,['一般票','身障優惠票']],['sex','參加者性別',1,['男','女']],['read','注意事項1',0,['我已閱讀']],['fan','是否申請會員限定席？',1,['是','否']],['mate','是否需登記同行者？',1,['需要','不需要']]];
/* 一閃一閃的小星星，提示要找的號碼 */
const TWK='<i class="twk"></i><i class="twk"></i><i class="twk"></i>';
const SC={
 notice:[k=>k==='wide'?shot(k,{from:0}):wrap[k](`<div class="ig"><header>${ic('M20 12H4|M11 5l-7 7 7 7',24)}<b>貼文</b></header><article><div class="who"><i class="av"></i><b>demo_theater</b>${ic('M4 9h16|M4 15h10',22)}</div><div class="pic">${igpic()}</div><div class="cp"><div class="act">${ac(ic(I.heart,26),'like',RV.like?'liked':'',0,`aria-label="按讚" aria-pressed="${!!RV.like}"`)}${ic(I.talk,25)+ic('M7 8h11v6M15 11l3 3 3-3M17 17H6v-6M3 14l3-3 3 3',25)+ic(I.send,25)}<em></em>${ic(I.save,25)}</div><p><b>demo_theater</b> 12 月的 RESET 公演要來了！（示範貼文）</p><p>場次：<br>${SHOWS.map(d=>`&gt; 2026/${d[0]} (${d[1]}) ${d[2]}`).join('<br>')}</p><p>地點：華山1914文化創意產業園區　烏梅劇院</p><p>詳細資訊請看官方網站</p><p>開賣時間：2026/12/4 (五) 中午 12:00</p><p class="tg">#示範貼文 #劇場公演 #12月公演</p><small>11月30日</small></div></article><i data-to="end"></i></div>`,{app:1,tab:'Instagram',t:'20:10'}),
  k=>shot(k,{from:0,to:'info',t:'20:12'}),
  k=>shot(k,{from:'info',to:'sale',t:'20:13'})],
 ticket:[k=>wrap[k](ibEvent(k==='wide',0),{...IB,t:'11:59'}),k=>wrap[k](ibEvent(k==='wide',1),{...IB,t:'12:00'}),
  k=>wrap[k](`${ibHead(k==='wide')}<div class="ib-b card">${ibStep(1)}${kv([['活動時間','2026/12/20 17:00'],['取票方式','超商取票'],['購票方式','<i class="rd1 on"></i>電腦配位']])}<div class="two1"><div class="ib-tb z"><div class="hd"><span>票區</span><span>票價(NT$)</span><span>空位</span></div><button data-n data-hot><span>一般席（座位抽選）</span><span>1,000</span><span class="pk">熱賣中</span></button><div><span>身障席</span><span></span><span></span></div></div><div>${zmap()}</div></div></div>`,{...IB,t:'12:00'}),
  k=>wrap[k](`${ibHead(k==='wide')}<div class="ib-b card">${ibStep(2)}${kv([['活動時間','2026/12/20 17:00'],['票區','一般席（座位抽選）']])}<div class="ib-q"><div><b>全票</b><span>NT$1,000</span></div><div class="stp">${ac(ic(I.minus,18),'q0','',0,'aria-label="減少"')}<strong>${RV.qty?1:0}</strong>${ac(ic(I.plus,18),'q1','',!RV.qty,'aria-label="增加一張"')}</div></div><p class="nt">每次限購 1 張</p>${RV.err?`<p class="er" role="alert">${RV.err}</p>`:''}${RV.qty?nx('下一步','ib-go'):ac('下一步','need','ib-go')}</div>`,{...IB,t:'12:01'}),
  k=>wrap[k](`${ibHead(k==='wide')}<div class="ib-b card">${ibStep(4)}<p class="tm">請在 10 分鐘內完成訂購</p>${tick()}<div class="sum"><span>每筆取票手續費 30 元</span><b>$1,000</b></div>${kv([['聯絡電話','0900-000-000'],['電子郵件','demo@example.com'],['付款方式','<i class="rd1 on"></i>信用卡'],['取票方式','<i class="rd1 on"></i>ibon 紙票']],'one')}${ac(`<i class="ck ${RV.agree?'on':''}">${RV.agree?ic(I.ok,14):''}</i>我已詳細閱讀並同意`,'agree','agr',!RV.agree,`aria-pressed="${!!RV.agree}"`)}${RV.err?`<p class="er" role="alert">${RV.err}</p>`:''}${RV.agree?nx('下一步','ib-go'):ac('下一步','need2','ib-go')}</div>`,{...IB,t:'12:03'}),
  k=>wrap[k](`${ibHead(k==='wide')}<div class="ib-b card">${ibStep(5)}<div class="done1">${ic(I.ok,34)}<div><b>感謝您！您已完成訂購步驟。</b><span>訂單編號 ${ORDER}</span></div></div>${tick()}<div class="sum"><span>已付款</span><b>$1,000</b></div>${kv([['取票序號',`<strong class="no">${PICK}</strong>`],['取票方式','7-11 ibon 機台'],['期限','演出前都可以領']],'one')}</div>`,{...IB,t:'12:05'})],
 survey:[k=>shot(k,{list:1,t:'21:00',hot:[16,78,358,148,'2026/12/18 到 12/20 TPE48 公演']}),
  k=>shot(k,{from:0,to:'svq',t:'21:01',hot:[...LINK,'開啟 12/20（日）17:00 場的問卷']}),
  k=>wrap[k](`${ibHead(k==='wide')}<div class="ib-b card"><div class="tb1"><b>訂單明細</b><span>票券內容</span></div>${kv([['訂單編號',`<strong class="no">${ORDER}</strong>${TWK}`,'mk1'],['名稱','RESET 公演'],['活動時間','2026/12/20 17:00'],['訂單狀態','等待取票'],['票券數量','1'],['座位編號',`<strong class="no">${SEATNO}</strong>${TWK}`,'mk1']],'one')}</div>`,{...IB,t:'21:02'}),
  k=>{if(RV.sent)return wrap[k](`<div class="sv done"><div class="svc">${rposter(600,190)}<div class="svb"><i>${ic(I.ok,40)}</i><h1>感謝您的填寫</h1><p>問卷已送出。</p></div></div></div>`,{url:'SurveyCake 問卷',tab:'座位抽選登記',t:'21:08'});
   const next=SVQ.find(q=>RV[q[0]]===undefined)?.[0];
   const body=SVQ.map(([key,t,v,op],i)=>`<section data-q="${key}"><h3><sup>${i+1}</sup>${t}</h3>${op?`<div class="ops">${op.map((x,j)=>ac(`<i class="${RV[key]===j?'on':''}"></i>${x}`,`o:${key}:${j}`,RV[key]===j?'on':'',next===key&&j===v,`aria-pressed="${RV[key]===j}"`)).join('')}</div>`:ac(RV[key]===undefined?'<span></span>':`<span>${v}</span>`,'fill:'+key,'fd'+(RV[key]===undefined?'':' ok'),next===key,`aria-label="${t}，點一下填入示範資料"`)}</section>`).join('');
   return wrap[k](`<div class="sv"><div class="svc">${rposter(600,190)}<div class="svb"><h1>2026.12月 RESET公演 座位抽選登記</h1>${body}</div></div></div>`,{url:'SurveyCake 問卷',tab:'座位抽選登記',t:'21:05',foot:`<footer class="sv-f">${RV.err?`<p class="er" role="alert">${RV.err}</p>`:''}${ac('送出',next?'need3':'sent','',!next)}</footer>`})},
  /* 送出後的系統回信：內容就是上一步填的示範資料 */
  k=>wrap[k](`<div class="ml mlsv"><header>${ic(I.back,22)}<span>收件匣</span><em></em>${ic(I.save,20)}</header><h1>SurveyCake | 謝謝您填寫了問卷</h1><div class="frm"><i>S</i><p><b>SurveyCake</b><br><small>寄給 demo@example.com　12/4 21:08</small></p></div><div class="svr" data-to><b class="lg">SurveyCake</b><div><h2><mark>已經收到您的回覆</mark></h2><p>親愛的受訪者，您好，<br>謝謝您填寫了此份問卷，我們非常感激您抽出時間，提供真實的資訊和寶貴的建議。</p><dl>${SVQ.slice(0,4).map(([,t,v,op])=>`<dt>${t}</dt><dd>${op?op[v]:v}</dd>`).join('')}</dl></div></div></div>`,{app:1,tab:'信箱',t:'21:08'})],
 letter:[k=>{const n=`<button class="note" data-n data-hot><i>${ic(I.mail,22)}</i><span><b>公演通知</b><small>現在</small><strong>公演座位通知</strong>您的座位已經排好了，請查看開演時間與座位。</span></button>`;return k==='phone'?`<div class="scr phone lockd">${bar('','w')}<div class="clk"><span>12月18日 星期五</span><b>20:15</b></div>${n}<div class="lkf"><i></i><span>向上滑動來解鎖</span><i></i></div><div class="hb"></div></div>`:`<div class="scr wide lockd"><div class="tabs1 dk"><span>12月18日 星期五　20:15</span><i>練習畫面</i></div>${n}</div>`},
  k=>wrap[k](`<div class="ml">${k==='paper'?'':`<header>${ic(I.back,22)}<span>收件匣</span><em></em>${ic(I.save,20)}</header>`}<h1>2026.12月RESET公演 座位通知</h1><div class="frm"><i>公</i><p><b>公演通知</b><br><small>寄給 demo@example.com　12/18 20:15</small></p></div><p>王小台 先生/小姐：</p><p>您購票參加的活動為 <mark>2026-12-20 (日) 17:00</mark> 舉辦的《2026.12月RESET公演》</p><p class="big1">紀念票卡領取時間為：<mark>15:30 ~ 16:55</mark></p><p>您的領取編號同 ibon座位編號，為：<b>${SEATNO} 號</b><br>請攜帶於 ibon 印出的票券，向工作人員交換您的紀念票卡。</p><div class="seat"><small>→ 您的座位安排為</small><b>中區 - E排 8</b></div><p>※ 請攜帶含照片、由政府核發之身分證件。<br>※ 僅持 ibon 的票券無法直接入場。</p><i data-to="end"></i></div>`,{app:1,tab:'信箱',t:'20:16'})]};

/* ---------- ibon 機台（淺綠底、粉紅標題列、藍灰箭頭鈕） ---------- */
const kio=(t,body,f='')=>`<div class="scr kio"><header><span>${t}</span><i>練習畫面</i><u>${ic(I.home,24)}</u></header><div class="kb">${body}</div>${f?`<footer>${f}</footer>`:''}</div>`;
const kh=(t,p,sel)=>`<div class="kt"><h1>${t}</h1><span class="pg"><i style="width:${p}%"></i></span></div>${sel?`<p class="sel">您已選擇：<b>${sel}</b></p>`:''}`;
const bk='<span class="ar l">返回</span>',PADN=[1,2,3,4,5,6,7,8,9,0],key=(k,V)=>n=>ac(n,`key:${k}:${n}`,'',String(n)===V[RV[k]||0]);
const pad2=(k,V)=>`<div class="pad2"><div class="az">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>`<span>${c}</span>`).join('')}</div><div class="nn">${PADN.map(key(k,V)).join('')}</div><div class="cc"><span>←<br>倒退</span>${ac('重新<br>輸入','clr:'+k)}</div></div>`;
const kdet=(fee)=>`<div class="ktb"><div class="hd"><span>日期時間</span><span>區域/座位</span><span>票種</span><span>票價</span></div><div><span><b>12/20 17:00</b><br>RESET 公演</span><span>一般席</span><span>全票</span><span>1,000</span></div></div><p class="kst">${fee?'共 1 張　金額 0 元　手續費 30 元<br>應繳金額 <b>30</b> 元':'共 1 張　應繳金額 <b>1,000</b> 元'}</p>`;
const slip=()=>kio('票券中心',kh('列印繳費單，請稍候！',100)+`<div class="kpr"><svg viewBox="0 0 90 170" aria-hidden="true"><rect x="8" y="4" width="74" height="34" rx="4" fill="#4a5846"/><rect x="8" y="42" width="74" height="46" rx="4" fill="#d8dde0"/><rect x="14" y="47" width="62" height="36" fill="#c5d6b6"/><rect x="10" y="92" width="70" height="74" rx="3" fill="#e9ecee"/><rect x="16" y="98" width="30" height="16" fill="#4a5846"/><path d="M19 106h24v26H19z" fill="#fff" stroke="#888"/></svg><p>請拿取「繳費單」及「持票須知」，並於<b>十分鐘內</b>至門市櫃檯付款<strong>進行取票</strong>，逾時未完成，需重新操作。</p></div>`);
/* 首頁也能進公演頁：點最上面的 banner */
const HOMEPG=k=>shot(k,{home:1,t:'21:00',hot:[5,5,380,179,'首頁 banner：TPE48 RESET 公演']});
const KS={
 ticket:[()=>kio('展演活動',kh('選擇時間',25,'TPE48 RESET 公演')+`<div class="kgr s2">${SHOWS.map(d=>`<span class="off"><b>2026/${d[0]} ${d[2]}</b>RESET 公演<br><em>12/4 12:00 啟售</em></span>`).join('')}</div>`,bk+`<span class="now">現在 <b class="cd">11:59:58</b></span>`),
  ()=>kio('展演活動',kh('選擇時間',25,'TPE48 RESET 公演')+`<div class="kgr s2">${SHOWS.map((d,i)=>nx(`<b>2026/${d[0]} ${d[2]}</b>RESET 公演<br><em>熱賣中</em>`,'',i===3)).join('')}</div>`,bk+`<span class="now">現在 <b>12:00:00</b></span>`),
  ()=>kio('展演活動',kh('選擇區域',45,'RESET 公演，12/20 17:00')+`<div class="kz">${zmap()}<div class="kgr s1">${nx('<b>一般席</b>1,000 元')}<span class="off"><b>身障席</b></span></div></div>`,bk),
  ()=>kio('展演活動',kh('選擇票種及張數',60,'RESET 公演，12/20 17:00，一般席')+`<div class="kq"><span>全票<b>1,000<small>元</small></b></span><div>${ac(ic(I.minus,20),'k0','',0,'aria-label="減少"')}<b>${RV.kq?1:0}張</b>${ac(ic(I.plus,20),'k1','',!RV.kq,'aria-label="增加一張"')}</div></div>`,bk+(RV.kq?nx('電腦配位','ar'):'<span class="ar dis">電腦配位</span>')),
  ()=>kio('展演活動票',kh('確認明細',80,'TPE48 RESET 公演')+kdet(0),bk+nx('確認','ar r')),
  ()=>slip()],
 pickup:[()=>`<div class="scr kio home"><header><button class="pl" data-n data-hot><u>123</u>代碼輸入／掃描</button><span class="pl">${ic(I.find,14)}語音/關鍵字查詢</span><i>練習畫面</i></header><div class="kh6">${[['儲值/繳費','遊戲點數、電信費、信用卡費','#4a8fa8'],['好康/紅利','點數、集點卡、保險','#c0392b'],['購票/取票/訂房','交通票、售票系統、展演活動票','#c9587a'],['寄件/購物','交貨便、宅急便、預購','#4a6a94'],['列印/掃描','雲端列印、文件、相片','#6d9b2a'],['生活服務','電子發票、計程車、查詢','#c0702c']].map(q=>`<span style="--c:${q[2]}"><b>${q[0]}</b>${q[1]}</span>`).join('')}</div></div>`,
  ()=>{const full=RV.kc>=PICK.length;return kio('代碼輸入',`<div class="ktab"><b>自行輸入代碼</b><span>▥ ▦ 掃描</span></div><div class="kin"><label>代碼輸入：</label><output>${PICK.slice(0,RV.kc||0)}</output></div><div class="knx">${full?nx('下一步','ar'):'<span class="ar dis">下一步</span>'}</div>`+pad2('kc',PICK)).replace('scr kio','scr kio code')},
  ()=>kio('展演活動',kh('閱讀服務須知',30)+`<div class="kread"><b>取票前請先閱讀</b><p>・請確認活動名稱、日期時間、張數與票種。</p><p>・列印出的「繳費單」與「持票須知」不是入場票券，請於十分鐘內至門市櫃檯繳費領取票券。</p><p>・每筆取票需支付手續費，票券請妥善保管，遺失或毀損恕不補發。</p><p>・退換票請依主辦單位與售票系統公告的規定辦理。</p><i data-to="end"></i></div>`,`<span class="ar sq">不同意，結束服務</span>`+nx('同意，繼續下一步','ar sq')),
  ()=>kio('展演活動票',kh('確認明細',85,'TPE48 RESET 公演')+kdet(1),bk+nx('確認','ar r')),
  ()=>slip(),null,()=>slip()]};

/* 動作：只改畫面上的示範狀態 */
function realAct(a){const [k,x,y]=a.split(':');RV.err='';
 if(k==='like')RV.like=!RV.like;else if(k==='q1'){if(RV.qty)RV.err='每次限購 1 張，不能再加了。';RV.qty=1}else if(k==='q0')RV.qty=0;
 else if(k==='need')RV.err='先按 ＋ 選 1 張。';else if(k==='agree')RV.agree=!RV.agree;else if(k==='need2')RV.err='先勾選「我已詳細閱讀並同意」。';
 else if(k==='k1')RV.kq=1;else if(k==='k0')RV.kq=0;else if(k==='key'){const V=PICK,n=RV[x]||0;if(n<V.length)RV[x]=n+1}else if(k==='clr')RV[x]=0;
 else if(k==='o')RV[x]=+y;else if(k==='fill')RV[x]=1;else if(k==='need3')RV.err='還有題目沒填。';else if(k==='sent')RV.sent=1}

/* 把螢幕放進場景：位置沿用 Scene 的座標 */
const DEV={phone:[270,480,340],kiosk:[300,250,440],wide:[424,300,640],paper:[270,472,340]};
const devL=d=>d.l||DEV[d.k][2];/* 螢幕的排版寬度，越小字越大 */
const devHtml=d=>`<div class="rw ${d.k} ${d.l?'near':''}" style="width:${devL(d)}px;height:${devL(d)*DEV[d.k][1]/DEV[d.k][0]}px">${d.f()}</div>`;
let DEVS=[];
function mountReal(host,S){DEVS=S.devs;const h=document.createElement('div');h.className='hw';h.style.cssText=`width:${S.W}px;height:${S.H}px`;host.insertBefore(h,host.lastElementChild.classList.contains('tone')?host.lastElementChild.previousElementSibling:host.lastElementChild);
 h.innerHTML=DEVS.map((d,i)=>{const w=DEV[d.k][0],l=devL(d);return`<div class="dv" data-d="${i}" style="transform:translate(${d.x}px,${d.y}px) rotate(${d.rot}deg) scale(${d.s}) translate(${d.ox}px,${d.oy}px) scale(${w/l})">${devHtml(d)}</div>`}).join('');h.querySelector('.note,.mlsv')?.closest('.dv').classList.add('buzz');fitReal(host);jumpReal(host);aimReal(host);h.querySelectorAll('img').forEach(i=>i.complete||i.addEventListener('load',()=>aimReal(host),{once:true}))}
function fitReal(host){const h=host.querySelector('.hw');if(!h)return;const W=parseFloat(h.style.width),H=parseFloat(h.style.height),r=[host.clientWidth,host.clientHeight],s=Math.max(r[0]/W,r[1]/H);h.style.transform=`translate(${(r[0]-W*s)/2}px,${(r[1]-H*s)/2}px) scale(${s})`;h.dataset.s=s}
const hotsReal=host=>[...host.querySelectorAll('.dv')].map(d=>d.querySelector('[data-hot]')).filter(Boolean);
const topIn=(e,sc)=>{let y=0,n=e;while(n&&n!==sc){y+=n.offsetTop;n=n.offsetParent}return y};
/* 這個畫面要捲到哪裡：官網的標記、文章結尾，或是要點的那一格 */
const goalReal=(sc,k='to')=>{const m=sc.querySelector(`[data-${k}]`),max=sc.scrollHeight-sc.clientHeight,h=sc.querySelector('[data-hot]');if(m)return Math.max(0,Math.min(max,m.dataset[k]==='end'?max:topIn(m,sc)));if(k==='to'&&h)return Math.max(0,Math.min(max,topIn(h,sc)+h.offsetHeight/2-sc.clientHeight*.5));return null};
/* 進到畫面時的位置。auto：等一下會用手勢捲動，先停在開頭；否則直接停在重點 */
let AUTO=false;
function jumpReal(host){host.querySelectorAll('[data-scroll]').forEach(sc=>{const to=goalReal(sc,AUTO?'from':'to')??goalReal(sc,'from');if(to!==null)sc.scrollTop=to})}
/* 提示圈和手指：圈在要點的位置，手指從右下方伸進來，不蓋住字 */
function aimReal(host){const h=host.querySelector('.hw'),g=host.querySelector('.tapr');if(!h||!g||g.dataset.roll)return;const H=h.getBoundingClientRect(),s=H.width/h.offsetWidth;let o='';
 hotsReal(h).forEach(e=>{const b=e.getBoundingClientRect(),q=e.closest('[data-scroll]')?.getBoundingClientRect();if(!b.width||q&&(b.top+b.height*.7>q.bottom||b.bottom-b.height*.7<q.top))return;o+=Scene.prototype.tap((b.right-H.left-Math.min(16*s,b.width*.12))/s,(b.bottom-H.top-Math.min(4*s,b.height*.08))/s)});
 g.innerHTML=o}
/* 手指往上滑，螢幕跟著捲。回傳時代表捲完，或使用者自己接手 */
async function rollReal(host,ok,fast=1){const L=[...host.querySelectorAll('[data-scroll]')].map(sc=>({sc,a:sc.scrollTop,b:goalReal(sc)})).filter(q=>q.b!==null&&Math.abs(q.b-q.a)>8);if(!L.length)return;
 const g=host.querySelector('.tapr'),h=host.querySelector('.hw'),m=L.find(q=>!q.sc.closest('.wide'))||L[0],n=Math.max(1,Math.min(5,Math.ceil(Math.abs(m.b-m.a)/(m.sc.clientHeight*.8)))),H=h.getBoundingClientRect(),s=H.width/h.offsetWidth,r=m.sc.getBoundingClientRect(),D=750/fast;
 if(!m.sc.closest('.wide')){g.dataset.roll=1;g.innerHTML=`<g transform="translate(${(r.left+r.width*.68-H.left)/s} ${(r.top+r.height*.74-H.top)/s})"><g class="swipe" style="--d:${D}ms;--y:${(m.b>m.a?-1:1)*r.height*.42/s}px">${Scene.prototype.finger()}</g></g>`}
 const t0=performance.now();await new Promise(done=>{const f=()=>{const t=performance.now()-t0,i=Math.min(n,Math.floor(t/D)),k=Math.min(1,(t-i*D)/(D*.8)),e=Math.min(1,(i+(i<n?1-(1-k)**3:0))/n);if(!ok()||!host.isConnected||!m.sc.isConnected)return done();L.forEach(q=>q.sc.scrollTop=q.a+(q.b-q.a)*e);t<n*D?requestAnimationFrame(f):done()};requestAnimationFrame(f)});
 delete g.dataset.roll;g.innerHTML='';aimReal(host)}
/* 點下去的特效：指尖冒出圈圈和放射小線。放在主畫面最上層，換到下一個畫面時才不會被切斷 */
const RAYS=Array.from({length:8},(_,i)=>`<path d="M0-27V-41" transform="rotate(${i*45+22})"/>`).join('');
function burstReal(host){const box=host.parentNode,B=box.getBoundingClientRect(),z=B.width/box.offsetWidth;host.querySelectorAll('.tapr .ring').forEach(e=>{const r=e.getBoundingClientRect(),f=document.createElement('i');f.className='tapfx';f.setAttribute('aria-hidden','true');f.style.left=((r.left+r.right)/2-B.left)/z+'px';f.style.top=((r.top+r.bottom)/2-B.top)/z+'px';
 f.innerHTML=`<svg viewBox="-60 -60 120 120"><circle class="a" r="24"/><circle class="b" r="24"/><g class="k">${RAYS}</g><g class="y">${RAYS}</g></svg>`;box.append(f);setTimeout(()=>f.remove(),650)})}
const hitReal=(host,soft)=>{burstReal(host);if(host.querySelector('.tapr .ring'))Music.tap(soft);const g=host.querySelector('.tapr');g.classList.remove('hit');g.getBoundingClientRect();g.classList.add('hit');hotsReal(host).forEach(e=>e.classList.add('press'))};
function redrawReal(host){host.querySelectorAll('.dv').forEach(d=>{const a=document.activeElement,k=d.contains(a)&&a.dataset.a,sc=d.querySelector('[data-scroll]'),y=sc?.scrollTop||0;d.innerHTML=devHtml(DEVS[+d.dataset.d]);const n=d.querySelector('[data-scroll]');if(n)n.scrollTop=RV.sent?0:y;if(k)(d.querySelector(`[data-a="${CSS.escape(k)}"]`)||d.querySelector('[data-hot]'))?.focus({preventScroll:true})});host.querySelector('.tapr')?.classList.remove('hit');aimReal(host)}
