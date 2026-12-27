// Curt can edit the amount here. No money moves in this app.
const ART_GIFT_GBP = 250;
const artAmount = new Intl.NumberFormat('en-GB', {
  style:'currency', currency:'GBP', maximumFractionDigits:0
}).format(ART_GIFT_GBP);

function fundingCard(){
  const teal='#103c40', cream='#fff4df', coral='#d34436', honey='#ffca4e';
  const star=(x,y,k,c,outline='none')=>`<g transform="translate(${x} ${y}) scale(${k})"><path fill="${c}" stroke="${outline}" stroke-width="3" d="M0-18Q2-2 15 0Q2 2 0 18Q-3 2-15 0Q-2-2 0-18Z"/></g>`;
  const wave=Array.from({length:20},(_,i)=>'q8.75 12 17.5 0t17.5 0').join('');
  const text=(x,y,size,copy,font='DM Sans',weight=400,color=teal,space=0)=>
    `<text x="${x}" y="${y}" font-size="${size}" font-family="${font}" font-weight="${weight}" letter-spacing="${space}" fill="${color}" text-anchor="middle">${copy}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 700 1050" width="700" height="1050" role="img" aria-labelledby="card-title card-description" stroke-linecap="round" stroke-linejoin="round">
  <title id="card-title">Molly Wild Industries™ • Your first round of funding</title>
  <desc id="card-description">Funky Dragon Labs and Molly Wild. Funding secured. A ${artAmount} Christmas gift for your art. Prints, market stalls, materials, or that idea you haven’t told me about yet. It’s yours to spend however you like. I think you’re ridiculously talented, and I want more people to see it. Love, your very first investor x</desc>
  <rect width="700" height="1050" fill="${teal}"/>
  <path fill="${cream}" d="M0 195${wave}V1050H0Z"/>
  <g fill="none" stroke="#44716a" stroke-width="2">
    <path d="M20 160V54Q53 54 53 20H647Q647 54 680 54V160"/>
  </g>
  <image xlink:href="funky-dragon-labs.svg" x="96" y="67" width="232" height="81"/>
  <path d="M381 95l25 26m-26 0q12-15 26-26" stroke="${cream}" stroke-width="5.4"/>
  <image xlink:href="molly-wild.svg" x="451" y="51" width="156" height="110"/>
  ${star(54,95,1,honey)}${star(69,136,.45,cream)}${star(644,102,1,honey)}${star(625,64,.45,cream)}
  <g fill="none" stroke="#5e978c" stroke-width="2">
   <path d="M20 222V994Q54 995 54 1030H646Q647 995 680 994V222"/>
   <path d="M29 222V986Q60 986 62 1021H638Q642 986 671 986V222" stroke-width="1.1"/>
  </g>
  ${text(351,278,48,'Molly Wild Industries™','Poppins',700,teal,-2.2)}
  ${text(350,330,44,'Your first round of funding','Caveat',700,coral,-.6)}
  <g fill="none" stroke="${teal}" stroke-width="4.5">
   <path d="M100 417l-21-16m23 42-34-2m37 28-23 14"/>
  </g>
  ${star(114,371,.68,honey,teal)}${star(99,524,.79,'#e78570')}${star(362,546,.5,teal)}
  ${text(294,499,150,artAmount,'Poppins',700,teal,-8)}
  <path d="M141 532Q266 512 417 523Q312 524 217 540" fill="none" stroke="#f58065" stroke-width="5"/>
  <path class="growth" pathLength="1" d="M487 456l25-26 16 10 21-29 14 7 30-45" fill="none" stroke="#388973" stroke-width="6"/>
  <path fill="${honey}" stroke="${teal}" stroke-width="4" d="M604 343l9 19 21 2-16 14 4 20-19-10-19 9 5-20-14-16 21-1Z"/>
  <g transform="translate(542 514) rotate(-11)">
   <g class="funded">
    <rect x="-91" y="-43" width="182" height="87" rx="10" fill="${cream}" stroke="${coral}" stroke-width="5"/>
    <rect x="-83" y="-35" width="166" height="71" rx="5" fill="none" stroke="${coral}" stroke-width="1.8"/>
    ${text(0,-5,27,'FUNDING','Poppins',700,coral,2.5)}
    ${text(0,25,27,'SECURED','Poppins',700,coral,2.2)}
   </g>
  </g>
  ${text(350,622,31,'Funky Dragon Labs is delighted to')}
  ${text(350,661,31,'announce an investment of '+artAmount)}
  ${text(350,700,31,'in Molly Wild Industries.')}
  ${text(350,759,30,'Prints, market stalls, materials, or that')}
  ${text(350,797,30,'idea you haven’t told me about yet.')}
  ${text(350,835,30,'It’s yours to spend however you like.')}
  ${text(350,893,30,'I think you’re ridiculously talented,','DM Sans',700)}
  ${text(350,931,30,'and I want more people to see it.','DM Sans',700)}
  <g transform="rotate(-2 350 979)">
   ${text(330,991,40,'Love, your very first investor x','Caveat',700,coral,-.6)}
   <path d="M598 993C575 976 577 956 596 970C612 948 622 968 598 993Z" stroke="${coral}" stroke-width="4" fill="none"/>
  </g>
  </svg>`;
}
if(typeof module!=='undefined')module.exports={fundingCard,artAmount};
