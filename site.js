'use strict';
const filter = document.querySelector('#publication-filter');
if (filter) {
  const papers = [...document.querySelectorAll('.paper-list [data-topic]')];
  const buttons = [...filter.querySelectorAll('button[data-filter]')];
  const status = document.querySelector('#publication-count');
  filter.hidden = false;
  filter.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button || !buttons.includes(button)) return;
    const topic = button.dataset.filter;
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    papers.forEach((paper) => { paper.hidden = topic !== 'all' && paper.dataset.topic !== topic; });
    const count = papers.filter((paper) => !paper.hidden).length;
    status.textContent = count + (count === 1 ? ' publication shown.' : ' publications shown.');
  });
}
