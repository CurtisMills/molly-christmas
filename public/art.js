const ink='#103c40', red='#fb604b', yellow='#ffca43', mint='#72c8ab',blue='#8bcee1', paper='#fff4df';
const drawing=(view,paths)=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+view+'" fill="none" stroke="'+ink+'" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>';
const star=(x,y,s,c=yellow)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="spark" stroke-width="2" fill="${c}" d="M0-13Q2-2 11 0Q2 2 0 13Q-2 2-11 0Q-2-1 0-13Z"/></g>`;
const tinyHeart=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="heart" stroke-width="2.7" fill="${red}" d="M0 12C-3 7-22-7-11-12Q-6-15 0-7Q8-18 13-11Q18-5 0 12Z"/></g>`;
const face=(x,y,flip=1)=>`<g transform="translate(${x} ${y}) scale(${flip} 1)">
 <g class="blink" stroke="none" fill="${ink}"><ellipse cx="-10" cy="-4" rx="3.1" ry="6.3"/><ellipse cx="9" cy="-5" rx="3.1" ry="6.2"/></g>
 <path d="M-6 5Q1 14 8 4" stroke-width="2.7"/>
 <g fill="#ff8970" stroke="none"><ellipse cx="-19" cy="4" rx="5.5" ry="3.3"/><ellipse cx="19" cy="2" rx="5.4" ry="3.2"/></g></g>`;
const shoe=(x,y,deg)=>`<g stroke-width="3.1" transform="translate(${x} ${y}) rotate(${deg})">
 <path d="M-6 0Q-17 3-18 14L12 14Q17 6 9-2Q-2 0-6 0Z" fill="${paper}"/><path d="M-17 10Q-3 11 12 9M-10 4l4 2m1-4 3 3" stroke-width="1.8"/></g>`;
