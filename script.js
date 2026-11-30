const skills = {
  python: {category:'PROGRAMMING',title:'From ideas to logic.',description:'Python is part of my technical foundation. Programming connects with my interest in AI through breaking down problems, thinking logically and turning ideas into code.',lines:['curiosity = True','while curiosity:','  learn() → build() → improve()'],tag:'Python'},
  data: {category:'DATA & ANALYSIS',title:'Making sense of information.',description:'SQL and R are part of my skill set. With my background in Information Science, I am interested in turning data into insights and making information useful for people and organisations.',lines:['data → structure','structure → analysis','analysis → new questions'],tag:'SQL · R'},
  web: {category:'WEB TECHNOLOGIES',title:'Code you can see.',description:'My technical foundation includes JavaScript, HTML and CSS. Web technologies bring structure, design and interaction together, making technology tangible for the user.',lines:['HTML → structure','CSS → design','JavaScript → interaction'],tag:'JavaScript · HTML · CSS'}
};
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectSkill(tab){
  const skill = skills[tab.dataset.skill];
  tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});
  document.getElementById('skill-panel').setAttribute('aria-labelledby',tab.id);
  for(const key of ['category','title','description','tag']) document.getElementById('skill-'+key).textContent=skill[key];
  ['one','two','three'].forEach((n,i)=>{document.getElementById('code-line-'+n).textContent=skill.lines[i];});
}
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>selectSkill(tab));
  tab.addEventListener('keydown',event=>{
    let next;
    if(event.key==='ArrowDown')next=(index+1)%tabs.length;
    if(event.key==='ArrowUp')next=(index-1+tabs.length)%tabs.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=tabs.length-1;
    if(next!==undefined){event.preventDefault();tabs[next].focus();selectSkill(tabs[next]);}
  });
});
const toggle=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');});
navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('open')){closeMenu();toggle.focus();}});
document.querySelector('#copy-email').addEventListener('click',async()=>{
  const status=document.querySelector('#copy-status');
  try{await navigator.clipboard.writeText('mert.cincil9@gmail.com');status.textContent='Email address copied.';}
  catch{status.textContent='Copying is unavailable here. Click the email address to send a message.';}
});
document.getElementById('year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('js-motion');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
