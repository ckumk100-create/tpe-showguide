/* 流程各站的手：換成和開場同一種畫法。漫畫風的站用黑線，其他站用柔和的棕線 */
{const SP=Scene.prototype,ink=fn=>T===5?FineArt.pen('#15101c',1.05,fn):FineArt.pen('#8a4038',.62,fn),phone0=SP.phone,chibi0=chibi;
 SP.finger=()=>ink(()=>FineArt.tapHand(MOB?.6:.74,MOB?-16:-34))/* 手機畫面小，手也小一點，不蓋住字 */;
 SP.phone=function(x,y,s,rot,sc,o={}){const h=o.hands,tr=`translate(${x} ${y}) rotate(${rot}) scale(${s})`,H=FineArt.holdPhone;
  if(h)this.a+=O(G(tr,ink(H.back)));phone0.call(this,x,y,s,rot,sc,{...o,hands:0});if(h)this.t+=G(tr,ink(H.front));return this};
 SP.hold=function(x,y,s,rot=-5){const H=FineArt.holdTicket,tr=`translate(${x} ${y-18*s}) rotate(${rot}) scale(${s})`;this.a+=O(G(tr,ink(()=>H.back(1)+H.back(-1))));this.t+=G(tr,ink(()=>H.front(1)+H.front(-1)));return this};
 /* Q 版角色揮手：手掌和手指 */
 chibi=(h,d,k,o={})=>{const hero=o.acc&&T!==4&&T!==9;let s=hero?plainHero(h,d,o):chibi0(h,d,k,o);if(!(o.wave||o.both))return s;const hand=(x,q,f)=>G(`translate(${x} -104) rotate(${q}) scale(${.46*f} .46)`,FineArt.pen('#8a4038',0,()=>FineArt.skin(FineArt.HAND.open.b)));return s+hand(52,8,1)+(o.both?hand(-52,-8,-1):'')};
 /* 主角的日常造型：素色長袖上衣、牛仔褲、小髮夾。頭和 draw2d 的 chibi 相同 */
 const plainHero=(hair,top,o)=>{const arm=(s,up)=>Cap(up?`M${s*22} -62Q${s*46} -78 ${s*51} -100`:`M${s*22} -62Q${s*38} -50 ${s*38} -36`,top,15)+(up?'':C(s*38,-27,7,SKIN));
  return P('M-54 -140Q-64 -84 -46 -74H46Q64 -84 54 -140z',hair)+P('M-24 -36H24L22 -9H3L0 -24L-3 -9H-22z',FineArt.DENIM)+P('M-24 -12h20v12h-23q-4 -5 3 -12zM4 -12h20q7 7 3 12h-23z','#fff')
   +arm(-1,o.both)+arm(1,o.wave||o.both)+P('M-22 -76H22L28 -33Q0 -28 -28 -33z',top)+Ln('M-10 -72Q0 -65 10 -72','#fff',5)
   +C(0,-122,50,SKIN)+P('M-52 -118Q-56 -180 0 -180T52 -118Q40 -128 34 -146Q10 -126 -20 -138Q-34 -124 -52 -118z',hair)+Ln('M-42 -146L-33 -160',o.acc,6)
   +(o.shut?Ln('M-26 -110q8 -8 16 0M10 -110q8 -8 16 0',INK,4):E(-19,-110,6.5,9,INK,{raw:1})+E(19,-110,6.5,9,INK,{raw:1})+C(-17,-114,2.6,'#fff',{raw:1})+C(21,-114,2.6,'#fff',{raw:1}))
   +E(-33,-96,8,5,'#ff9fae',{raw:1})+E(33,-96,8,5,'#ff9fae',{raw:1})+(o.shut||o.wave?P('M-8 -97Q0 -82 8 -97z','#d9415f',{w:2,key:1}):Ln('M-6 -96q6 6 12 0',INK,3.4))}}
