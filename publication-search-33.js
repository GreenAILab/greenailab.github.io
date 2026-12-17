'use strict';
(() => {
 const panel=document.querySelector('#pub-tools');
 if(!panel) return;
 const q=panel.querySelector('#pub-title-search'), type=panel.querySelector('#pub-type'), author=panel.querySelector('#pub-author'), count=panel.querySelector('#pub-count'), linkbox=panel.querySelector('#pub-linkbox'), link=panel.querySelector('#pub-link'), shareStatus=panel.querySelector('#pub-share-status');
 const clean = s => s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const list = [...document.querySelectorAll('.archive-year')].map(section=>({
  section, jump:document.querySelector('.pub-years a[href="#'+section.id+'"]'),
  rows:[...section.querySelectorAll('li[data-kind]')].map(el=>({el, query:clean(el.querySelector('h3').textContent+' '+(el.dataset.keywords||'')+' '+[...el.querySelectorAll('p')].map(p=>p.textContent).join(' '))}))
 }));
 const allowed=(select, value)=>[...select.options].some(o=>o.value===value);
 function readURL() {
  const params=new URLSearchParams(location.search);
  author.value=allowed(author,params.get('author'))?params.get('author'):'all';
  type.value=allowed(type,params.get('type'))?params.get('type'):'all';
  q.value=(params.get('q')||'').slice(0,160);
 }
 function urlForFilters(forShare=false) {
  const url=new URL(location.href);
  for(const [k,v] of [['author',author.value==='all'?'':author.value],['type',type.value==='all'?'':type.value],['q',q.value.trim()]])
   if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
  if(forShare){url.hash='archive';url.searchParams.delete('edition');}
  return url;
 }
 function sync() {
  const next=urlForFilters();
  if(next.href!==location.href)history.replaceState(null,'',next.href);
  if(!linkbox.hidden)link.value=urlForFilters(true).href;
  shareStatus.textContent='';
 }
 let deferred;
 function render() {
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
 function apply(){clearTimeout(deferred);render();sync();}
 function choose(who) {q.value='';type.value='all';author.value=who;apply();}
 for(const a of document.querySelectorAll('[data-bib-author]')) a.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  history.pushState(null,'',a.href);
  choose(a.dataset.bibAuthor);
  document.getElementById('archive').scrollIntoView();
  requestAnimationFrame(()=>q.focus({preventScroll:true}));
 });
 q.maxLength=160;
 q.addEventListener('input',()=>{render();clearTimeout(deferred);deferred=setTimeout(sync,240);});
 for(const el of [type,author])el.addEventListener('change',apply);
 panel.addEventListener('submit',e=>{e.preventDefault();apply();});
 panel.addEventListener('reset',e=>{e.preventDefault();choose('all');});
 panel.querySelector('#pub-share').addEventListener('click',async ()=>{
  clearTimeout(deferred);sync();
  const url=urlForFilters(true).href;
  try {
   if(!navigator.clipboard)throw Error('Clipboard unavailable');
   await navigator.clipboard.writeText(url);
   shareStatus.textContent='Search link copied.';
  } catch {
   linkbox.hidden=false;link.value=url;link.focus();link.select();
   shareStatus.textContent='Copy the link in the field above.';
  }
 });
 document.querySelector('.archive-intro a[href="#working-materials"]')?.addEventListener('click',()=>choose('all'));
 for(const a of document.querySelectorAll('.bib26-start a[href^="#"]'))a.addEventListener('click',()=>{
  choose('all');
  const record=document.getElementById(a.hash.slice(1));
  if(record)requestAnimationFrame(()=>record.focus({preventScroll:true}));
 });
 window.addEventListener('popstate',()=>{clearTimeout(deferred);readURL();render();});
 readURL();render();panel.hidden=false;
})();
