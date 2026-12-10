/** One week of the 12-week Data Engineering roadmap. */
import { deWeeks } from '../../../content/index.js';
import { state, getWeekProgress, saveState } from '../core/state.js';
import { rerender } from '../core/router.js';
import { registerActions } from '../core/actions.js';
import { highlightCode } from '../lib/highlight.js';
import { renderNewsletter } from '../components/newsletter.js';
import { showToast } from '../components/toast.js';

export function renderWeek(week) {
  const idx = deWeeks.findIndex((w) => w.id === week.id);
  const prev = idx > 0 ? deWeeks[idx - 1] : null;
  const next = idx < deWeeks.length - 1 ? deWeeks[idx + 1] : null;
  const wp = getWeekProgress(week);

  return `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.65rem; margin-bottom:0.75rem;">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <span class="badge indigo">Month ${week.month}</span>
            <span class="badge cyan">Week ${week.num} of 12</span>
            <span class="badge ${wp.complete ? 'green' : 'amber'}">${wp.complete ? '✓ Completed' : `${wp.done}/${wp.total} DoD Checked`}</span>
          </div>
          <button class="btn-secondary" data-action="toggle-week-dod" data-week="${week.id}">
            ${wp.complete ? 'Unmark Week' : '✓ Mark Week Complete'}
          </button>
        </div>

        <h1 class="page-title">${week.title}</h1>
        <p class="page-subtitle">${week.tagline}</p>

        <!-- 1. The Problem It Solves -->
        <h2 class="section-heading" id="problem"><span class="sec-num">1</span> The Problem It Solves</h2>
        <div class="callout">
          <span class="callout-title">Engineering Intuition</span>
          ${week.problem}
        </div>

        <!-- 2. Under the Hood -->
        <h2 class="section-heading" id="under-the-hood"><span class="sec-num">2</span> Under the Hood</h2>
        <div class="card">
          <ul style="margin:0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.65rem; font-size:0.93rem;">
            ${week.underTheHood.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>

        ${
          week.diagramSvg
            ? `
          <div class="diagram-box">
            ${week.diagramSvg}
            <div class="diagram-caption">${week.diagramCaption}</div>
          </div>
        `
            : ''
        }

        ${
          week.extraTable
            ? `
          <div class="table-wrap">
            <table>
              <thead><tr>${week.extraTable.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>
                ${week.extraTable.rows.map((r) => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<strong>${c}</strong>` : c}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        `
            : ''
        }

        <!-- 3. Production Code and Patterns -->
        <h2 class="section-heading" id="production-code"><span class="sec-num">3</span> Production Code &amp; Patterns</h2>
        <div class="code-block">
          <div class="code-header">
            <span>${week.codeTitle} (${week.codeLang.toUpperCase()})</span>
            <button class="copy-btn" data-action="copy-code">Copy</button>
          </div>
          <pre><code>${highlightCode(week.code, week.codeLang)}</code></pre>
        </div>

        <!-- 4. Common Pitfalls & Trade-offs -->
        <h2 class="section-heading" id="pitfalls"><span class="sec-num">4</span> Common Pitfalls &amp; Trade-offs</h2>
        <div class="grid-2">
          ${week.pitfalls
            .map(
              (pt) => `
            <div class="pitfall-card">
              <div class="pitfall-tag">${pt.tag}</div>
              <p>${pt.text}</p>
            </div>
          `
            )
            .join('')}
        </div>

        <!-- 5. Interview Corner -->
        <h2 class="section-heading" id="interview-corner"><span class="sec-num">5</span> Interview Corner</h2>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-top:0;">Click any scenario question to reveal a concise, senior-level answer.</p>
        <div class="qa-list">
          ${week.qa
            .map(
              (item, i) => `
            <div class="qa-card">
              <button class="qa-q" data-action="toggle-qa">
                <span>Q${i + 1}. ${item.q}</span>
                <span class="qa-icon">+</span>
              </button>
              <div class="qa-a">${item.a}</div>
            </div>
          `
            )
            .join('')}
        </div>

        <!-- 6. Hands-on Exercise & Definition of Done -->
        <h2 class="section-heading" id="hands-on"><span class="sec-num">6</span> Hands-on Exercise &amp; Definition of Done</h2>
        <div class="callout tip">
          <span class="callout-title">Weekly Lab Deliverable — ${week.guideTitle}</span>
          ${week.exercise}
        </div>
        <div class="dod-list">
          ${week.dod
            .map((d, i) => {
              const key = `${week.id}-dod-${i}`;
              const checked = !!state.dodChecked[key];
              return `
              <label class="dod-item ${checked ? 'checked' : ''}">
                <input type="checkbox" ${checked ? 'checked' : ''} data-change="toggle-dod" data-key="${key}" />
                <span style="font-size:0.9rem;">${d}</span>
              </label>
            `;
            })
            .join('')}
        </div>

        <!-- 7. References -->
        <h2 class="section-heading" id="references"><span class="sec-num">7</span> Official References</h2>
        <div class="card">
          <ul style="margin:0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.4rem; font-size:0.9rem;">
            ${week.refs.map((r) => `<li><a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.label} ↗</a></li>`).join('')}
          </ul>
        </div>

        <!-- Prev / Next Pager -->
        <div class="pager">
          ${prev ? `<a class="pager-btn" href="#${prev.id}" data-action="navigate" data-view="${prev.id}"><span class="pager-label">← Previous Week</span><span class="pager-title">Week ${prev.num}: ${prev.shortTitle}</span></a>` : `<div></div>`}
          ${next ? `<a class="pager-btn next" href="#${next.id}" data-action="navigate" data-view="${next.id}"><span class="pager-label">Next Week →</span><span class="pager-title">Week ${next.num}: ${next.shortTitle}</span></a>` : `<a class="pager-btn next" href="#job-os" data-action="navigate" data-view="job-os"><span class="pager-label">Next Step →</span><span class="pager-title">Job Search OS &amp; Tracker</span></a>`}
        </div>

        ${renderNewsletter()}
      `;
}

registerActions({
  'toggle-dod': (el) => {
    state.dodChecked[el.dataset.key] = !state.dodChecked[el.dataset.key];
    saveState();
    rerender();
  },

  'toggle-week-dod': (el) => {
    const week = deWeeks.find((w) => w.id === el.dataset.week);
    if (!week) return;
    const target = !getWeekProgress(week).complete;
    week.dod.forEach((_, idx) => {
      state.dodChecked[`${week.id}-dod-${idx}`] = target;
    });
    saveState();
    showToast(target ? `Week ${week.num} marked complete!` : `Week ${week.num} unmarked`);
    rerender();
  },
});
