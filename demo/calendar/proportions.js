// Product-only refinements: smaller pebble base, a continuous planting collar,
// and more legible changes in the translucent leaf pigments.
const baseBody=$('baseGroup').querySelector('path');
$('baseGroup').setAttribute('transform','translate(350 518) scale(.74 .84) translate(-350 -518)');
baseBody.setAttribute('d','M238 500 C204 500 187 514 185 538 C182 568 198 583 225 588 C295 601 405 601 475 588 C502 583 518 568 515 538 C513 514 496 500 462 500 Z');
const topSurface=$('baseGroup').querySelector('ellipse');topSurface.setAttribute('rx',151);topSurface.setAttribute('ry',24);topSurface.setAttribute('cy',518);topSurface.setAttribute('fill','#e6e2d4');topSurface.setAttribute('stroke-opacity','.5');
const collar=el('radialGradient',{id:'plantingCollar'},defs);el('stop',{offset:0,'stop-color':'#adad86','stop-opacity':.6},collar);el('stop',{offset:.65,'stop-color':'#d8d8b9','stop-opacity':.4},collar);el('stop',{offset:1,'stop-color':'#ebe5d4','stop-opacity':0},collar);
el('ellipse',{cx:350,cy:512,rx:26,ry:9,fill:'url(#plantingCollar)'},$('baseGroup'));
const stemStops=$('plant').querySelector('#stem').querySelectorAll('stop');['#9fa884','#e4debc','#b5b391'].forEach((c,i)=>stemStops[i].setAttribute('stop-color',c));
$('plant').querySelector('ellipse[filter="url(#shadow)"]').setAttribute('rx',133);
$('plant').querySelector('ellipse[filter="url(#shadow)"]').setAttribute('cy',589);
const oldRefresh=refreshGradients;
refreshGradients=function(){oldRefresh();const luminous=['#72b899','#efa76d','#83ace2','#c28cc9','#e2dcc8'];[...$('leaves').children].forEach((g,i)=>{const v=portions(viewing??week,i),sum=v.reduce((a,b)=>a+b,0),gradient=$('livingLeaf'+i);const mix=(bias)=>{const weights=v.map((n,j)=>Math.pow(n/sum,1.55)*(j===bias?1.8:1));const total=weights.reduce((a,b)=>a+b,0);return '#'+[0,1,2].map(k=>Math.round(weights.reduce((a,n,j)=>a+parseInt(luminous[j].slice(1+k*2,3+k*2),16)*n,0)/total).toString(16).padStart(2,'0')).join('')};const dominant=v.slice(0,4).indexOf(Math.max(...v.slice(0,4)));gradient.innerHTML='';el('stop',{offset:0,'stop-color':luminous[dominant],'stop-opacity':.88},gradient);el('stop',{offset:Math.round(20+v[dominant]/24*50)+'%','stop-color':mix(dominant),'stop-opacity':.95},gradient);el('stop',{offset:'78%','stop-color':mix((dominant+2)%4),'stop-opacity':.8},gradient);el('stop',{offset:'100%','stop-color':'#fff0ce','stop-opacity':.65},gradient);g.querySelector('.leaf-surface').style.opacity=i===day?.95:.85;g.querySelector('.leaf-aura').style.opacity=i===day?.65:.4;});};
const proportionRender=render;
render=function(){proportionRender();const t=$('baseLabel');t.textContent=`W${String(viewing??week).padStart(2,'0')}  ·  ${['MON','TUE','WED','THU','FRI','SAT','SUN'][day]}`;t.setAttribute('y',562);t.setAttribute('font-size',12);t.setAttribute('letter-spacing',2);t.setAttribute('fill','#6e7560');t.setAttribute('opacity','.8');};
render();

// Warm ceramic light and a planting aperture with explicit front/back layers.
const warmBody=$('plant').querySelector('#base').querySelectorAll('stop');
['#f6ead8','#e8d2b5','#cfb699'].forEach((c,i)=>warmBody[i].setAttribute('stop-color',c));
const warmPool=el('radialGradient',{id:'warmBaseLight'},defs);
el('stop',{offset:0,'stop-color':'#ffe1a1','stop-opacity':.75},warmPool);
el('stop',{offset:.5,'stop-color':'#ffdca2','stop-opacity':.35},warmPool);
el('stop',{offset:1,'stop-color':'#ffe9c5','stop-opacity':0},warmPool);
topSurface.setAttribute('fill','#f0e1c9');
const warmWash=el('ellipse',{cx:350,cy:523,rx:145,ry:30,fill:'url(#warmBaseLight)','pointer-events':'none'});
$('baseGroup').insertBefore(warmWash,$('rings'));
const warmFoot=el('ellipse',{cx:350,cy:589,rx:130,ry:13,fill:'url(#warmBaseLight)',filter:'url(#glow)','pointer-events':'none'});
$('plant').insertBefore(warmFoot,$('baseGroup'));
const oldCollar=$('baseGroup').querySelector('ellipse[fill="url(#plantingCollar)"]');if(oldCollar)oldCollar.remove();
const aperture=el('radialGradient',{id:'rootAperture'},defs);
el('stop',{offset:0,'stop-color':'#8e8b65'},aperture);
el('stop',{offset:.72,'stop-color':'#ada17b'},aperture);
el('stop',{offset:1,'stop-color':'#d6ba8e'},aperture);
el('ellipse',{cx:350,cy:518,rx:31,ry:8,fill:'url(#rootAperture)'},$('baseGroup'));
const roots=el('g',{id:'rootDepth','pointer-events':'none'},$('plant'));
for(let i=0;i<7;i++){const x=350+(i-3)*3;el('path',{d:`M${x} 506 Q${x} 514 ${350+(i-3)*1.2} 520`,fill:'none',stroke:'url(#stem)','stroke-width':2.8,'stroke-linecap':'round'},roots);}
// Paint the plant over the rear surface; the foreground lip then hides the roots.
$('plant').append($('tree'));
const frontLip=el('g',{id:'plantingFrontLip','pointer-events':'none'},$('plant'));
el('path',{d:'M327 518 Q350 529 373 518 L373 521 Q350 533 327 521 Z',fill:'#eddbbc'},frontLip);
el('path',{d:'M327 518 Q350 529 373 518',fill:'none',stroke:'#ffebbf','stroke-width':1.4,'stroke-linecap':'round'},frontLip);
