/* 直拿的手機一律用手機版。有些瀏覽器會把手機的版面回報得比較寬（例如 600），整頁就放大回 412 寬的樣子，字才不會變小。
   條件和 css 的手機版 @media 相同；--vh、--vw 是放大後的實際畫面高與寬 */
const PHONE=(()=>{const q=matchMedia('(max-width:560px),(max-width:1000px) and (max-aspect-ratio:2/3)'),d=document.documentElement;
const fit=()=>{const w=innerWidth,h=innerHeight,z=q.matches&&w>480&&CSS.supports('zoom','2')?w/412:1;d.style.zoom=z>1?z:'';for(const [k,v] of [['--vh',h/z],['--vw',w/z/100]])z>1?d.style.setProperty(k,v+'px'):d.style.removeProperty(k)};
fit();addEventListener('resize',fit);return()=>q.matches})();
