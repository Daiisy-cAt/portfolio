function drawLab(el,mode,t,opt={}) {
 const ctx=el.getContext('2d'),W=960,H=560,{amp=0.75,ease=2}=opt;
 ctx.setTransform(el.width/W,0,0,el.height/H,0,0);
 const fill=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 const line=(f,c,w=2,from=0,to=1,n=300)=>{ctx.beginPath();for(let i=0;i<=n;i++){const a=f(from+(to-from)*i/n); i?ctx.lineTo(...a):ctx.moveTo(...a)}ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
 const dot=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
 const label=(s,x,y,r=21,c='#f9f0df',align='left')=>{ctx.fillStyle=c;ctx.font=r+'px "Microsoft YaHei",sans-serif';ctx.textAlign=align;ctx.fillText(s,x,y)};
 const k=t%1,pi=Math.PI;
 if(mode==='bounce'){
  fill('#18213f',0,0,W,H);label('起跳与落地',54,63,27);label(['匀速推进','接近落点时减速','落地后再跳一次'][ease],905,63,21,'#c8c9f7','right');
  const f=x=>{const a=ease===1?1-(1-x)**2:x;const u=ease===2?a<.66?a/.66:(a-.66)/.34:a;return[72+816*a,395-(ease===2&&a>.66?74:259)*4*u*(1-u)]};
  for(let i=0;i<=8;i++) fill('#2e3959',72+i*102,110,1,320);
  line(x=>[55+850*x,427],'#8f95b5');line(f,'#717caa',2);
  for(let i=0;i<=20;i++)dot(...f(i/20),3,'#939ed3');
  const u=Math.min(k*1.12,1);line(f,'#eabaa4',3,0,u);
  const [x,y]=f(u),g=ctx.createRadialGradient(x-10,y-15,1,x,y,35);g.addColorStop(0,'#fff9eb');g.addColorStop(.55,'#efba9e');g.addColorStop(1,'#aa5964');
  ctx.fillStyle='rgba(10,13,31,.65)';ctx.beginPath();ctx.ellipse(x,430,39-(395-y)/12,7,0,0,2*pi);ctx.fill();dot(x,y,32,g);
  fill('#434f74',72,486,816,3);fill('#eab49f',72,486,816*u,3);dot(72+u*816,487,7,'#f2d4b4');label('时间',72,525,19,'#b8c4d8');label(Math.round(u*100)+'%',887,525,20,'#b8c4d8','right');
 }else if(mode==='ocean'){
  fill('#1b364b',0,0,W,H);
  const envelope=x=>{x=(x+1)%1;return (opt.full?.35+.65*(1-Math.cos(x*2*pi))*.5:x<.25?.5-.5*Math.cos(pi*x/.25):x<.83?.5+.5*Math.cos(pi*(x-.25)/.58):0)*amp};
  label('海浪',55,68,31);label(opt.full?'连续起伏':'涌起  /  回落  /  停歇',900,68,22,'#d7e1d9','right');
  for(let i=0;i<29;i++){
   let f=x=>[x*960,305+i*5.3-(95+100*envelope(k))*Math.sin(x*4.1+1.5+i*.032-2*pi*k)*(.21+.58*Math.cos(5*x-2*pi*k+.03*i)) -70*envelope(k)*Math.cos(x*pi*3+i*.08-2*pi*k)];
   line(f,'rgba('+[135+i*3,190+i*2,213+i].join(',')+','+(.18+i*.018)+')',1.75)
  }
  fill('#648396',60,490,840,1);
  const f=x=>[60+x*840,490-77*envelope(x)];line(f,'#f8dab2',2.8);dot(...f(k),8,'#ffe5ca');label('相对强度',60,530,18,'#c3d4d6');label('一个周期',900,530,18,'#c3d4d6','right')
 }else if(mode==='bedtest'){
  fill('#e0eaed',0,0,W,H);const a=Math.floor(k*3);
  label('一次体验如何记录',52,80,32,'#20384e');
  ['逐组体验','即时评分','结束后访谈'].forEach((x,i)=>{ const c=i===a?'#23495a':'#577887';label('0'+(i+1),52+302*i,171,19,c);label(x,52+302*i,217,29,c);fill('#b6cbd0',52+302*i,249,262,5);if(i===a)fill('#23495a',52+302*i,249,262*(k*3%1),5)});
  for(let j=0;j<12;j++)line(x=>[0+960*x,403+Math.sin(pi*x*3+2*pi*k+j*.13)*Math.sin(pi*x)*66+j*6],'#7e9eac',1.4);
 }else if(mode==='slumber'){
  fill('#254359',0,0,W,H);label('声音与振动',56,68,28);label('相同的节奏，不同的强度',900,68,21,'#c4d7d9','right');
  for(let j=0;j<2;j++){label(j?'振动':'声音',55,202+202*j,20,'#e7e5d5');const v=x=>Math.pow(.5+.5*Math.sin((x*4-k)*2*pi),2);
    for(let i=0;i<191;i++){const x=i/190,y=198+j*202,h=j?5+v(x)*amp*68:3+(16+v(x)*56)*(.25+.75*Math.abs(Math.cos((x*33-k*3)*pi)));
    fill(j?'#edc097':'#9bcadd',134+766*x,y-h,2.3,h*2)}
  }
 }else{
  const survey=mode==='survey',rgb=mode==='rgb';fill('#f3f2e9',0,0,W,H);
  if(survey){
   label('选择高兴趣的人数',50,64,27,'#23483d');label('有效问卷 42 份',906,64,21,'#386251','right');
   ['修复拼图','混入假线索','暗光探查','遮挡细节'].forEach((x,i)=>{const y=i*100+153,n=[30,24,20,11][i];label(x,50,y+9,24,'#314038');fill('#e1e4d9',212,y-22,646,44);fill(i?'#83a297':'#31584b',212,y-22,646*n/42,44);label(n+' 人',885,y+9,23,'#213a2e','center')})
  }else{
  const series=rgb?[samples.red,samples.green,samples.blue]:[samples.w1,samples.w2],cols=rgb?['#ad473c','#3e7650','#394d9a']:['#497393','#b85c35'], max=rgb?255:100,N=series[0].length;
  (rgb?['红通道','绿通道','蓝通道']:['山涧初版','山涧第二版']).forEach((l,i)=>{dot(86+i*197,56,7,cols[i]);label(l,106+i*197,63,23,'#354145')});
  for(let i=0;i<=5;i++){line(x=>[80+821*x,469-72*i],'#d0d4cf',1);label(max/5*i,63,476-72*i,19,'#545558','right')}
  for(let i=0;i<N;i+=rgb?5:4){label(i+(rgb?72:21),80+821*i/(N-1),506,19,'#444751','center')}
  series.forEach((S,j)=>{const f=x=>[80+821*x,469-360*S[Math.round(x*(N-1))]/max];line(f,cols[j],3.4,0,1,N-1);const v=Math.round(k*(N-1));dot(...f(v/(N-1)),7,cols[j])});label(rgb?'帧号':'采样点',899,542,18,'#545558','right')
  }
 }
}
