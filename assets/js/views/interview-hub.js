/** Master Q&A bank across all 12 weeks. */
import { deWeeks, stats } from '../../../content/index.js';
import { state } from '../core/state.js';
import { rerender } from '../core/router.js';
import { registerActions } from '../core/actions.js';
import { renderNewsletter } from '../components/newsletter.js';

export function renderInterviewHub() {
  const f = state.interviewFilter;
  const filteredWeeks = f === 'all' ? deWeeks : deWeeks.filter((w) => w.id === f);
  const totalQ = filteredWeeks.reduce((acc, w) => acc + w.qa.length, 0);

  return `
        <h1 class="page-title">Interview Corner — Master Q&amp;A Bank</h1>
        <p class="page-subtitle">${stats.interviewQuestions} scenario-based Senior Data Engineering interview questions across all ${stats.deWeeks} weeks. Filter by topic and test yourself aloud before revealing the answer.</p>

        <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:1.25rem;">
          <button class="btn-secondary ${f === 'all' ? 'active' : ''}" style="${f === 'all' ? 'background:var(--accent-strong); color:#fff; border-color:var(--accent-strong);' : ''}" data-action="set-interview-filter" data-filter="all">All ${stats.deWeeks} Weeks (${stats.interviewQuestions})</button>
          ${deWeeks
            .map(
              (w) => `
            <button class="btn-secondary" style="padding:0.35rem 0.65rem; font-size:0.78rem; ${f === w.id ? 'background:var(--accent-strong); color:#fff; border-color:var(--accent-strong);' : ''}" data-action="set-interview-filter" data-filter="${w.id}">W${w.num}: ${w.shortTitle.split('&')[0].trim()}</button>
          `
            )
            .join('')}
        </div>

        <p style="font-size:0.84rem; color:var(--text-muted);">Showing <strong>${totalQ}</strong> scenario questions.</p>

        ${filteredWeeks
          .map(
            (w) => `
          <h2 class="section-heading" id="qa-${w.id}"><span class="sec-num">W${w.num}</span> ${w.shortTitle}</h2>
          <div class="qa-list">
            ${w.qa
              .map(
                (item, i) => `
              <div class="qa-card">
                <button class="qa-q" data-action="toggle-qa">
                  <span>${item.q}</span>
                  <span class="qa-icon">+</span>
                </button>
                <div class="qa-a">${item.a}</div>
              </div>
            `
              )
              .join('')}
          </div>
        `
          )
          .join('')}
        ${renderNewsletter()}
      `;
}

registerActions({
  'set-interview-filter': (el) => {
    state.interviewFilter = el.dataset.filter;
    rerender();
  },
});
