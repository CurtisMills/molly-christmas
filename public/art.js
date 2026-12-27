const ink='#103c40', red='#fb604b', yellow='#ffca43', mint='#72c8ab',blue='#8bcee1', paper='#fff4df';
const drawing=(view,paths)=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+view+'" fill="none" stroke="'+ink+'" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>';
const star=(x,y,s,c=yellow)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="spark" stroke-width="2" fill="${c}" d="M0-13Q2-2 11 0Q2 2 0 13Q-2 2-11 0Q-2-1 0-13Z"/></g>`;
const tinyHeart=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="heart" stroke-width="2.7" fill="${red}" d="M0 12C-3 7-22-7-11-12Q-6-15 0-7Q8-18 13-11Q18-5 0 12Z"/></g>`;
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
