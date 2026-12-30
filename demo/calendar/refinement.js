// Shared allocation model drives leaves, weekly portrait and archived rings.
const baseData=data, baseRender=render, baseArchive=$('archive').onclick;
let allocations={};
try{const saved=JSON.parse(localStorage.getItem('growing-calendar-v2'));if(saved&&saved.allocations&&Array.isArray(saved.records)&&Number.isInteger(saved.week)&&saved.week>0){allocations=saved.allocations;records=saved.records;week=saved.week;}}catch{}
const palette=[...colors,'#dcded0'],allLabels=[...labels,'未分配'];
data=function(w,d){let key=`${w}-${d}`;if(!allocations[key])allocations[key]=baseData(w,d).map(n=>Math.round(n*4)/4);return allocations[key].slice();};
function portions(w,d){let v=data(w,d);return [...v,Math.max(0,24-v.reduce((a,b)=>a+b,0))];}
function totals(w){return Array.from({length:7},(_,d)=>portions(w,d)).reduce((a,v)=>a.map((n,i)=>n+v[i]),[0,0,0,0,0]);}
function save(){try{localStorage.setItem('growing-calendar-v2',JSON.stringify({allocations,records,week}));}catch{}}
const windowPanel=document.createElement('section');windowPanel.className='spectrum-window';windowPanel.innerHTML=`<div class="spectrum-heading"><div><p class="eyebrow">WEEKLY LIGHT PORTRAIT</p><h3>本周光谱</h3></div><span id="portraitWeek"></span></div><div class="portrait-tabs"><button id="showBlocks" aria-pressed="true">七日色块</button><button id="showRing" aria-pressed="false">年轮预览</button></div><svg id="portrait" viewBox="0 0 340 260" role="img" aria-label="本周时间分配色块图"></svg><div id="weekTotals"></div><p class="portrait-note" id="portraitNote"></p>`;
document.querySelector('.experience-grid').append(windowPanel);
let portraitMode='blocks';$('showBlocks').onclick=()=>{portraitMode='blocks';drawPortrait()};$('showRing').onclick=()=>{portraitMode='ring';drawPortrait()};
const defs=$('plant').querySelector('defs');
const leafProfiles=[[-88,-174,-1,1.05,12],[66,-240,1,.96,-28],[-30,-290,-1,.95,-28],[14,-326,1,.84,-65],[108,-115,1,.85,9],[-76,-94,-1,.8,-8],[15,-181,1,1.02,-43]];
$('trunk').style.display='none';
$('leaves').innerHTML='';
for(let i=0;i<7;i++){
 const [bx,by,side,size,angle]=leafProfiles[i],x=350+(i-3)*3,y=508;
 const grad=el('linearGradient',{id:`livingLeaf${i}`,x1:'0%',y1:'100%',x2:'100%',y2:'0%'},defs);
 const g=el('g',{class:'leaf-node',transform:`translate(${x} ${y})`,tabindex:0,role:'button','aria-label':`${names[i]}，查看当天记录`},$('leaves'));
 const shape=el('g',{class:'leaf-shape'},g);
 const curved=el('g',{class:'flex-leaf',style:`--sway:${i%2?-1:1};animation-delay:-${i*1.3}s;animation-duration:${6.5+i*.7}s`},shape);
 el('path',{d:`M0 0 C${bx*.25} ${by*.45} ${bx*.2} ${by+30} ${bx} ${by}`,fill:'none',stroke:'url(#stem)','stroke-width':2.8},curved);
 const blade=el('g',{transform:`translate(${bx} ${by}) scale(${side*size} ${size}) rotate(${angle})`},curved);
 el('path',{class:'leaf-aura',d:'M0 0 C18 -52 78 -72 155 -49 C117 -55 99 13 0 0Z',fill:`url(#livingLeaf${i})`,filter:'url(#glow)',opacity:.52},blade);
 el('path',{class:'leaf-surface',d:'M0 0 C18 -52 78 -72 155 -49 C117 -55 99 13 0 0Z',fill:`url(#livingLeaf${i})`,stroke:'#fff6d9','stroke-width':1,opacity:.82},blade);
 el('path',{d:'M0 0 C50 -36 102 -65 155 -49 C113 -47 83 -5 38 -3 C83 -17 105 -48 155 -49',fill:'#fffaf0',opacity:.16},blade);
 el('path',{d:'M0 0 C45 -29 105 -59 155 -49 M18 -12 Q20 -26 33 -43 M37 -24 Q42 -43 57 -55 M58 -36 Q67 -54 81 -58 M83 -46 Q95 -57 108 -56 M24 -16 Q44 -13 54 -7 M48 -30 Q69 -26 79 -18 M76 -43 Q92 -40 105 -35 M101 -52 Q117 -48 125 -46',fill:'none',stroke:'#fff9e5','stroke-width':.85,opacity:.8},blade);
 let t=el('text',{x:bx+side*25,y:by+20,'text-anchor':'middle',fill:'#949c84','font-size':9},g);t.textContent=`0${i+1}`;
 g.onclick=()=>select(i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}};
}
function refreshGradients(){let w=viewing??week;[...$('leaves').children].forEach((g,i)=>{let gradient=$('livingLeaf'+i),v=portions(w,i);gradient.innerHTML='';let rgb=v.reduce((sum,n,j)=>{let hex=palette[j].slice(1);return sum.map((a,k)=>a+parseInt(hex.slice(k*2,k*2+2),16)*n/24)},[0,0,0]);const tint=(color,amount)=>{let hex=color.slice(1);return '#'+rgb.map((n,k)=>Math.round(n*(1-amount)+parseInt(hex.slice(k*2,k*2+2),16)*amount).toString(16).padStart(2,'0')).join('')};el('stop',{offset:'0%','stop-color':tint(colors[(i+1)%4],.38),'stop-opacity':.65},gradient);el('stop',{offset:'45%','stop-color':tint(colors[i%4],.28),'stop-opacity':.8},gradient);el('stop',{offset:'100%','stop-color':'#fff4db','stop-opacity':.4},gradient);g.querySelector('.flex-leaf > path').setAttribute('fill','none');g.querySelector('.leaf-surface').setAttribute('fill','url(#livingLeaf'+i+')');g.querySelector('.leaf-aura').setAttribute('fill','url(#livingLeaf'+i+')');g.style.opacity=i>day?.4:1;g.querySelector('.leaf-shape').style.transform='rotate('+((i%2?1:-1)*(i>day?3:1-data(w,i)[0]*.2))+'deg) scale('+(i>day?.95:1)+')';});}
function renderControls(){let w=viewing??week,v=data(w,day);$('metrics').innerHTML='';v.forEach((n,i)=>{let row=document.createElement('div');row.className='allocation-row';row.style.setProperty('--c',colors[i]);row.innerHTML=`<div><label for="hours${i}"><i></i>${labels[i]}</label><span><output id="value${i}">${n.toFixed(2).replace(/0$/,'')} h</output></span></div><input id="hours${i}" type="range" min="0" max="24" step="0.25" value="${n}" aria-label="${labels[i]}时长，小时" ${viewing||busy?'disabled':''}>`;let input=row.querySelector('input');input.oninput=()=>{stop();const values=data(week,day),available=Math.round((24-values.reduce((sum,h,j)=>sum+(j===i?0:h),0))*4)/4;values[i]=Math.min(Number(input.value),available);allocations[`${week}-${day}`]=values;input.value=values[i];$('value'+i).textContent=`${values[i].toFixed(2).replace(/0$/,'')} h`;refreshGradients();drawPortrait();updateBalance();save();};$('metrics').append(row)});let balance=document.createElement('div');balance.id='dayBalance';$('metrics').append(balance);updateBalance();}
function updateBalance(){let unassigned=portions(viewing??week,day)[4];$('dayBalance').textContent=`已分配 ${(24-unassigned).toFixed(2).replace(/0$/,'')} h / 24 h · 未分配 ${unassigned.toFixed(2).replace(/0$/,'')} h`;}
function drawPortrait(){}
drawRings=function(){$('rings').innerHTML='';records.forEach((r,index)=>{let radial=26+118*(1-Math.exp(-(index+1)/11)),ry=radial*.205,group=el('g',{transform:`translate(350 518) scale(1 .205)`,tabindex:0,role:'button','aria-label':`回看第${r.week}周的时间年轮`},$('rings')),offset=0,circ=2*Math.PI*radial;totals(r.week).forEach((n,i)=>{el('circle',{cx:0,cy:0,r:radial,fill:'none',stroke:palette[i],'stroke-width':viewing===r.week?5:3.5,'stroke-dasharray':`${n/168*circ} ${circ}`,'stroke-dashoffset':-offset/168*circ,transform:'rotate(-90)',class:'memory-segment'},group);offset+=n;});group.style.cursor='pointer';group.onclick=()=>review(r.week);group.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();review(r.week)}};});};
render=function(){baseRender();refreshGradients();renderControls();drawPortrait();renderHistory();save();};
function renderHistory(){if(!records.length)return;$('history').innerHTML='';records.forEach(r=>{let b=document.createElement('button');b.textContent=`◎ 第 ${r.week} 周 · 7 天记录`;b.onclick=()=>{review(r.week);$('experience').scrollIntoView({behavior:'smooth'})};$('history').append(b)});}
$('archive').onclick=()=>{if(!busy&&!viewing&&day===6){for(let d=0;d<7;d++)data(week,d);let old=$('weekFlow');if(old)old.remove();let grad=el('linearGradient',{id:'weekFlow',x1:0,y1:0,x2:0,y2:1},defs),offset=0;totals(week).forEach((n,i)=>{if(n){el('stop',{offset:`${(offset+n*.5)/168*100}%`,'stop-color':palette[i]},grad);offset+=n;}});baseArchive();$('transfer').querySelector('path')?.setAttribute('stroke','url(#weekFlow)');}else baseArchive();};
document.querySelector('.mapping').innerHTML='拖动滑杆调整当天分配，每天最多 24 小时。<br>叶片柔光与年轮随分配变化；点击右侧按钮生成本周光影画。';
document.querySelector('.sample').textContent='可编辑示例 · 自动保存在当前浏览器 · 未连接硬件';
render();
