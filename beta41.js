/* Bêta 41 — category material and continuous background. */
(()=>{'use strict';
function makeFacets41(){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 240 336');svg.setAttribute('preserveAspectRatio','xMidYMid slice');svg.setAttribute('aria-hidden','true');svg.classList.add('hd-crystal');for(let j=0;j<180;j++){let x=j%10*27-18,y=Math.floor(j/10)*27-15;for(let k=0;k<2;k++){let q=document.createElementNS(svg.namespaceURI,'path');q.setAttribute('d',k?`M${x} ${y} l8 35 -18 -20 Z`:`M${x} ${y} l30 7 -22 28 Z`);q.setAttribute('fill',`hsl(${(j*47+k*100+85)%360},${k?60:80}%,${k?78:70+(j%4)*8}%)`);q.style.setProperty('--delay',`${-(j%13)*.37}s`);svg.append(q)}}return svg}
function decorate(){const h=document.querySelector('body[data-view=list][data-category34=major] .category-banner');if(h&&!h.querySelector('.hd-crystal'))h.prepend(makeFacets41());}
const prev=render;render=function(){prev();decorate()};decorate();
})();
