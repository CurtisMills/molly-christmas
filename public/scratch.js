// The foil is cosmetic. It never reads or writes a redemption action.
function setupSurprises({book,vouchers,counts,warning,reduced}){
  const revealFraction=0.70;
  const assist=[];
  const storageKey='molly-gift-reveals-v1';
  const tickets=[...book.querySelectorAll('.coupon')];
  const title=book.querySelector('h2').firstChild;
  const status=book.querySelector('#announce');
  const reset=book.querySelector('#rewrap');
  const colors=['#58b7c8','#fb695c','#f89f49','#68bf95'];
  let balance='',seen=read();
  function read(){
    try{
      const a=JSON.parse(localStorage.getItem(storageKey));
      if(Array.isArray(a)&&a.length===tickets.length&&a.every(b=>typeof b==='boolean'))return a;
    }catch{warning.hidden=false}
    // On first upgrade, a coupon that has already been used is familiar.
    return vouchers.map((v,i)=>counts[i]<v.qty);
  }
  function save(){
    try{localStorage.setItem(storageKey,JSON.stringify(seen))}catch{warning.hidden=false}
  }
  function update(text=balance){
    balance=text;
    const n=seen.filter(Boolean).length;
    title.nodeValue=n<4?'Your surprises':'Your coupons';
    book.querySelector('#balance').textContent=n<4?'Rub the gold or tap a gift four times.':balance;
    book.querySelector('#discovered').textContent=n===4?'All four revealed!':n+' of 4 revealed';
    reset.hidden=n===0&&!tickets.some(t=>t.classList.contains('started'));
  }
  function present(i){
    const accents=['#ffe18c','#fff0d1','#fb6254','#ffcd50'];
    return drawing('0 0 94 94',`
    <g class="wrapped" transform="rotate(${i%2?6:-6} 47 50)">
      <path fill="${accents[i]}" d="M46 33C11 32 18 5 33 13Q42 17 46 29C55-2 78 11 69 25Q64 33 46 33Z"/>
      <path d="M32 22l10 8m10-2 7-7" stroke-width="2.4"/>
      <path fill="${colors[i]}" d="M17 41L77 39 76 78Q76 82 72 82L22 83Q18 83 18 79Z"/>
      <path fill="${accents[i]}" d="M56 43h11v39H56Z"/>
      <path fill="${colors[i]}" d="M13 34Q13 31 16 31L77 30Q81 30 81 33L81 45Q81 48 78 48L16 49Q13 49 13 46Z"/>
      <path fill="${accents[i]}" d="M53 31h12v17H53Z"/>
      <path stroke="${paper}" stroke-width="2.6" d="M20 38h11"/>
      <g class="blink" fill="${ink}" stroke="none">
        <ellipse cx="30" cy="62" rx="2.2" ry="4"/>
        ${i===1?'<path d="M43 63q2-4 5-1" fill="none" stroke="#103c40" stroke-width="2.4"/>':'<ellipse cx="45" cy="62" rx="2.2" ry="4"/>'}
      </g>
      <path d="M34 68q4 5 8 0" stroke-width="2.1"/>
    </g>
    <path stroke-width="2.4" d="M12 23l-6-4m12-2-3-8m62 8 5-7m-1 13 7-3"/>`);
  }
  function burst(ticket){
    if(reduced.matches)return;
    for(let i=0;i<15;i++){
      const dot=document.createElement('span');
      dot.className='fleck';
      const a=i*2.4;
      dot.style.cssText='left:'+(22+Math.random()*58)+'%;top:'+(30+Math.random()*40)+'%;background:'+['#f85b4b','#ffb224','#fff9de','#1d8f81'][i%4];
      ticket.append(dot);
      const out='translate('+Math.round(Math.cos(a)*60)+'px,'+Math.round(Math.sin(a)*50-24)+'px) rotate(190deg)';
      if(dot.animate) dot.animate([{opacity:1,transform:'scale(.5)'},{opacity:1,offset:.38},{opacity:0,transform:out}],{duration:440+Math.random()*240,easing:'ease-out',fill:'forwards'}).finished.then(()=>dot.remove(),()=>dot.remove());
      else dot.remove();
    }
  }
  function reveal(i,celebrate=true){
    if(seen[i])return;
    seen[i]=true;
    if(celebrate)save();
    const ticket=tickets[i],wrapper=ticket.querySelector('.surprise');
    ticket.classList.remove('covered','started');
    ticket.removeAttribute('aria-label');
    ticket.setAttribute('aria-haspopup','dialog');
    if(wrapper){
      wrapper.classList.add('unwrapped');
      if(reduced.matches||!celebrate)wrapper.remove();
      else setTimeout(()=>wrapper.remove(),420);
    }
    if(celebrate){
      burst(ticket);
      status.textContent=vouchers[i].name+' revealed. '+seen.filter(Boolean).length+' of 4.';
    }
    update();
  }
  function cover(i){
    const ticket=tickets[i];
    ticket.querySelector('.surprise')?.remove();
    ticket.classList.remove('started');
    ticket.classList.add('covered');
    ticket.removeAttribute('aria-haspopup');
    ticket.setAttribute('aria-label','Reveal surprise '+(i+1)+' of 4');
    const wrap=document.createElement('span');
    wrap.className='surprise';
    wrap.setAttribute('aria-hidden','true');
    wrap.innerHTML='<span class="gift">'+present(i)+'</span><canvas class="foil" width="600" height="230"></canvas>';
    ticket.append(wrap);
    const canvas=wrap.querySelector('canvas');
    const ctx=canvas.getContext('2d');
    if(!ctx){
      assist[i]=()=>reveal(i);
      canvas.replaceWith(Object.assign(document.createElement('span'),{className:'foil fallback',textContent:'Tap to reveal'}));
      return;
    }
    const paint=()=>{
      if(!ticket.classList.contains('started')&&wrap.isConnected)drawFoil(ctx,i);
    };
    paint();
    document.fonts?.load('700 80px Hand').then(paint).catch(()=>{});
    let pointer=null,last=null,rect,rx,ry,erased=0;
    const w=60,h=23,marks=new Uint8Array(w*h);
    const required=Math.ceil(w*h*revealFraction);
    // Each keyboard activation or gift tap clears one fifth of the foil.
    // Use the same coverage map for taps and strokes so overlap never counts twice.
    assist[i]=()=>{
      if(seen[i]||pointer!==null)return;
      ticket.classList.add('started');
      let cleared=0;
      for(let c=0;c<w&&cleared<12;c++){
        let fresh=false;
        for(let k=c;k<marks.length;k+=w){
          if(!marks[k]){marks[k]=1;erased++;fresh=true}
        }
        if(fresh){ctx.clearRect(c*10,0,10,230);cleared++}
      }
      if(erased>=required)reveal(i);
      else{
        update();
        status.textContent=Math.floor(100*erased/(w*h))+'% cleared. Keep tapping to reveal.';
      }
    };
    function rub(x,y){
      ctx.beginPath();
      ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);
      ctx.fill();
      // Sample a small grid instead of repeatedly reading the canvas pixels.
      for(let r=Math.max(0,Math.floor((y-ry)/10));r<h&&r*10<y+ry;r++){
        for(let c=Math.max(0,Math.floor((x-rx)/10));c<w&&c*10<x+rx;c++){
          const k=r*w+c;
          if(!marks[k]&&((c*10+5-x)/rx)**2+((r*10+5-y)/ry)**2<=1){marks[k]=1;erased++}
        }
      }
    }
    function move(e){
      if(e.pointerId!==pointer||seen[i])return;
      const x=(e.clientX-rect.left)*600/rect.width,y=(e.clientY-rect.top)*230/rect.height;
      const a=last||[x,y];
      const steps=Math.max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/9));
      for(let j=1;j<=steps;j++)rub(a[0]+(x-a[0])*j/steps,a[1]+(y-a[1])*j/steps);
      last=[x,y];
      if(erased>=required)reveal(i);
    }
    canvas.addEventListener('pointerdown',e=>{
      if(seen[i]||pointer!==null||e.button!==0||!e.isPrimary)return;
      e.stopPropagation();
      ticket.classList.add('started');
      update();
      rect=canvas.getBoundingClientRect();
      pointer=e.pointerId;
      canvas.setPointerCapture(pointer);
      const radius=Math.min(19,rect.height*.175);
      rx=radius*600/rect.width;
      ry=radius*230/rect.height;
      ctx.globalCompositeOperation='destination-out';
      last=null;
      move(e);
    });
    canvas.addEventListener('pointermove',move);
    function end(e){
      if(pointer!==e.pointerId)return;
      if(e.type==='pointerup')move(e);
      pointer=null;
      last=null;
    }
    for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,end);
  }
  function handleClick(i,e){
    // A pointer released over newly exposed content must not open that coupon.
    if((e.detail!==0&&e.target.closest('canvas.foil'))||e.target.closest('.unwrapped'))return true;
    if(seen[i])return false;
    assist[i]();
    return true;
  }
  reset.onclick=()=>{
    seen=seen.map(()=>false);
    save();
    tickets.forEach((_,i)=>cover(i));
    update();
    status.textContent='Gifts wrapped again. Your balances are unchanged.';
    book.querySelector('h2').focus({preventScroll:true});
  };
  window.addEventListener('storage',e=>{
    if(e.key!==storageKey&&e.key!==null)return;
    const other=read();
    other.forEach((value,i)=>{
      if(value===seen[i])return;
      if(value)reveal(i,false);
      else{seen[i]=false;cover(i)}
    });
    update();
  });
  tickets.forEach((_,i)=>{if(!seen[i])cover(i)});
  return {handleClick,update};
}

