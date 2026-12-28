const $=q=>document.querySelector(q);
const glyphs={
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 12h8M8 16h6"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.1.79-.25.79-.56v-2.18c-3.24.7-3.92-1.37-3.92-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.06-.73.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.39.97.1-.75.41-1.27.74-1.56-2.58-.29-5.3-1.29-5.3-5.74 0-1.27.46-2.31 1.2-3.12-.12-.29-.52-1.47.11-3.07 0 0 .98-.32 3.2 1.19A11.2 11.2 0 0 1 12 6.26c.99 0 1.98.13 2.9.39 2.21-1.51 3.2-1.19 3.2-1.19.63 1.6.23 2.78.11 3.07.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.21c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5Zm2 8V19h3V9.5Zm1.5-5A1.75 1.75 0 1 0 6.5 8a1.75 1.75 0 0 0 0-3.5ZM10 9.5V19h3v-4.8c0-2.8 3.2-2.9 3.2 0V19h3.1v-5.7c0-4.4-4.3-5.1-6.3-2.7V9.5Z" fill-rule="evenodd"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
};
const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+glyphs[k]+'</svg>';
const ext=(url,label,cls='link')=>'<a target="_blank" rel="noopener noreferrer" class="'+cls+'" href="'+url+'">'+label+'</a>';
const social=ext(gh,icon('github')+'GitHub','social')+ext(linkedin,icon('linkedin')+'LinkedIn','social');
let en=Number(new URLSearchParams(location.search).get('lang')==='en'),filter='all';
const t=(a,b)=>en?b:a;
const navItems={home:['Início','Home'],projects:['Projetos','Projects'],research:['Publicações','Papers'],blog:['Blog','Blog'],about:['Sobre','About']};
const cats={all:['Todos','All'],football:['Futebol','Football'],data:['Dados','Data'],apps:['Apps','Apps']};
const dialog=$('dialog');
const bio=[
 ['Sou Gabriel Valadão Meira, de Belo Horizonte. Entrei na ciência de dados querendo entender melhor o futebol. No Atlético Mineiro, trabalhei com analistas para transformar dados de partidas em ferramentas de avaliação de desempenho e recrutamento.','I’m Gabriel Valadão Meira, based in Belo Horizonte, Brazil. Football drew me to data science. At Atlético Mineiro, I worked with analysts to turn match data into tools for performance analysis and recruitment.'],
 ['Hoje trabalho com agentes de IA na Dell Technologies. No SALab da UFMG, estudo como reconhecer jogadores pelo movimento e participo da organização do FAME, encontro que aproxima pesquisadores e profissionais do futebol.','Today I work on AI agents at Dell Technologies. At UFMG’s Sports Analytics Lab, I study how to recognise players by their movement and help organise FAME, an event that brings football practitioners and researchers together.']
];
const when=p=>p.date?' · '+new Date(p.date+'T12:00').toLocaleDateString(t('pt-BR','en-GB'),{day:'numeric',month:'short',year:'numeric'}):'';
const para=p=>p.map(x=>'<p>'+x[en]+'</p>').join('');
const journey=()=>'<div class="timeline">'+timeline.map(([d,n,r])=>'<div><div class="kicker">'+d[en]+'</div><strong>'+ n+'</strong><span>'+r[en]+'</span></div>').join('')+'</div>';
function render(){
 document.documentElement.lang=t('pt-BR','en');
 $('#nav').innerHTML=Object.entries(navItems).map(([k,v])=>'<a href="#'+k+'">'+v[en]+'</a>').join('');
 $('#language').innerHTML=icon('globe')+t('PT <small>/ EN</small>','EN <small>/ PT</small>');
 $('#language').setAttribute('aria-label',t('Switch to English','Mudar para português'));
 $('.contact').innerHTML=icon('mail')+t('Contato','Contact');
 $('.location').innerHTML=icon('pin')+t('Belo Horizonte, Brasil','Belo Horizonte, Brazil');
 $('.hero h2').textContent=t('Cientista de dados e pesquisador','Data scientist and researcher');
 $('.hero p').textContent=t('Trabalho com IA na Dell. No mestrado em Ciência da Computação da UFMG, estudo como identificar jogadores de futebol pelo jeito de se movimentar.','I build AI systems at Dell and study how football players move on the pitch as part of my master’s in Computer Science at UFMG.');
 $('.hero .links').innerHTML='<a class="btn" href="#cv">'+icon('doc')+t('Currículo','Résumé')+'</a>'+social;
 $('#projects h2').textContent=t('Projetos','Projects');
 $('.filters').setAttribute('aria-label',t('Filtrar por área','Filter by field'));
 $('.filters').innerHTML=Object.entries(cats).map(([k,v])=>'<button data-cat="'+k+'">'+v[en]+'</button>').join('');
 cards();
 $('#research h2').textContent=t('Publicações','Papers');
 $('.papers').innerHTML=papers.map(([conf,name,info,url,authors])=>ext(url,'<span class="kicker">'+conf+'</span><div><h3>'+name+'</h3><p>'+info[en]+'</p>'+(authors?'<p class="authors">'+authors+'</p>':'')+'</div><span class="link">'+icon('doc')+'PDF</span>','paper')).join('');
 $('.posts').innerHTML=posts.map(p=>'<a class="post" href="#blog/'+p.id+'"><span class="kicker">'+p.topic[en]+when(p)+'</span><h3>'+p.title[en]+'</h3><p>'+p.summary[en]+'</p><span class="link">'+t('Ler artigo','Read post')+'</span></a>').join('');
 $('#about').innerHTML='<div><h2>'+t('Sobre mim','About me')+'</h2>'+para(bio)+'<a class="link" href="#cv">'+icon('doc')+t('Ver currículo','View résumé')+'</a></div>'+journey();
 $('footer').innerHTML='<div><h2>'+t('Vamos conversar?','Get in touch')+'</h2><a class="link" href="mailto:'+email+'">'+email+'</a></div><div class="links">'+social+'</div>';
 $('#close').innerHTML=icon('close');$('#close').setAttribute('aria-label',t('Fechar','Close'));
 menu(false);highlight();
}
const cache={};
function cards(){
 document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===filter));
 const shown=projects.filter(p=>filter==='all'||p.cat.includes(filter));
 $('.grid').classList.toggle('lead',shown.length%3===1);
 $('.grid').innerHTML=shown.map(p=>'<a href="#project/'+p.id+'" class="card">'+(cache[p.id]??=artwork(p.id))+(['pressure','xg-judge'].includes(p.id)?'<span class="go-lab">'+t('Demo interativa','Interactive demo')+'</span>':'')+'<div class="copy"><h3>'+p.title[en]+'</h3><p>'+p.summary[en]+'</p><div class="tags">'+p.tags.map(a=>'<span>'+a+'</span>').join('')+'</div></div></a>').join('');
}
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('#burger').setAttribute('aria-expanded',open);
 $('#burger').setAttribute('aria-label',open?t('Fechar menu','Close menu'):t('Abrir menu','Open menu'));
 $('#burger').innerHTML=icon(open?'close':'menu');
}
function highlight(){
 let id='home';
 for(const key of Object.keys(navItems))if($('#'+key).getBoundingClientRect().top<=145)id=key;
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)id='about';
 document.querySelectorAll('nav a').forEach(a=>{let current=a.hash==='#'+id;a.classList.toggle('active',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
let stopLab=()=>{};
function detail(){
 stopLab();stopLab=()=>{};
 const [kind,id]=location.hash.slice(1).split('/');
 const item=(kind==='project'?projects:kind==='blog'?posts:[]).find(i=>i.id===id);
 const cv=kind==='cv';
 if(!item&&!cv){if(dialog.open)dialog.close();document.title='Gabriel Valadão Meira | Data Science & Football Analytics';return}
 const heading=cv?'Gabriel Valadão Meira':item.title[en];
 let kicker=cv?t('Currículo','Résumé'):kind==='blog'?'Blog · '+item.topic[en]+when(item):item.tags.join(' · ');
 let content='<span class="kicker">'+kicker+'</span><h2 id="title">'+heading+'</h2>';
 if(cv){
 content+='<p>'+$('.hero h2').textContent+' · Belo Horizonte, '+t('Brasil','Brazil')+'<br>'+email+'</p>'+para(bio)+journey()+'<h3>'+t('Competências','Skills')+'</h3><p>Python · SQL · Git · Snowflake · Machine learning · Metabase · Tableau · Power BI</p><h3>'+t('Idiomas','Languages')+'</h3><p>'+t('Português nativo · Inglês C1 · Espanhol intermediário','Native Portuguese · English C1 · Intermediate Spanish')+'</p><div class="links"><button class="btn" id="print">'+t('Imprimir ou salvar PDF','Print or save PDF')+'</button>'+social+'</div>';
 }else{
 const interactive=kind==='project'&&['pressure','xg-judge'].includes(id);
 if(interactive)content+='<div id="lab"></div>';
 else if(kind==='project')content+=artwork(id).replaceAll('id="'+id,'id="detail-'+id).replaceAll('url(#'+id,'url(#detail-'+id);
 content+=para(item.body);
 if(item.team)content+='<p class="authors"><strong>'+t('Equipe','Team')+'</strong> · '+item.team+'</p>';

 content+='<div class="links">';
 if(item.repo)content+=ext(item.repo.includes('/')?'https://github.com/'+item.repo:gh+'/'+item.repo,icon('github')+t('Ver no GitHub','View on GitHub'),'btn');
 if(item.related)content+='<a class="btn" href="#project/'+item.related+'">'+t('Ver projeto','View project')+'</a>';
 if(Number.isInteger(item.paper))content+=ext(papers[item.paper][3],icon('doc')+t('Ler paper','Read paper'),'btn');
 let blog=posts.find(a=>a.related===id);
 if(blog)content+='<a href="#blog/'+blog.id+'" class="link accent">'+t('Ler no blog','Read blog post')+'</a>';
 content+='</div>';
 }
 $('article').innerHTML=content;document.title=heading+' | Gabriel Valadão Meira';
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('#close').focus({preventScroll:true});
 if(cv)$('#print').onclick=()=>window.print();
 dialog.classList.toggle('wide',!!$('#lab'));
 if($('#lab'))stopLab=id==='pressure'?pressureLab():xgLab();
}
function dismiss(){
 const type=location.hash.split('/')[0];
 const anchor=type==='#project'?'projects':type==='#blog'?'blog':'home';
 history.replaceState(null,'',location.pathname+location.search+'#'+anchor);
 detail();
}
$('#close').onclick=dismiss;
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
$('.filters').onclick=e=>{if(e.target.dataset.cat){filter=e.target.dataset.cat;cards()}};
$('#language').onclick=()=>{en=1-en;history.replaceState(null,'',location.pathname+(en?'?lang=en':'')+location.hash);render();detail()};
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger')&&$('#nav').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
window.addEventListener('hashchange',detail);
window.addEventListener('scroll',highlight,{passive:true});
render();detail();

