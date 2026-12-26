// LOW SUN BANGLADESH title screen. Original engine attribution is in README.md.
const start=document.createElement('main');
start.id='title-screen';
start.className='sunrise';
start.innerHTML=`
  <div class="backdrop" aria-hidden="true"></div>
  <div class="bd-flag" aria-label="Bangladesh"></div>
  <h1 class="bd-brand"><span>LOW SUN</span><strong>BANGLADESH</strong><small>বাংলাদেশের রাস্তায় আপনার যাত্রা</small></h1>
  <div class="bd-edition">OPEN WORLD DRIVING EXPERIENCE <i>•</i> বাংলাদেশ</div>
  <nav aria-label="Main menu">
    <a href="?demo=0" aria-keyshortcuts="Enter Space"><b>FREE DRIVE</b><small>ফ্রি ড্রাইভ</small><kbd>↵</kbd></a>
    <a href="?mode=carrefour" aria-keyshortcuts="J"><b>CRASH CHALLENGES</b><small>ক্র্যাশ চ্যালেঞ্জ</small><kbd>J</kbd></a>
    <a href="?demo=1" aria-keyshortcuts="V"><b>WATCH DEMO</b><small>গেমপ্লে ডেমো</small><kbd>V</kbd></a>
  </nav>
  <div class="bd-footer"><span>DHAKA · VILLAGE · PADMA · CHATTOGRAM · YEAR 2040</span><span>WASD / ARROWS · TOUCH · GAMEPAD</span></div>
`;
const items=Array.from(start.querySelectorAll('a'));
const q=new URLSearchParams(location.search);
for(const [i,a] of items.entries()){
  const target=new URL(a.href);
  if(q.has('monde'))target.searchParams.set('monde',q.get('monde'));
  else target.searchParams.set('monde','neon');
  if(i===0 && q.has('s0'))target.searchParams.set('s0',q.get('s0'));
  a.href=target.href;
  a.addEventListener('focus',()=>mark(i));
  a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')mark(i)});
}
document.body.append(start);
let current=0;
function mark(i){
  current=(i+items.length)%items.length;
  items.forEach((a,k)=>a.classList.toggle('selected',k===current));
}
function move(by){mark(current+by);items[current].focus({preventScroll:true});}
mark(0);
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='ArrowDown'||e.code==='ArrowUp'){
    e.preventDefault();if(!e.repeat)move(e.code==='ArrowDown'?1:-1);
  }else if(['KeyJ','KeyV','Space','Enter','NumpadEnter'].includes(e.code)){
    e.preventDefault();if(!e.repeat)items[e.code==='KeyJ'?1:e.code==='KeyV'?2:current].click();
  }
});
let axis=0,pressed=false;
function gamepad(){
  let pad;
  try{pad=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return;}
  if(pad){
    const v=pad.axes[1]||0;
    const turn=pad.buttons[13]?.pressed||v>.55?1:pad.buttons[12]?.pressed||v<-.55?-1:0;
    const enter=pad.buttons[0]?.pressed||pad.buttons[9]?.pressed;
    if(turn&&turn!==axis)move(turn);
    if(enter&&!pressed)items[current].click();
    axis=turn;pressed=enter;
  }
  if(pad)requestAnimationFrame(gamepad);else setTimeout(gamepad,500);
}
if(navigator.getGamepads)requestAnimationFrame(gamepad);
