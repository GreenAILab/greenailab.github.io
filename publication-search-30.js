'use strict';
(() => {
 const panel=document.querySelector('#pub-tools');
 if(!panel) return;
 const q=panel.querySelector('#pub-title-search'), type=panel.querySelector('#pub-type'), author=panel.querySelector('#pub-author'), count=panel.querySelector('#pub-count');
 const views=new Set(['all','hao','marcos','joint']);
 const initial=new URLSearchParams(location.search).get('author');
 if(views.has(initial)) author.value=initial;
 const clean = s => s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const list = [...document.querySelectorAll('.archive-year')].map(section=>({
  section, jump:document.querySelector('.pub-years a[href="#'+section.id+'"]'),
  rows:[...section.querySelectorAll('li[data-kind]')].map(el=>({el, query:clean(el.querySelector('h3').textContent+' '+(el.dataset.keywords||'')+' '+[...el.querySelectorAll('p')].map(p=>p.textContent).join(' '))}))
 }));
 function render(){
  const words=clean(q.value).split(/\s+/).filter(Boolean);
  let total=0;
  for(const {section,jump,rows} of list){
   let n=0;
   for(const {el,query} of rows){
    const who=el.dataset.team;
    const matchAuthor=author.value==='all'||who===author.value||(who==='joint'&&['hao','marcos'].includes(author.value));
    const yes=matchAuthor&&(type.value==='all'||type.value===el.dataset.kind)&&words.every(part=>query.includes(part));
    el.hidden=!yes;
    n+=Number(yes);
   }
   section.hidden=n===0;
   if(jump)jump.hidden=n===0;
   total+=n;
  }
  count.textContent=total===0?'No matching records':total+(total===1?' record':' records');
 }
 for(const a of document.querySelectorAll('[data-bib-author]')) a.addEventListener('click',()=>{
  q.value=''; type.value='all'; author.value=a.dataset.bibAuthor;render();
  requestAnimationFrame(()=>q.focus({preventScroll:true}));
 });
 q.addEventListener('input',render);
 for(const el of [type,author])el.addEventListener('change',render);
 panel.addEventListener('submit',e=>{e.preventDefault();render();});
 panel.addEventListener('reset',e=>{e.preventDefault();q.value='';type.value='all';author.value='all';render();});
 for(const a of document.querySelectorAll('.bib26-start a[href^="#"]'))a.addEventListener('click',()=>{
  q.value=''; type.value='all'; author.value='all';render();
  const record=document.getElementById(a.hash.slice(1));
  if(record)requestAnimationFrame(()=>record.focus({preventScroll:true}));
 });
 render();panel.hidden=false;
})();
