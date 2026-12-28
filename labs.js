// Illustrative sequences only. Pressure follows the individual-velocity variant in skc_competition.
const threshold=0.24322922214990356;
function frame(i,closeDown){
 const s=i/10, x=14+s, y=10;
 const marker=closeDown?[25.55-4*s+.65*s*s,4+2.7*s-.28*s*s,-4+1.3*s,2.7-.56*s]:[25.55+.45*s,4+.45*s,.45,.45];
 const defenders=[marker,[30+.2*s,16,.2,0],[34,4+.25*s,0,.25],[8,.8+.25*s,0,.25]];
 const pressure=1-defenders.reduce((prod,[u,v,vx,vy])=>{
   const d=Math.max(.01,Math.hypot(x-u,y-v)),speed=Math.hypot(vx,vy);
   const aligned=((x-u)*vx+(y-v)*vy)/d/(speed+1e-6)>.3;
   const effective=speed<.5?4.2:aligned?Math.min(6,speed+1.5):3.6;
   const intercept=.3+d/effective+(speed<.5||aligned?0:speed/6);
   return prod*(1-Math.exp(-intercept));
 },1);
 return {x,y,s,pressure,defenders,distance:Math.hypot(x-marker[0],y-marker[1])};
}
const number=(v,d=1)=>v.toFixed(d).replace('.',en?'.':',');
const aqua='#58edc1', amber='#ffca6e',violet='#c6afff';
const line=(a,b,x,y,c,w=2,dash='')=>'<line x1="'+a+'" y1="'+b+'" x2="'+x+'" y2="'+y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
const circle=(x,y,r,c,stroke='none',width=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
const label=(x,y,word,c,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-weight="700" font-size="'+size+'" fill="'+c+'">'+word+'</text>';
const pin=(x,y,n,c,r=13)=>circle(x,y,r+2,'#05141f')+circle(x,y,r,c)+label(x,y+5,n,'#0a1120',15);
const stat=(title,value)=>'<div><small>'+title+'</small><strong>'+value+'</strong></div>';
const cmdButton=(id,name)=>'<button type="button" id="'+id+'">'+name+'</button>';
function pressureLab(){
 const lab=$('#lab'),sample=mode=>Array.from({length:41},(_,i)=>frame(i,mode));
 const plays=[sample(true),sample(false)];
 const first=plays[0].findIndex(f=>f.pressure>=threshold);
 const mean=arr=>arr.reduce((n,f)=>n+f.pressure,0)/arr.length;
 const events=plays.map(mean);
 let mode=0,index=first,raf=0,playing=false;
 lab.innerHTML='<p>'+t('Nesta simulação, a bola está com o 4. Observe o 8, a opção de passe pelo meio. O que muda quando o 5 sai da linha para marcá-lo?','In this simulation, No. 4 has the ball. Watch No. 8 in midfield. What changes when No. 5 steps out to mark him?')+'</p>'+
 '<div class="experiment"><div class="switches">'+cmdButton('press',t('5 se aproxima','5 closes down'))+cmdButton('hold',t('5 mantém a posição','5 holds shape'))+'</div>'+
 '<div class="labgrid"><div><svg id="pitch" viewBox="0 0 640 320" role="img" aria-label="'+t('Jogada simulada com o receptor 8 e o marcador 5','Simulated play with receiver 8 and defender 5')+'"></svg>'+
 '<div class="key">'+t('Branco · ataque &nbsp; Verde · defesa &nbsp; Amarelo · bola','White · attack &nbsp; Green · defence &nbsp; Yellow · ball')+'</div>'+
 '<svg id="plot" viewBox="0 0 640 98" aria-hidden="true"></svg><input type="range" id="scrub" min="0" max="40" step="1" aria-label="'+t('Percorrer jogada','Scrub play')+'">'+
 '<div class="controls">'+cmdButton('play','')+cmdButton('begin',t('Início','Start'))+'<output id="timer"></output></div></div>'+
 '<div class="explain"><div class="kicker">'+t('Camisa 8 · sem bola','No. 8 · off the ball')+'</div><h3 id="phase"></h3><div class="stats" id="live"></div><p id="story"></p>'+cmdButton('jump','')+
 '<div class="finalscore"></div></div></div></div>'+
 '<details><summary>'+t('Como o evento é detectado?','How is the event detected?')+'</summary><p>'+t('Nesta jogada simulada, calculo a pressão na posição do 8 a cada 0,1 s. A distância e a velocidade de cada defensor determinam seu tempo estimado de chegada. Combino as contribuições dos quatro defensores usando a fórmula de velocidade individual do repositório.','In this simulated play I calculate pressure at No. 8’s location every 0.1 s. Each defender’s distance and velocity determine their estimated arrival time. I combine the four contributions using the individual-speed formula from my repository.')+'</p><p>'+t('A linha tracejada marca o limiar de 0,243. O anel amarelo mostra a primeira vez que o índice atinge esse valor. O detector classifica a janela pela média, desde que o jogador sem bola esteja presente em pelo menos 30% das amostras. Aqui ele está presente nas 41. O exemplo avalia a posição diretamente, sem a discretização da grade do estudo.','The dashed line marks the 0.243 threshold. The yellow ring marks the first time the score reaches it. The detector classifies the whole window by its mean, provided the off-ball player is present in at least 30% of samples. He is present in all 41 here. The demo evaluates positions directly instead of using the study’s discrete grid.')+'</p></details>';
 const draw=()=>{
   const arr=plays[mode],f=arr[index],cx=16*f.x,cy=16*f.y,def=f.defenders[0],cross=arr[first],above=f.pressure>=threshold,ballX=58+12*f.s,ballY=225-6*f.s;
   const tag=above?amber:'#fff';
   const path=arr.map((v,i)=>(i?'L':'M')+(v.defenders[0][0]*16)+' '+(v.defenders[0][1]*16)).join(' ');
   let pitch='<defs><pattern id="turf" width="128" height="320" patternUnits="userSpaceOnUse"><rect width="128" height="320" fill="#0b3536"/><rect width="64" height="320" fill="#103d3e"/></pattern><radialGradient id="area"><stop stop-color="#53ffc2" stop-opacity=".46"/><stop offset="1" stop-color="#53ffc2" stop-opacity="0"/></radialGradient></defs><rect width="640" height="320" fill="url(#turf)"/><path d="M96 0V320M522 0V320M522 73Q402 160 522 247M612 48V272H640M612 48H640" fill="none" stroke="#b8e9d84d" stroke-width="2"/>'+circle(96,160,118,'none','#b8e9d84d')+
    line(ballX,ballY,cx,cy,'#ffffffa6',2,'8 7')+'<path d="'+path+'" stroke="#6cdfc3" fill="none" stroke-width="2" stroke-dasharray="4 5"/>';
   f.defenders.forEach(([x,y],j)=>{pitch+=circle(x*16,y*16,j===0?106:68,'url(#area)')});
   pitch+=pin(ballX,ballY,4,'white')+circle(ballX+15,ballY-11,6,amber,'#312204')+pin(400+f.s*11,260-f.s*3,9,'white')+pin(513+f.s*6,126,7,'white')+pin(144+f.s*7,66,2,'white');
   pitch+=line(def[0]*16,def[1]*16,cx,cy,tag,2.5,'4 3');
   if(!mode&&index>=first){
     const x=cross.x*16;
     pitch+=circle(x,cy,23,'#ffca6e22',amber,2.5)+line(x,cy+23,x,226,amber)+
       '<rect x="'+(x-88)+'" y="224" width="176" height="38" fill="'+amber+'" rx="8"/>'+label(x,249,t('Início','Onset')+' · '+number(first/10)+' s','#272018',20);
   }
   f.defenders.forEach(([x,y],j)=>{pitch+=pin(x*16,y*16,[5,3,6,11][j],aqua)});
   pitch+=pin(cx,cy,8,tag,14);
   if(above)pitch+=circle(cx,cy,19,'none',amber);
   $('#pitch').innerHTML=pitch;
   const py=p=>91-p*175,graph=arr.map((v,i)=>i*16+','+py(v.pressure)).join(' ');
   $('#plot').innerHTML='<polygon points="0,92 '+graph+' 640,92" fill="#58edc11c"/>'+line(0,py(threshold),640,py(threshold),amber,1.8,'8 6')+
    '<polyline points="'+graph+'" stroke="'+aqua+'" fill="none" stroke-width="3"/>'+label(60,34,number(threshold,3),amber,21)+
    (mode?'':line(first*16,5,first*16,93,amber,2)+circle(first*16,py(cross.pressure),6,amber))+
    line(index*16,0,index*16,94,'white',2)+circle(index*16,py(f.pressure),6,'white');
   $('#scrub').value=index;$('#scrub').setAttribute('aria-valuetext',number(f.s)+' s');
   $('#timer').textContent=number(f.s)+' / 4 s';
   $('#play').textContent=playing?t('Pausar','Pause'):index===40?t('Rever','Replay'):t('Reproduzir','Play');
   $('#jump').textContent=t('Ir ao instante','Jump to')+' '+number(first/10)+' s';
   $('#press').setAttribute('aria-pressed',mode===0);$('#hold').setAttribute('aria-pressed',mode===1);
   $('#phase').textContent=mode?t('Receptor livre','Free receiver'):index<first?t('Antes da pressão','Before pressure'):index===first?t('A pressão começa aqui','Pressure starts here'):t('Sob pressão','Under pressure');
   $('#live').innerHTML=stat(t('Distância 5–8','5–8 distance'),number(f.distance)+' m')+stat(t('Pressão agora','Pressure now'),number(f.pressure,3));
   $('#story').textContent=mode?t('O 5 guarda a posição. O 8 percorre a mesma trajetória e o índice fica abaixo do limiar durante toda a jogada.','No. 5 holds shape. No. 8 follows the same run and the score stays below the threshold throughout.'):index<first?t('O 5 se aproxima do 8. A pressão ainda está abaixo de 0,243.','No. 5 closes down No. 8. The score is still below 0.243.'):t('Aos '+number(first/10)+' s, a pressão sobre o 8 atinge o limiar de 0,243. O anel marca o local exato. A bola segue com o 4.','At '+number(first/10)+' s, pressure on No. 8 reaches 0.243. The ring marks that location. No. 4 still has the ball.');
   $('.finalscore').innerHTML='<strong>'+(events[mode]>=threshold?t('Evento na janela','Event in this window'):t('Sem evento','No event'))+'</strong><br>'+t('Média dos 4 s','4 s mean')+' · '+number(events[mode],3)+(events[mode]>=threshold?' ≥ ':' < ')+number(threshold,3);
 };
 function pause(){cancelAnimationFrame(raf);playing=false}
 $('#play').onclick=()=>{
   if(playing){pause();draw();return}
   if(index===40)index=0;
   const start=performance.now()-index*100;playing=true;draw();
   function animate(now){
    const next=Math.min(40,Math.max(0,Math.floor((now-start)/100)));
    if(next!==index){index=next;if(index===40)playing=false;draw()}
    if(playing)raf=requestAnimationFrame(animate);
   }
   raf=requestAnimationFrame(animate);
 };
 function seek(i){pause();index=i;draw()}
 $('#scrub').oninput=e=>seek(Number(e.target.value));
 $('#begin').onclick=()=>seek(0);$('#jump').onclick=()=>seek(first);
 $('#press').onclick=()=>{mode=0;seek(index)};$('#hold').onclick=()=>{mode=1;seek(index)};
 draw();return pause;
}

// Width of visible goal from a central shot at 14 m. Blockers are projected onto the goal line.
function geometry(gk,cb){
 const areas=[[gk,2,1],[cb,7,.4]].map(([x,y,w])=>[Math.max(-3.66,(x-w)*14/(14-y)),Math.min(3.66,(x+w)*14/(14-y))]).filter(([a,b])=>a<b).sort((a,b)=>a[0]-b[0]);
 let cursor=-3.66,open=[];
 for(const [a,b] of areas){if(a>cursor)open.push([cursor,a]);cursor=Math.max(cursor,b)}
 if(cursor<3.66)open.push([cursor,3.66]);
 return {open,width:open.reduce((sum,[a,b])=>sum+b-a,0)};
}
function xgLab(){
 const lab=$('#lab');
 const cases=[
  {g:-2,d:-1,name:t('Goleiro 2 m à esquerda','Keeper 2 m left'),scores:[.24,.09]},
  {g:0,d:-3,name:t('Zagueiro 2 m à esquerda','Defender 2 m left'),scores:[.11,.26]},
  {g:1,d:-1,name:t('Goleiro 1 m à direita','Keeper 1 m right'),scores:[.13,.41]}
 ];
 let scenario=0,model=0,original=false;
 lab.innerHTML='<p>'+t('Mude a posição de um jogador. Compare o xG antes e depois e veja como o LLM avaliaria a reação de cada modelo.','Move one player. Compare xG before and after, then see how an LLM might judge each model’s response.')+'</p><div class="experiment"><div class="switches choices">'+cases.map((c,i)=>cmdButton('case'+i,c.name)).join('')+'</div><div class="labgrid"><div><svg viewBox="0 0 480 360" id="shot" role="img" aria-label="'+t('Chute visto de cima e faixas livres do gol','Shot from above with visible parts of goal')+'"></svg><div class="switches pairpick">'+cmdButton('original',t('Original','Original'))+cmdButton('changed',t('Após mudança','After change'))+'</div><div class="key">'+t('Verde · gol livre &nbsp; Amarelo · goleiro &nbsp; Roxo · zagueiro','Green · open goal &nbsp; Yellow · keeper &nbsp; Purple · defender')+'</div></div><div class="explain"><div class="kicker">'+t('xG e vereditos simulados','Simulated xG and verdicts')+'</div><div class="stats" id="geometry"></div><div class="switches">'+cmdButton('cat','CatBoost')+cmdButton('transformer','Transformer')+'</div><div id="score" class="stats"></div><div id="verdict" aria-live="polite"></div></div></div></div><details><summary>'+t('De onde vêm os números?','Where do the numbers come from?')+'</summary><p>'+t('O chute está a 14 m de um gol de 7,32 m. Projeto sobre a linha de gol duas barreiras, uma de 2 m a 2 m da linha e outra de 0,8 m a 7 m. Desconto as regiões cobertas sem contar a sobreposição duas vezes. A largura livre é calculada em tempo real. Os valores de xG e os pareceres são exemplos escritos para esta demonstração. Nenhum modelo é executado no navegador.','The shot is 14 m from a 7.32 m goal. Two blockers, 2 m wide at 2 m from the line and 0.8 m wide at 7 m, are projected onto the goal line. Overlapping areas count only once. The open width is calculated live. The xG values and verdicts are illustrative examples written for this demo. No model runs in the browser.')+'</p></details>';
 const baseline=geometry(0,-1);
 function draw(){
   const c=cases[scenario],after=geometry(c.g,c.d),current=original?baseline:after;
   const X=x=>240+20*x;
   const slot=(x,y,width,color)=>'<rect x="'+(X(x)-width/2)+'" y="'+(y-6)+'" width="'+width+'" height="12" rx="5" fill="'+color+'"/>';
   let svg='<defs><pattern id="grass" width="480" height="80" patternUnits="userSpaceOnUse"><rect width="480" height="80" fill="#0a2c35"/><rect width="480" height="40" fill="#0d333e"/></pattern></defs><rect width="480" height="360" fill="url(#grass)"/><path d="M0 46H480M57 46V156H423V46M167 46V21H313V46" fill="none" stroke="#669796" stroke-width="2"/>'+
    '<path d="M166.8 46 L240 326 L313.2 46Z" fill="#74829b44" stroke="#c6dada" stroke-width="1.5"/>';
   for(const [a,b] of current.open){
    svg+='<path d="M'+X(a)+' 46 L240 326 L'+X(b)+' 46Z" fill="#4bf0bc69"/>'+line(X(a),46,X(b),46,aqua,7);
   }
   const moved=scenario===1;
   if(!original){
    const x=moved?-1:0,y=moved?186:86,z=moved?c.d:c.g;
    svg+=circle(X(x),y,13,'none','#ffffff88')+line(X(x),y,X(z),y,'white',2,'4 4');
   }
   const g=original?0:c.g,d=original?-1:c.d;
   svg+=slot(g,86,40,amber)+circle(X(g),86,10,amber)+slot(d,186,16,violet)+circle(X(d),186,9,violet)+
    circle(240,326,9,'white','#060e19')+label(334,331,t('Chute · 14 m','Shot · 14 m'),'white',18)+
    label(393,92,t('Goleiro','Keeper'),amber,18)+label(393,192,t('Zagueiro','Defender'),violet,18)+label(240,37,number(current.width,2)+' m',aqua,16);
   $('#shot').innerHTML=svg;
   cases.forEach((v,i)=>$('#case'+i).setAttribute('aria-pressed',i===scenario));
   $('#original').setAttribute('aria-pressed',original);$('#changed').setAttribute('aria-pressed',!original);
   $('#cat').setAttribute('aria-pressed',model===0);$('#transformer').setAttribute('aria-pressed',model===1);
   $('#geometry').innerHTML=stat(t('Gol livre antes','Open before'),number(baseline.width,2)+' m')+stat(t('Depois','After'),number(after.width,2)+' m');
   const value=c.scores[model],delta=Math.round((value-.13)*100);
   $('#score').innerHTML=stat(t('xG inicial','Initial xG'),number(.13,2))+stat(t('Novo xG','New xG'),number(value,2))+
    stat(t('Variação','Change'),(delta>0?'+':'')+delta+' pp');
   const words=[
    [t('O goleiro passa a cobrir parte da faixa que o zagueiro já bloqueava. Sobra mais gol à direita. O aumento do xG é coerente com essa abertura.','The keeper now covers much of the area already blocked by the defender. More of the goal opens on the right. An increase in xG fits this change.'),t('O goleiro e o zagueiro agora cobrem parte da mesma faixa. O atacante vê mais gol, mas a estimativa caiu. Vale revisar a resposta do modelo.','The keeper and defender now cover some of the same space. The shooter can see more goal, yet the estimate falls. This response deserves review.')],
    [t('O zagueiro sai do cone de chute e o goleiro fica no mesmo lugar. Há mais espaço para finalizar, mas o xG diminui. A direção é inesperada.','The defender leaves the shooting cone and the keeper stays put. There is more space to shoot, yet xG falls. The direction is unexpected.'),t('O zagueiro sai da trajetória e libera uma parte do gol à esquerda. A estimativa sobe na direção esperada.','The defender moves out of the shot path, opening part of the left side. The estimate rises in the expected direction.')],
    [t('O espaço livre muda de lugar, mas a largura total é a mesma. Manter a estimativa é compatível com essa geometria simplificada.','The open space shifts, but total width stays the same. An unchanged estimate is consistent with this simplified geometry.'),t('A largura livre é a mesma, mas o xG mais que triplica. A posição do espaço pode importar. Só a largura não explica uma mudança tão grande.','Open width stays the same, but xG more than triples. The location of the gap may matter. Width alone cannot explain such a large change.')]
   ];
   const verdict=[[0,1],[1,0],[0,2]][scenario][model];
   $('#verdict').innerHTML='<strong style="color:'+ [aqua,'#ffa18c',amber][verdict]+'">'+[t('Plausível','Plausible'),t('Implausível','Implausible'),t('Incerto','Uncertain')][verdict]+'</strong><p>'+words[scenario][model]+'</p>';
 }
 cases.forEach((c,i)=>$('#case'+i).onclick=()=>{scenario=i;original=false;draw()});
 $('#original').onclick=()=>{original=true;draw()};$('#changed').onclick=()=>{original=false;draw()};
 $('#cat').onclick=()=>{model=0;draw()};$('#transformer').onclick=()=>{model=1;draw()};
 draw();return ()=>{};
}