function drawFoil(ctx,index){
  const w=600,h=230;
  let seed=439+index;
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  ctx.save();
  const metal=ctx.createLinearGradient(0,0,w,210);
  ['#d6a042','#f1c565','#ffe9a4','#e6b14a','#f8d780','#ffedaf','#d79e36'].forEach((color,i)=>metal.addColorStop(i/6,color));
  ctx.fillStyle=metal;ctx.fillRect(0,0,w,h);
  const img=ctx.getImageData(0,0,w,h);
  for(let a=0;a<img.data.length;a+=4){
    const grain=(rand()-.5)*57;
    for(let c=a;c<a+3;c++)img.data[c]+=grain;
  }
  ctx.putImageData(img,0,0);
  ctx.strokeStyle='#ac741b94';
  ctx.lineWidth=2;
  ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(10,10,w-20,h-20,26);
  else ctx.rect(10,10,w-20,h-20);
  ctx.stroke();
  for(let i=0;i<155;i++){
    ctx.fillStyle=rand()<.5?'#fff7d5aa':'#9f681945';
    ctx.beginPath();ctx.arc(rand()*w,rand()*h,rand()*3,0,Math.PI*2);ctx.fill();
  }
  for(const [x,y,s] of [[65,117,21],[104,63,12],[477,172,10],[530,107,24],[82,174,8],[489,52,8]]){
    ctx.beginPath();ctx.moveTo(x,y-s);
    ctx.quadraticCurveTo(x,y,x+s*.8,y);
    ctx.quadraticCurveTo(x,y,x,y+s);
    ctx.quadraticCurveTo(x,y,x-s*.8,y);
    ctx.quadraticCurveTo(x,y,x,y-s);
    ctx.fillStyle=s>15?'#fff8da':'#925f18';ctx.fill();
  }
  ctx.translate(300,116);
  ctx.rotate(-.043);
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='700 84px Hand, cursive';
  ctx.fillStyle='#533b17';
  ctx.fillText('Scratch me',0,-2,353);
  ctx.restore();
}
