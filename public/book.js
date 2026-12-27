const vouchers=[
 {name:"The Wave",caption:"A surf session in Bristol",qty:1,unit:"session",tint:"#bfe6ed",detail:"Maybe you can become as cool as me if you try hard enough, maybe I will just show you up instead."},
 {name:"Sex shop trip",caption:"Just the two of us",qty:1,unit:"trip",tint:"#ffcbc8",detail:"Because you’re my good girl, I wanted us to experience this together and get something that we would both enjoy."},
 {name:"A night in the van",caption:"Whenever you fancy",qty:3,unit:"night",tint:"#ffe099",detail:"I know you have a van, but this allows you full use of my van (with me). p.s. I am normally a lot better at organising these things than I have been for our first nights away."},
 {name:"A game of pool",caption:"You break. I’ll try to win.",qty:3,unit:"game",tint:"#bce7d0",detail:"Molly my pool prodigy, here are 3 coupons you can use for expert tutelage on your journey to becoming my World Champion."}
];
const $=s=>document.querySelector(s);
const key='christmas-for-molly-26-v1',modal=$('dialog'),front=$('#front'),book=$('#collection'),warning=$('#warning');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let counts=vouchers.map(v=>v.qty),active=-1,turning=false;
function load(){
 try{
  const a=JSON.parse(localStorage.getItem(key));
  counts=vouchers.map((v,i)=>Number.isInteger(a?.[i])&&a[i]>=0&&a[i]<=v.qty ? a[i]:v.qty);
 }catch{warning.hidden=false}
}
const check='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 6 10-12"/></svg>';
vouchers.forEach((v,i)=>{
 const el=document.createElement('button');
 el.className='coupon';
 el.setAttribute('aria-haspopup','dialog');
 el.style.setProperty('--tint',v.tint);
 el.style.setProperty('--i',i);
 el.innerHTML=`<span class="pic">${art[i]}</span><span class="copy"><strong>${v.name}</strong><span>${v.caption}</span></span><span class="stub"></span>`;
 el.onclick=e=>{if(surprises.handleClick(i,e))return;active=i;render();modal.showModal();modal.scrollTop=0};
 $('#stack').append(el);
});
load();
const surprises=setupSurprises({book,vouchers,counts,warning,reduced});
function update(){
 const n=counts.reduce((a,b)=>a+b,0);
 const balance=n===8?'Eight dates. You pick when.':n===0?'All eight used. Time for another book?':n===1?'One last coupon to use together.':n+' of 8 left to use together.';
 surprises.update(balance);
 counts.forEach((c,i)=>{
  const el=$('#stack').children[i];
  el.classList.toggle('used',!c);
  el.querySelector('.stub').innerHTML=c?'<b>'+c+'</b><small>left</small>':check+'<small>used</small>';
 });
}
function render(action=''){
 const n=counts[active],v=vouchers[active];
 const msg=action==='use'?'Redeemed!':action==='undo'?'Restored!':'';
 modal.style.setProperty('--tint',v.tint);
 $('#detail').innerHTML=`<div class="banner"><div class="pic">${art[active]}</div>${msg?'<div class="stamped"><span>'+msg+'</span></div>':''}</div>
 <div class="content">
 <div class="eyebrow" role="status">${n} of ${v.qty} left</div>
 <h2 id="heading">${v.name}</h2>
 <p>${v.detail}</p>
 <button class="solid" id="redeem">${action||!n?'Done':'Redeem one '+v.unit}</button>
 ${n<v.qty?'<button class="undo">Undo last redemption</button>':''}
 ${warning.hidden?'':'<p>'+warning.textContent+'</p>'}
 </div>`;
 $('#redeem').onclick=()=>action||!n?modal.close():change(-1);
 if($('.undo'))$('.undo').onclick=()=>change(1);
}
function change(delta){
 const n=counts[active]+delta;
 if(n<0||n>vouchers[active].qty)return;
 counts[active]=n;
 try{localStorage.setItem(key,JSON.stringify(counts))}catch{warning.hidden=false}
 update();render(delta===1?'undo':'use');
 $('#redeem').focus({preventScroll:true});
}
$('#letter').onclick=()=>{
 active=-1;
 $('#detail').innerHTML=`<div class="note">${drawing("0 0 68 48",tinyHeart(34,23,1.35)+'<path d="m4 14 5 3M3 29l7-2m48-10 6-5m-6 16 6 2"/>')}
 <h2 id="heading">Dear Molly,</h2>
 <p>What to get for someone when they deserve the world but you’re operating on a shoestring budget this year (I am sorry that I wasn’t able to spoil you more).</p>
 <p>Looking forward to spending the next year with you, doing lots of cool things and having lots of amazing sex.</p>
 <p>Merry Christmas, beautiful.</p><div class="sign">Love, Curt x</div></div>`;
 modal.showModal();modal.scrollTop=0;
};
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{
 const r=modal.getBoundingClientRect();
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close();
};
let touchY;
modal.addEventListener('touchstart',e=>{touchY=modal.scrollTop<=0&&e.touches.length===1?e.touches[0].clientY:null},{passive:true});
modal.addEventListener('touchend',e=>{if(touchY!==null&&e.changedTouches[0].clientY-touchY>86&&modal.scrollTop===0)modal.close();touchY=null});
async function turn(opening){
 if(turning)return;
 turning=true;
 const old=opening?front:book, next=opening?book:front;
 window.scrollTo(0,0);
 old.inert=true;
 next.hidden=false;
 next.inert=false;
 book.classList.toggle('enter',opening);
 if(!reduced.matches&&old.animate){
  const top=front;
  Object.assign(top.style,{position:'absolute',inset:'0',transformOrigin:'left center',zIndex:'5',overflow:'hidden',boxShadow:'10px 0 30px #123f4030',pointerEvents:'none'});
  const flip=top.animate([{transform:'rotateY(0)',filter:'brightness(1)'},{transform:'rotateY(-80deg)',filter:'brightness(.82)',opacity:1,offset:.88},{transform:'rotateY(-90deg)',opacity:0}],{duration:510,direction:opening?'normal':'reverse',easing:'cubic-bezier(.45,0,.22,1)'});
  await flip.finished.catch(()=>{});
  top.removeAttribute('style');
 }
 old.hidden=true;
 book.classList.remove('enter');
 (opening?$('h2'):$('#open')).focus({preventScroll:true});
 turning=false;
}
$('#open').onclick=()=>turn(true);
$('#back').onclick=()=>turn(false);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&!book.hidden&&!turning)turn(false)});
window.addEventListener('storage',e=>{if(e.key===key||!e.key){load();update();if(modal.open&&active>=0)render()}});
update();
