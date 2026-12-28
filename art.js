// Original illustrations. Coordinates are illustrative and contain no match data.
function artwork(id){
 let seed=42;
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const grad=(name,a,b)=>'<linearGradient id="'+id+name+'" x2="1" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const dot=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>';
 const path=(d,s,w=1,o=1)=>'<path d="'+d+'" stroke="'+s+'" fill="none" stroke-width="'+w+'" opacity="'+o+'"/>';
 const text=(x,y,t,c,s)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="DM,sans-serif" font-weight="700" font-size="'+s+'">'+t+'</text>';
 const grid=(c,d)=>seq(32,i=>path('M'+i*d+' 0v320M0 '+i*d+'h600',c,1,.12));
 let body='',defs='';
 if(id==='pressure'){
 defs=grad('bg','#084343','#071620')+'<radialGradient id="pressureglow"><stop stop-color="#72ffb7" stop-opacity=".48"/><stop offset="1" stop-color="#21ec93" stop-opacity="0"/></radialGradient>';
 const players=[[29,226],[68,52],[130,140],[220,228],[297,119],[371,45],[431,202],[525,99],[156,38],[190,167],[293,257],[340,152],[424,90],[482,227],[515,147],[571,112]];
 body='<rect width="600" height="320" fill="url(#pressurebg)"/><g transform="translate(-28 40) rotate(-10 320 140) skewX(8)">'+grid('#94f9e6',20)+seq(9,i=>'<rect x="'+i*80+'" y="-60" width="40" height="440" fill="#79ffe5" opacity=".035"/>')+
 path('M-50 -10H609V304H-50ZM228 -10V304M609 47H475V242H609M609 93H560V194H609M475 101Q430 144 475 187','#9cdcd4',2,.55)+'<circle cx="228" cy="147" r="46" stroke="#9cdcd4" stroke-width="2" opacity=".55" fill="none"/>'+
 players.slice(8).map(([x,y])=>dot(x,y,78,'url(#pressureglow)')).join('')+
 '<path d="M130 140L220 228L297 119L371 45M297 119L431 202L525 99" stroke="#d4fff0" fill="none" stroke-width="2.2" stroke-dasharray="7 6"/>'+
 players.map(([x,y],i)=>{let c=i<8?'#fffcf2':'#42ffaf';return path('M'+x+' '+y+'l'+(i<8?-35:32)+' '+((i%3-1)*18),c,4,.38)+dot(x,y,12,c,.15)+dot(x,y,7,c)+dot(x-1,y-1,3,'white',.55)}).join('')+
 '<circle cx="297" cy="119" r="21" fill="none" stroke="#fff" stroke-width="2"/>'+dot(306,131,4,'#fff')+'</g>';
 }else if(id==='role'){
 body='<rect width="600" height="320" fill="#e60a14"/>'+seq(9,i=>path('M'+(i*90-120)+' 340L'+(i*90+60)+' -20','#fff',26,.05))+'<image href="assets/role-logo.svg" x="135" y="31" width="330" height="250" preserveAspectRatio="xMidYMid meet"/>';
 }else if(id==='mtah'){
 // Linha do tempo ilustrativa: mandante, visitante e bola parada.
 defs=grad('bg','#152a63','#0a0f24');
 const c={H:'#ff5470',A:'#f4f6ff',D:'#59648f'},runs=[['H',92],['A',58],['D',34],['H',120],['A',76],['H',44],['D',40],['A',96]];
 let x=20;
 body='<rect width="600" height="320" fill="url(#mtahbg)"/>'+grid('#8fb0ff',30)+
 seq(94,i=>{let px=20+i*6,y=118+Math.sin(i*.17)*42+Math.sin(i*.41)*20;return i%17>11?'':dot(px,y.toFixed(1),3.2,'#ffd166',.95)})+
 runs.map(([k,w])=>{let r='<rect x="'+x+'" y="212" width="'+(w-4)+'" height="40" rx="8" fill="'+c[k]+'"/>'+'<text x="'+(x+w/2-2)+'" y="239" text-anchor="middle" fill="'+(k==='A'?'#152a63':'#fff')+'" font-family="Mono,monospace" font-size="18">'+k+'</text>';x+=w;return r}).join('')+
 path('M311 40V268','#fff',2,.75)+dot(311,40,5,'#fff');
 }else if(id==='playersig'){
 defs=grad('bg','#145336','#0a2619');
 body='<rect width="600" height="320" fill="url(#playersigbg)"/>'+grid('#47e199',30)+seq(55,i=>{let y=i*3.4;return path('M-40 '+(100+y)+'C140 '+(-165+y*2.7)+' 312 '+(475-y*1.9)+' 650 '+(65+y*.6),'#5ae4a4',1,.27)})+
 seq(3400,i=>{const x=rnd()*600,a=x/600*7.2+rnd()*.5;const y=151+Math.sin(a+1)*Math.cos(a*.61)*98+(rnd()+rnd()+rnd()-1.5)*(25+Math.sin(a)*15);return dot(x.toFixed(2),y.toFixed(2),(rnd()*2+.3).toFixed(1),i%4?'#67e6ab':'#40e095',.48+rnd()*.5)})+
 seq(15,i=>{let x=25+i*39,y=151+Math.sin(x*.012+1.25)*Math.cos((x*.012+.25)*.61)*98;return dot(x,y,13,'#58e4a2',.18)+dot(x,y,4,'#fff')});
 }else if(id==='xg-judge'){
 defs=grad('bg','#112148','#034a76');
 body='<rect width="600" height="320" fill="url(#xg-judgebg)"/>'+grid('#85caff',25)+path('M0 37H600M231 37V17H369V37M115 37V150H485V37','#9bd9ff',3,.75)+'<path d="M213 279L231 37H369Z" fill="#30e3fc" opacity=".26"/>'+path('M231 37L213 279L369 37','#63f4ff',3)+path('M274 81H365','#fff',3,.7)+dot(274,81,19,'#93b7f7',.6)+dot(365,81,23,'#ff975c')+dot(213,279,16,'#fff')+text(406,253,'xG','#c4f8ff',62);
 }else if(id==='monografia'){
 // Grupos ilustrativos, sem dados reais.
 defs=grad('bg','#0f4a52','#07191f');
 body='<rect width="600" height="320" fill="url(#monografiabg)"/>'+grid('#8fe6e0',30)+
 [[125,105,'#ffd166'],[300,205,'#5ee5a6'],[455,95,'#ff8a5c'],[500,240,'#7fd3ff'],[115,245,'#f4fff9']].map(([x,y,c])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="76" ry="52" fill="'+c+'" fill-opacity=".09" stroke="'+c+'" stroke-opacity=".6" stroke-width="2" stroke-dasharray="6 6"/>'+seq(24,()=>{let r=Math.sqrt(rnd())*.86,g=rnd()*6.283;return dot((x+Math.cos(g)*r*76).toFixed(1),(y+Math.sin(g)*r*52).toFixed(1),(3+rnd()*3).toFixed(1),c,.9)})).join('');
 }else if(id==='ethics'){
 defs=grad('bg','#1f5b3c','#0a1f16');
 body='<rect width="600" height="320" fill="url(#ethicsbg)"/>'+grid('#a8f0c8',30)+'<g transform="translate(300 62)">'+
 path('M0 0V196M-62 200H62','#eafff3',6)+path('M-150 34L150 6','#eafff3',6)+dot(0,20,10,'#ffd166')+
 path('M-150 34L-198 142M-150 34L-102 142M150 6L102 114M150 6L198 114','#eafff3',2.5,.75)+
 '<path d="M-206 142H-94Q-104 178 -150 178T-206 142ZM94 114H206Q196 150 150 150T94 114Z" fill="#5ee5a6"/>'+
 dot(-172,128,13,'#ffd166')+dot(-146,128,13,'#ffd166')+dot(-159,106,13,'#ffd166')+dot(-126,129,11,'#ffb35c')+dot(150,100,13,'#ffd166')+'</g>';
 }else if(id==='patterns'){
 defs=grad('bg','#4d2a12','#1c110a');
 body='<rect width="600" height="320" fill="url(#patternsbg)"/>'+seq(4,n=>seq(12,j=>{let x=j*52+8,y=n*72+52;return path('M'+x+' '+y+'l52 '+(rnd()>.45?72:0),'#ffb35c',2,.5)+path('M'+x+' '+y+'h52','#ffdcae',1,.5)+dot(x,y,rnd()*10+4,rnd()>.52?'#ffc27a':'#ef8a34')}));
 }else{
 defs=grad('bg','#c1c9a5','#75815d');
 body='<rect width="600" height="320" fill="url(#turttlebg)"/>'+seq(18,i=>'<ellipse cx="335" cy="165" rx="'+(100+i*15)+'" ry="'+(44+i*15)+'" transform="rotate(-28 335 165)" stroke="#233124" stroke-opacity=".3" fill="none"/>')+'<g transform="translate(140 184) skewX(-11)">'+text(0,0,'TURTTLE','#142018',75)+'</g>';
 }
 return '<div aria-hidden="true" class="cover"><svg viewBox="0 0 600 312" preserveAspectRatio="xMidYMid slice"><defs>'+defs+'</defs>'+body+'</svg></div>';
}
