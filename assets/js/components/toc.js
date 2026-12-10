/** Right-hand "On this page" list (with scroll-spy) and the overall-progress widget. */
import { $, $$, escapeHtml } from '../lib/dom.js';
import { getOverallProgress } from '../core/state.js';

let headings = [];
let links = [];
let ticking = false;

const SPY_OFFSET = 96; // fixed top bar + breathing room

function updateActive() {
  ticking = false;
  let current = null;
  for (const h of headings) {
    if (h.getBoundingClientRect().top - SPY_OFFSET <= 0) current = h;
    else break;
  }
  links.forEach((a) => {
    const on = current !== null && a.dataset.target === current.id;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

window.addEventListener(
  'scroll',
  () => {
    if (ticking || !headings.length) return;
    ticking = true;
    requestAnimationFrame(updateActive);
  },
  { passive: true }
);

export function buildToc() {
  headings = $$('#contentArea h2.section-heading');
  const list = $('#tocList');

  if (!headings.length) {
    links = [];
    list.innerHTML = '<li style="font-size:0.78rem; color:var(--text-muted);">Overview page</li>';
    return;
  }

  list.innerHTML = headings
    .map((h) => {
      const id = h.id || h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      h.id = id;
      const text = h.textContent.replace(/^\d+\s*/, '').trim();
      return `<li><a class="toc-link" href="#${id}" data-action="scroll-to" data-target="${id}">${escapeHtml(text)}</a></li>`;
    })
    .join('');
  links = $$('.toc-link', list);
  updateActive();
}

export function updateProgressWidget() {
  const p = getOverallProgress();
  const txt = document.getElementById('tocProgressText');
  const fill = document.getElementById('tocProgressFill');
  const bar = fill?.parentElement;
  if (txt) txt.textContent = `${p.done} of ${p.total} milestones completed (${p.pct}%)`;
  if (fill) fill.style.width = `${p.pct}%`;
  if (bar) {
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-label', 'Overall progress');
    bar.setAttribute('aria-valuenow', String(p.pct));
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
  }
}
