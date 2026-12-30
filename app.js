const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>Array.from(r.querySelectorAll(q)), main=$('main'), email='dsy24@mails.tsinghua.edu.cn',num=i=>('0'+(i+1)).slice(-2);
const group=i=>i<5?'产品设计':'人机交互研究';
const abilities=['产品设计','交互原型','软硬件开发','用户研究'];
const tags=d=>'<div class="abilityTags" aria-label="项目能力">'+d.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const shortcuts=()=>'<div class="shortcuts" aria-label="按能力查看作品">'+abilities.map((k,i)=>'<a href="#skills/'+i+'">'+k+' ↘</a>').join('')+'</div>';
const summary=()=>'<div id="results"><div class="resultHeading"><h2>项目成果</h2><span class="matches" aria-live="polite"></span></div><nav class="filters" aria-label="筛选作品"><a href="#results">全部</a>'+abilities.map((k,i)=>'<a href="#skills/'+i+'">'+k+'</a>').join('')+'</nav></div>';
function filterResults(i){
 const opt=abilities[i],nav=$('.filters');if(!nav)return;
 $$('a',nav).forEach((el,j)=>el.setAttribute('aria-current',j===(opt?i+1:0)?'true':'false'));
 let found=0;
 $$('.tile').forEach((node,k)=>{node.hidden=!!opt&&!projects[k].skills.includes(opt);if(!node.hidden)found++});
 $$('.tiles').forEach(group=>{group.hidden=!$('.tile:not([hidden])',group)});
 $('.matches').textContent=found+' 个项目';main.classList.toggle('focused',!!opt);
}
const pic=(f,s='',cl='')=>'<img class="'+cl+'" src="assets/'+f+'" alt="'+s+'" loading="lazy">';
const cStyle=d=>'--color:'+d.color+';--paper:'+d.paper+';--ink:'+d.ink;
const href=d=>'#case/'+d.id;
$('header').innerHTML='<nav class="wrap"><a class="brand" href="#home">'+mark('Siyu Dai')+'</a><div><a href="#contents">作品目录</a><a href="#about">关于我</a><a href="mailto:'+email+'">联系我 ↗</a></div></nav>';
$('footer').innerHTML='<div class="wrap foot">'+mark('Thanks')+'<div>戴思宇　 /　清华大学新雅书院<br><a href="mailto:'+email+'">'+email+' ↗</a></div><a href="#home">回到首页 ↑</a></div>';
function home(){
 document.title='戴思宇 · 产品与交互设计';document.body.removeAttribute('style');
 main.innerHTML='<div class="wrap"><section class="intro" id="home"><div><h1>'+mark('Portfolio')+'</h1><h2>戴思宇　<span>产品与交互设计</span></h2><p>清华大学新雅书院　·　智能工程与创意设计</p><p class="voice">我参与制作了会讲故事的旅行玩偶，独立开发了两款博物馆游戏。<br>这里收录了我从 2024 年到 2026 年的八个项目。</p>'+shortcuts()+'<a class="action" href="#contents">浏览八个项目　↓</a></div>'+pic('apple.webp','女孩靠在一颗苹果旁，用电脑做设计')+'</section>'+
 '<section id="contents"><div class="sect">'+mark('Contents')+'<h2>作品目录'+star()+'</h2></div><div class="book">'+sheet()+[0,5].map((i,g)=>'<div class="column"><h3>'+['A','B'][g]+'　'+group(i)+'</h3>'+projects.slice(i,g?8:5).map((d,j)=>'<a href="'+href(d)+'"><b>'+num(i+j)+'</b><strong>'+d.label+'</strong><small>'+d.deliver+'</small><span>↗</span></a>').join('')+'</div>').join('')+'</div></section>'+
 summary()+
 [0,5].map((i,g)=>'<section class="tiles"><h2>'+star()+' '+group(i)+'</h2><div class="grid">'+projects.slice(i,g?8:5).map((d,j)=>'<a class="tile '+d.id+'" style="'+cStyle(d)+'" href="'+href(d)+'"><figure>'+pic(d.cover,d.art)+'</figure><h3><small>'+num(i+j)+'</small> '+d.name+'<span>↗</span></h3><p>'+d.brief+'</p>'+tags(d)+'</a>').join('')+'</div></section>').join('')+
 '<section id="about"><div class="portrait">'+pic('siyu.jpg','戴思宇的个人照片')+'</div><div>'+mark('About')+'<h2>戴思宇</h2><p class="cv">清华大学新雅书院　 /　智能工程与创意设计（CDIE）<br>GPA 3.9 / 4.0　 ·　专业第一</p><p>我喜欢把不容易说清的感受，做成能亲手试的东西。比如“这周过得怎么样”，可以看七片叶子的变化。“动画有点慢”，可以拖着进度条，找到自己在等的那一帧。</p><p>做博物馆项目时，我一个人完成了现场调研、游戏设计和网页开发。做 Words in Hand 时，我负责把实体词块接到网页上，确保多按一次传词键，句子里也不会多出一个词。</p>'+shortcuts()+'<a class="action" href="mailto:'+email+'">给我写信 ↗</a></div></section></div>'
}
function visual(d,P,j){
 const [title,type,files,caption]=P,ar=files.split(',');
 let html=ar.map(f=>pic(f,caption)).join('');
 if(['survey','rgb','wave','bounce','ocean'].includes(type)){
 html='<canvas width="960" height="560" data-mode="'+type+'" aria-label="'+caption+'" role="img"></canvas>';
 if(type==='survey') html+='<div class="accessible">修复拼图 30 人，混入假线索 24 人，暗光探查 20 人，遮挡细节 11 人。</div>';
 else if(type==='rgb'||type==='wave')html+='<div class="controls"><label>'+(type==='rgb'?'帧号':'采样点')+' <input class="sample" type="range" min="0" max="'+(type==='rgb'?38:33)+'" value="12"></label><output></output></div>';
 else html+='<div class="controls">'+(type==='bounce'?'<select aria-label="运动曲线"><option>匀速推进</option><option>缓出</option><option selected>回弹</option></select>':'<select aria-label="振动模式"><option>留白波</option><option>连续波</option></select><label>强度<input class="amp" type="range" min="0" max="100" value="75"></label>')+'<label>'+(type==='bounce'?'时长':'周期')+'<input class="dur" type="range" min="'+(type==='bounce'?0.6:2)+'" max="'+(type==='bounce'?4:12)+'" step="0.2" value="'+(type==='bounce'?2:6)+'"></label><output></output><button class="play">暂停</button></div>'
 }else if(d.id==='peach'&&j===0){
 html='<div class="garden">'+pic('peach1.jpg','前景山体')+pic('peach0.jpg','升起后的后景')+'</div><button class="reveal">查看升起后 ↗</button>'
 }
 return '<figure class="visual n'+ar.length+'">'+(ar.length>1?'<div class="pics">'+html+'</div>':html)+'<figcaption>'+caption+'</figcaption></figure>'
}
function gallery(d,j){
 const groups={
 xing:[3,['xing10.jpg','网页里的城市配件'],['xing28.jpg','不同配件的实拍']],
 words:[3,['wih4.jpg','模块接线调试'],['welcome.jpg','网页入口'],['words128.jpg','组句后的反馈页']],
 campus:[2,['car2.jpg','小车使用的控制与传感模块']],
 museum:[0,['site1292.jpg','从展厅外走近'],['ceiling.webp','抬头看整体结构'],['hand.webp','走到展柜旁看手势'],['site1297.jpg','近看屋顶构件']],
 };
 const G=groups[d.id];if(!G||G[0]!==j)return '';
 return '<div class="gallery g'+(G.length-1)+'">'+G.slice(1).map(([f,s])=>'<figure><a href="assets/'+f+'" target="_blank" rel="noopener" aria-label="查看原图，'+s+'">'+pic(f,s)+'</a><figcaption>'+s+' ↗</figcaption></figure>').join('')+'</div>'
}
function extras(d,j){
 const btn=(p,t)=>'<a class="action" target="_blank" rel="noopener" href="demo/'+p+'">'+t+' ↗</a>';
 if(d.id==='grow'&&j===3)return btn('calendar/index.html','试着调整一周');
 if(d.id==='campus'&&j===3)return btn('campus.html','操作导览车模拟器');
 if(d.id==='museum'&&j===3)return btn('1994-restoration-offline.html','试着给木雕手归位');
 if(d.id==='museum'&&j===4)return btn('longfu-flashlight-offline.html','打开手电筒探查');
 if(d.id==='words'&&j===4)return '<div class="poem"><small>组句演示 · 点选单词，尝试不同的顺序</small><div class="tileset">'+['moon','quiet','the','paints','dreams','blue','softly'].map(w=>'<button>'+w+'</button>').join('')+'</div><div class="sentence" aria-live="polite">从一个词开始</div><button id="undo">撤回</button><button id="reset">重写</button></div>';
 return ''
}
function chapter(d,i){
 document.title=d.name+' · 戴思宇';document.body.setAttribute('style',cStyle(d));let next=projects[(i+1)%8];
 main.innerHTML='<section class="hero '+d.id+'"><div class="heroArt">'+pic(d.cover,d.art)+'</div><div class="wrap"><div class="lead"><div class="folio">'+pen(num(i))+star()+'<a href="#contents">'+group(i)+'</a></div><h1>'+d.name+'</h1><h2>'+d.kind+'</h2>'+tags(d)+'<p>'+d.lead+'</p><div class="proof">'+d.proof+'</div><div class="credit">'+d.time+'　 /　'+d.stage+'<br>我的分工　'+d.role+'</div><a href="#show" class="down">'+({xing:'看产品短片',words:'看操作视频',grow:'打开日历',campus:'体验导览车',peach:'看园林升起',museum:'体验行前游戏',motion:'试试动效曲线',bed:'调节海浪'}[d.id])+'　↓</a></div></div></section>'+
 '<div class="wrap casebody">'+(d.movie?'<section class="movie" id="show"><div>'+mark('Work')+'<h2>'+d.name+' · 项目视频</h2><p>'+ (i===0?'从肩上的玩偶，到旅行后的网页记录。':'从旋钮选词、传词，到网页里写下完整的句子。')+'</p></div><video controls playsinline preload="metadata" poster="assets/'+d.poster+'" src="media/'+d.movie+'.mp4?v=2"></video></section>':'')+
 d.pages.map((P,j)=>{
 const [title,type,files,cap,...texts]=P;const show=j===({grow:3,campus:3,peach:0,museum:3,motion:4,bed:4})[d.id];
 const txt=([b,x],k)=>'<div class="idea"><h3>'+(type==='bench'&&k<2?'<a target="_blank" rel="noopener noreferrer" href="'+d.refs[k][1]+'">'+b+' ↗</a>':b)+'</h3><p>'+x+'</p></div>';
 const trunk=type==='trio'?'<div class="trio">'+texts.map((X,k)=>'<div>'+pic(files.split(',')[k],X[0])+txt(X,k)+'</div>').join('')+'</div><figcaption>'+cap+'</figcaption>'+(i===6?'<div class="scrub">'+pic('frame75.webp','拖动查看天气应用的启动画面')+'<label>逐帧查看　<output>第 75 帧</output><input type="range" min="55" max="95" step="2" value="75"></label></div>':''):'<div class="flow '+(j%2===1?'other':'')+'">'+visual(d,P,j)+'<div>'+texts.map(txt).join('')+extras(d,j)+'</div></div>';
 return '<section class="story '+(type==='trio'?'three':type)+' '+d.id+'" '+(show?'id="show"':'')+'><small>'+num(i)+' / '+num(j)+'　　'+(type==='bench'?'项目回看 · 同类案例':d.name)+'</small><h2>'+title+'</h2>'+trunk+gallery(d,j)+(type==='bench'?'<details class="studyPlan"><summary>后续验证计划</summary><p>'+d.target+'</p></details>':'')+'</section>'
 }).join('')+'</div><div class="after" style="'+cStyle(next)+'"><div class="wrap"><a href="#contents">← 作品目录</a><a href="'+href(next)+'">'+(i===7?'回到首项':'下一项')+'　'+next.name+' ↗</a></div></div>';
}
let raf=0,active='',io;
function hook(){
 const reveal=$('.reveal');if(reveal)reveal.onclick=()=>{reveal.textContent=$('.garden').classList.toggle('up')?'查看前景 ↓':'查看升起后 ↗'};
 const line=$('.sentence');if(line){let words=[];const refresh=()=>{line.textContent=words.join(' ')||'从一个词开始'};$$('.tileset button').forEach(b=>b.onclick=()=>{if(words.length<12)words.push(b.textContent);refresh()});$('#undo').onclick=()=>{words.pop();refresh()};$('#reset').onclick=()=>{words=[];refresh()}}
 const s=$('.scrub input');if(s)s.oninput=()=>{$('.scrub img').src='assets/frame'+s.value+'.webp';$('.scrub output').textContent='第 '+s.value+' 帧'};
 $$('.three.xing .idea').forEach(h=>{const p=$('p',h);let b=document.createElement('button'),q=p.textContent.split('”');b.textContent=q[0].replace('“','')+'　＋';p.textContent=q[1];p.hidden=true;b.setAttribute('aria-expanded','false');b.onclick=()=>{p.hidden=!p.hidden;b.textContent=q[0].replace('“','')+(p.hidden?'　＋':'　－');b.setAttribute('aria-expanded',String(!p.hidden))};h.insertBefore(b,p)});
 $$('canvas').forEach(c=>{
 const m=c.dataset.mode,F=c.parentElement,r=q=>$(q,F),out=r('output');
 if(m==='rgb'||m==='wave'){
 const rgb=m==='rgb',sl=r('.sample');sl.oninput=()=>{let n=+sl.value;drawLab(c,m,n/(rgb?39:34));out.textContent=rgb?(72+n)+'　RGB ('+[samples.red[n],samples.green[n],samples.blue[n]].join(', ')+')':(21+n)+'　初版 '+samples.w1[n]+'%　第二版 '+samples.w2[n]+'%'};sl.oninput();
 }else if(m==='survey')drawLab(c,m,0);
 else{
 let play=!matchMedia('(prefers-reduced-motion: reduce)').matches,t=.235,last=performance.now();const btn=r('.play'),dur=r('.dur'),amp=r('.amp'),sel=r('select');
 function show(){btn.textContent=play?'暂停':'播放';out.textContent=(amp?amp.value+'% · ':'')+Number(dur.value).toFixed(1)+' 秒';drawLab(c,m,m==='bounce'?t/1.12:t,{ease:sel.selectedIndex,full:!!sel.selectedIndex,amp:amp?amp.value/100:1})}
 btn.onclick=()=>{play=!play;show()};$$('input,select',F).forEach(x=>x.oninput=show);
 function tick(now){const d=Math.min(70,now-last);last=now;if(play&&c.getBoundingClientRect().top<innerHeight&&c.getBoundingClientRect().bottom>0){t=(t+d/1000/dur.value)%1;show()}raf=requestAnimationFrame(tick)}
 show();raf=requestAnimationFrame(tick)
 }
 });
 const stories=$$('.story');if(stories.length){io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')})},{rootMargin:'0px 0px 45px'});stories.forEach(s=>io.observe(s))}
}
function route(){
 const hash=location.hash.slice(1),key=hash.startsWith('case/')?hash.slice(5):'home',i=projects.findIndex(d=>d.id===key);
 if(hash==='show'&&$('#show')){$('#show').scrollIntoView();return}
 if(active!==key){cancelAnimationFrame(raf);io?.disconnect();active=key;i<0?home():chapter(projects[i],i);hook()}
 if(i===-1)filterResults(hash.startsWith('skills/')?Number(hash.slice(7)):-1);else main.classList.remove('focused');
 const anch=document.getElementById(hash.startsWith('skills/')?'results':hash);if(anch&&hash!=='home')anch.scrollIntoView();else scrollTo(0,0)
}
history.scrollRestoration='manual';addEventListener('hashchange',route);document.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.getAttribute('href')==='#show'){e.preventDefault();$('#show')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}else if(a?.getAttribute('href')===location.hash)route()});route();
