'use strict';
(() => {
  const panel = document.querySelector('#pub-tools');
  if (!panel) return;
  const input = panel.querySelector('#pub-title-search');
  const type = panel.querySelector('#pub-type');
  const count = panel.querySelector('#pub-count');
  const clean = s => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const years = [...document.querySelectorAll('.archive-year')].map(section => ({
    section,
    shortcut: document.querySelector('.pub-years a[href="#' + section.id + '"]'),
    records: [...section.querySelectorAll('li[data-kind]')].map(el => ({el, title:clean(el.querySelector('h3').textContent)})),
  }));
  function apply() {
    const words = clean(input.value).split(/\s+/).filter(Boolean);
    let total = 0;
    for (const {section, shortcut, records} of years) {
      let subtotal = 0;
      for (const {el, title} of records) {
        const match = (type.value === 'all' || type.value === el.dataset.kind) && words.every(word => title.includes(word));
        el.hidden = !match;
        subtotal += Number(match);
      }
      section.hidden = subtotal === 0;
      if (shortcut) shortcut.hidden = subtotal === 0;
      total += subtotal;
    }
    count.textContent = total === 0 ? 'No matching titles' : total + (total === 1 ? ' record' : ' records');
  }
  input.addEventListener('input', apply);
  type.addEventListener('change', apply);
  panel.addEventListener('submit', event => {event.preventDefault(); apply();});
  panel.addEventListener('reset', () => requestAnimationFrame(apply));
  for (const a of document.querySelectorAll('.pub-quick a')) a.addEventListener('click', () => {
    input.value = '';
    type.value = 'all';
    apply();
    const row = document.getElementById(a.hash.slice(1));
    if (row) requestAnimationFrame(() => row.focus({preventScroll:true}));
  });
  apply();
  panel.hidden = false;
})();
