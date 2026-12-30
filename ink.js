// Single-stroke lettering for the portfolio headings.
const letter = {
 A:[47,'M1 62 Q12 27 23 2 Q35 27 46 62 M7 43 Q26 41 42 41'],
 C:[48,'M46 15 C41 -5 13 -6 5 20 C-8 68 28 77 48 48'],
 D:[45,'M6 4 Q6 34 4 63 M1 6 C51 -17 64 57 6 61'],
 M:[61,'M2 61 Q4 33 7 3 L30 47 Q47 14 50 1 Q55 26 59 62'],
 P:[44,'M7 64 Q6 26 5 5 M3 10 C19 -7 42 -3 42 13 C44 30 21 36 7 35'],
 S:[39,'M35 10 C29 -4 10 -1 5 11 C-3 33 41 28 37 48 C35 64 14 69 2 54'],
 T:[44,'M1 6 Q19 4 43 4 M23 6 Q21 33 24 63'],
 W:[65,'M1 5 Q8 34 17 62 L31 23 Q38 42 48 63 Q53 33 63 2'],
 a:[28,'M24 37 C17 20 0 36 2 54 C4 68 19 62 24 42 M24 31 L26 63'],
 b:[25,'M3 7 Q2 24 3 62 M4 45 C16 22 25 30 24 44 Q22 63 3 62'],
 c:[24,'M22 37 C7 16 -8 70 15 62 L23 57'],
 d:[27,'M23 42 C20 20 1 32 2 54 Q6 76 23 46 M24 4 Q23 36 25 62'],
 e:[25,'M2 47 Q18 47 22 39 C24 22 2 30 2 48 Q3 72 24 56'],
 f:[21,'M11 63 Q8 32 11 16 Q13 1 23 7 M0 32 L20 30'],
 g:[26,'M23 34 C10 21 -1 44 3 55 Q8 71 23 43 M23 31 Q27 71 19 77 Q11 82 2 75'],
 h:[27,'M2 5 Q4 28 3 63 Q10 31 18 31 Q27 30 25 63'],
 i:[9,'M5 31 Q4 46 6 62 M4 18 L4 16'],
 k:[26,'M4 8 Q2 34 4 62 M25 27 L5 47 M13 40 L26 63'],
 l:[10,'M5 3 Q3 24 6 62'],
 n:[27,'M2 30 L3 62 Q6 36 16 31 Q26 25 25 62'],
 o:[28,'M17 30 C3 27 -4 57 9 62 C27 69 33 32 17 30'],
 p:[25,'M3 31 L4 78 M4 48 C12 20 26 27 23 44 C22 54 14 62 4 61'],
 r:[19,'M3 31 L4 62 Q7 29 19 30'],
 s:[22,'M21 33 C13 23 -1 35 5 42 C9 46 25 47 20 57 Q13 68 2 59'],
 t:[20,'M10 14 Q8 39 13 63 M1 32 Q10 30 20 30'],
 u:[26,'M2 31 Q2 65 10 63 Q20 62 23 33 L24 62'],
 w:[42,'M1 32 L11 62 L21 36 L31 63 L41 30'],
 y:[25,'M2 30 Q3 62 12 58 Q19 55 23 32 C26 71 15 84 2 75'],
 '0':[42,'M22 5 C-1 4 -4 61 19 62 C44 64 46 3 22 5 M3 41 Q21 29 38 21'],
 '1':[23,'M1 16 L16 6 Q18 29 17 62'],
 '2':[43,'M1 17 Q23 -6 33 10 C48 31 5 43 3 60 Q21 57 41 59'],
 '3':[40,'M2 12 Q26 -2 32 10 Q37 21 14 32 C48 27 43 63 15 62 Q5 61 3 56'],
 '4':[42,'M19 3 Q6 22 2 42 L40 40 M31 6 Q32 25 33 63'],
 '5':[40,'M39 5 L6 7 L4 31 C45 12 51 67 13 61 L2 55'],
 '6':[40,'M34 6 Q2 14 3 47 C5 70 42 68 37 42 Q33 24 6 38'],
 '7':[40,'M2 7 L38 5 Q23 27 13 63'],
 '8':[40,'M21 32 C-11 18 7 0 23 6 C41 10 36 22 21 32 C-25 60 31 75 37 49 Q37 40 21 32'],
 '9':[40,'M35 26 C38 -4 4 0 3 22 C1 40 23 38 35 26 Q30 50 11 64'],
 ' ':[13,'']
};
function pen(word,cls=''){
 let x=2,out='';
 [...word].forEach((c,i)=>{
  const [w,path]=letter[c]||letter[' '];
  const tilt=[-2,1,-1,1.5,-2.5,2,0][i%7],y=[0,1,-.5,1,0,-1,.4][i%7];
  out+='<path transform="translate('+x+' '+(y+3)+') rotate('+tilt+' '+w/2+' 38)" d="'+path+'"/>';
  x+=w+3.6;
 });
 return '<svg role="img" aria-label="'+word+'" class="pen '+cls+'" viewBox="0 0 '+(x+2)+' '+(/[gy p]/.test(word.replaceAll(" ",""))?87:72)+'" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+out+'</svg>';
}
function star(cls='',fill='#66c3dc'){
 return '<svg viewBox="0 0 42 42" aria-hidden="true" class="star '+cls+'"><path d="M17 12 Q21 -3 24 4 L28 14 Q44 14 38 20 L30 26 Q35 43 28 37 L20 31 Q6 41 8 33 L11 24 Q-4 16 4 15 Z" fill="'+fill+'" stroke="#3d3b37" stroke-linejoin="round" stroke-width="1.3"/></svg>';
}
function mark(word,cls=''){
 return '<span class="ink '+cls+'">'+pen(word)+star("st-a")+star("st-b","none")+star("st-c","#44443e")+'</span>';
}
function sheet(){
 return '<svg class="sheet" aria-hidden="true" viewBox="0 0 1200 310" preserveAspectRatio="none"><path d="M10 23Q7 3 31 5Q331 10 481 14T865 15L1184 11Q1195 11 1196 34Q1201 143 1196 293Q1196 306 1171 305Q908 313 633 303L29 296Q11 296 11 282Z" fill="#68c3dc" stroke="#4f5554" stroke-width=".8"/><path d="M4 24 Q4 6 21 9 Q271 7 391 13 T689 10 Q869 6 1019 12 T1174 10 Q1189 9 1188 21 Q1191 83 1187 174 T1187 280 Q1188 299 1170 298 Q974 306 801 298 Q616 294 412 301 L18 297 Q4 297 5 285 Q8 177 4 24Z" vector-effect="non-scaling-stroke" fill="#e5e3dd" stroke="#5d5e58" stroke-width="1"/></svg>'+[4,11,88,95].map(left=>'<svg class="ring" style="left:'+left+'%" viewBox="0 0 30 45" aria-hidden="true"><circle cx="21" cy="35" r="4.4" fill="#44443e"/><path d="M24 22 C22 -9 1 1 5 24 Q7 39 21 35" stroke="#45443d" fill="none" stroke-linecap="round" stroke-width="5"/><path d="M24 22 C22 -9 1 1 5 24 Q7 39 21 35" stroke="#fcfaf2" fill="none" stroke-linecap="round" stroke-width="3.1"/></svg>').join('');
}
function tag(text){return '<span class="tag">'+text+star()+'</span>'}
function work(){return '<div class="work"><a href="#contents" aria-label="回到作品目录">'+mark('Work')+'</a>'+mark('Collection')+'</div>'}