document.querySelector('#friends').innerHTML=drawing('0 0 354 231',`
<g stroke-width="2.2">
 <path d="M21 102l-10-1m14-10L10 83m18-2-4-6m288 34 13-8m-9 16 19-4m-18 13 8 3"/>
 <path d="M20 158q10-3 13 0m284 7 7 2M71 39l-8-8m15 3-1-9m219 24 6-8m-1 16 13-4"/>
</g>
${star(41,58,.9)}${star(191,65,.69)}${star(321,79,.86)}${star(34,185,.56)}${star(300,197,.62)}
${tinyHeart(183,30,.9)}
<g fill="#e6d6b9" stroke="none"><ellipse cx="109" cy="211" rx="55" ry="5"/><ellipse cx="248" cy="211" rx="56" ry="5"/></g>
<g stroke-width="6">
 <g class="leg"><path d="M95 155Q98 189 78 193"/>${shoe(76,190,-24)}</g>
 <g class="leg two"><path d="M117 155Q111 181 135 195"/>${shoe(137,195,3)}</g>
 <g class="leg two"><path d="M229 155Q232 182 220 196"/>${shoe(220,194,1)}</g>
 <g class="leg"><path d="M259 161Q261 194 281 190"/>${shoe(284,187,24)}</g>
</g>
<g class="swing">
 <path stroke-width="5" d="M141 133q5 22 36 17 25-1 37-23"/>
 <path fill="${paper}" d="M166 146q-5 4-1 9 6 10 17 4 14 0 10-13-2-5-8-3-6-8-11 1-4-2-7 2Z"/>
 <path stroke-width="2" d="M179 143q-8 8-2 9l5-2m-11 5 4 4"/>
</g>
<g class="bounce">
 <path stroke-width="5" d="M76 119Q45 109 47 91"/>
 <g class="wavehand">
 <path fill="${paper}" d="M38 98Q24 88 29 83q4-4 9 3-8-14-2-16 5-2 9 11 0-15 6-14 5 0 2 16 7-6 10-1 2 6-10 15Z"/>
 <path d="M37 96q7-5 17-2l1 6q-12-1-16 3Z" fill="${paper}"/>
 </g>
 <g transform="rotate(-6 104 105)">
 <path fill="#57b799" d="M107 31Q92 63 73 78Q66 86 85 86Q76 102 57 115Q51 121 71 122Q65 134 46 150Q41 157 51 160Q117 179 166 157Q172 153 167 149Q151 133 146 122Q162 122 158 116Q141 100 132 87Q151 86 144 80Q121 58 111 32Z"/>
 <path d="M63 136q6 10 20 12m47-1q14-7 18-17M88 76l6-7m36 68 5-3" stroke-width="2.2"/>
 <path fill="${yellow}" d="M109 7 116 22 133 23 120 35 123 51 108 43 92 50 96 34 84 21 101 21Z"/>
 <circle cx="85" cy="91" r="6" fill="${red}"/><circle cx="127" cy="75" r="5.5" fill="${paper}"/><circle cx="101" cy="145" r="6.5" fill="${yellow}"/><circle cx="147" cy="146" r="6" fill="${red}"/>
 ${face(113,108)}
 </g>
</g>
<g class="bounce other">
 <path stroke-width="5" d="M284 130q30 0 17 26"/>
 <path fill="${paper}" d="M295 150q-15 2-11 8 1 3 6 1-8 14 0 13 4 7 10-1 12 0 8-15Z"/>
 <path stroke-width="2" d="m290 172 3-6m7 5 2-5"/>
 <g transform="rotate(7 245 115)">
 <path d="M268 76C204 83 216 31 248 50Q261 56 268 76C277 20 325 63 285 73Z" fill="${red}"/>
 <path d="M239 62q10 2 20 13m16-5 11-9" stroke-width="2.4"/>
 <path d="M260 77q6-19 17-3l-1 9-16 2Z" fill="${red}"/>
 <path fill="${red}" d="M201 93 291 93 289 162Q289 169 283 169L205 168Q200 168 201 162Z"/>
 <path fill="${yellow}" d="M260 96h19l-1 73-19-1Z"/>
 <path fill="${red}" d="M195 81Q194 77 201 77L291 75Q297 75 297 81L296 99Q296 103 290 103L197 104Q194 104 194 100Z"/>
 <path fill="${yellow}" d="M260 77h19l-1 26-19 1Z"/>
 <path stroke="${paper}" stroke-width="2.5" d="m202 85 12-1m-5 63 .2 11 9 .3"/>
 ${face(230,132,-1)}
 </g>
</g>`);
const art=[
 drawing('0 0 108 92',`
 <g class="sun"><circle cx="69" cy="32" r="16" fill="${yellow}"/>
 <path d="M68 9V3M84 15l5-6m2 20 8-1m-9 14 6 4M52 15l-5-5"/></g>
 <path d="M5 67C29 62 20 16 56 23Q73 26 74 48Q67 39 58 44C43 54 72 80 101 66L99 77Q83 88 69 77Q52 86 39 77Q21 86 6 78Z" fill="#60c0c1"/>
 <path d="M22 50C24 23 51 11 66 26Q75 29 76 45Q75 54 68 49Q59 40 55 53Q50 57 46 48Q42 43 36 49Q32 57 28 52Z" fill="${paper}"/>
 <path d="M16 72q13-4 19-13m27 11q-12-3-15-10" stroke-width="2.5"/>
 <path d="M13 35l-4-7m12 0-2-9m68 43 7-7m-15 2 1-5"/>`),
 drawing('0 0 108 92',`
 ${tinyHeart(81,18,.7)}${star(14,53,.55)}
 <g transform="rotate(-10 48 50)">
 <path d="M41 39Q42-3 62 16Q68 21 66 37" stroke-width="4"/>
 <path d="m27 29 45-1 10 50-61 1Z" fill="#ff7a72"/>
 <path d="m73 28 8 6 11 44H81Z" fill="${red}"/>
 <path d="M38 37Q37-8 57 14Q63 20 62 37" stroke-width="4"/>
 <path d="M51 68Q28 51 41 47Q46 45 51 51Q58 41 64 49Q70 57 51 68Z" fill="${paper}"/></g>`),
 drawing('0 0 108 92',`
 <path d="M11 71h83" stroke-width="2"/>
 ${star(12,33,.46)}${star(91,17,.54)}
 <g class="van">
 <path d="M22 27q1-4 7-4h42q4 0 7 5l8 16 10 5q4 3 4 15H15l2-33Z" fill="${paper}"/>
 <path d="M16 49h78q7 1 6 16H15Z" fill="#76c5ad"/>
 <path fill="${blue}" d="M24 32h28v11H24Zm37 0h12l7 11H61Z"/>
 <path d="M58 32v26m-22-26v10m27 12h5"/>
 <path d="M97 54h-6v7h8" fill="${yellow}"/>
 <path d="M21 22C-3 9 68 2 83 15Q88 22 21 22Z" fill="${red}"/>
 <path d="M33 13v11m26-13v12"/>
 </g>
 <g fill="${ink}"><circle cx="33" cy="66" r="10"/><circle cx="80" cy="66" r="10"/></g>
 <g fill="${paper}" stroke="none"><circle cx="33" cy="66" r="4"/><circle cx="80" cy="66" r="4"/></g>
 <path d="M3 52h7M7 43h3"/>`),
 drawing('0 0 108 92',`
 <path d="m7 70 85-64 5 6-86 62Z" fill="#f3b965"/>
 <path d="M22 60l5 5M16 27l9 9M35 20l-2-9M12 43l9 1"/>
 <g class="ball"><circle cx="47" cy="53" r="29" fill="${ink}"/>
 <circle cx="45" cy="50" r="16" fill="${paper}"/>
 <g transform="rotate(-23 45 50)"><ellipse cx="45" cy="45" rx="4.2" ry="4"/><ellipse cx="45" cy="54" rx="5.5" ry="5"/></g>
 <path stroke="${paper}" d="M26 44q2-6 8-9" stroke-width="2.5"/></g>
 <circle cx="83" cy="65" r="17" fill="${paper}"/><path d="M70 54Q71 77 94 78Q101 72 100 64Q86 64 84 48Q77 47 70 54Z" fill="${red}"/>
 ${star(87,34,.55)}`)
];
