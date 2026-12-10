/** One week of the 30-Day SQL Mastery course. */
import { sqlWeeks } from '../../../content/index.js';
import { escapeHtml } from '../lib/dom.js';
import { highlightCode } from '../lib/highlight.js';
import { renderNewsletter } from '../components/newsletter.js';

export function renderSqlWeek(sw) {
  const idx = sqlWeeks.findIndex((w) => w.id === sw.id);
  const prev = idx > 0 ? sqlWeeks[idx - 1] : null;
  const next = idx < sqlWeeks.length - 1 ? sqlWeeks[idx + 1] : null;

  return `
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem; margin-bottom:0.65rem;">
          <span class="badge cyan">30-Day SQL Mastery</span>
          <span class="badge indigo">PostgreSQL 14+</span>
          <span class="badge green">${sw.rangeLabel}</span>
        </div>
        <h1 class="page-title">${sw.title}</h1>
        <p class="page-subtitle">${sw.subtitle}</p>

        <div class="callout">
          <span class="callout-title">Key Ideas to Carry Through SQL Week ${sw.weekNum}</span>
          <ul style="margin:0.35rem 0 0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.35rem;">
            ${sw.carryIdeas.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>

        <!-- Sticky Day-by-Day Jump Pills -->
        <div class="day-pills" aria-label="Jump to day">
          ${sw.days.map((d) => `<button class="day-pill" data-action="scroll-to" data-target="sql-day-${d.day}">Day ${d.day}</button>`).join('')}
          <button class="day-pill" style="border-color:var(--amber); color:var(--amber);" data-action="scroll-to" data-target="sql-mistakes">Mistakes &amp; Practice</button>
        </div>

        <!-- Day Sections -->
        ${sw.days
          .map(
            (d) => `
          <section class="sql-day-section" id="sql-day-${d.day}">
            <div class="sql-day-header">
              <h2 class="section-heading" id="heading-day-${d.day}" style="margin:0; border:none; padding:0;">
                <span class="sec-num">D${d.day}</span> ${d.title.replace(/^Day \d+\s*[—-]\s*/, '')}
              </h2>
              <span class="badge indigo">${d.question}</span>
            </div>

            <div class="card" style="margin-top:0.75rem;">
              <ul style="margin:0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.5rem; font-size:0.91rem;">
                ${d.bullets.map((b) => `<li>${b}</li>`).join('')}
              </ul>
            </div>

            ${
              d.table
                ? `
              <div class="table-wrap">
                <table>
                  <thead><tr>${d.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                  <tbody>${d.table.rows.map((r) => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<strong>${c}</strong>` : c}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>
            `
                : ''
            }

            ${
              d.code
                ? `
              <div class="code-block">
                <div class="code-header">
                  <span>${d.codeTitle || `day${d.day}.sql`} (POSTGRESQL)</span>
                  <button class="copy-btn" data-action="copy-code">Copy</button>
                </div>
                <pre><code>${highlightCode(d.code, 'sql')}</code></pre>
              </div>
            `
                : ''
            }

            ${
              d.problem
                ? `
              <div class="problem-box">
                <div class="problem-box-title">
                  <span class="badge cyan">${d.problem.difficulty}</span>
                  <span>${d.problem.title}</span>
                </div>
                <p style="margin:0 0 0.65rem; font-size:0.89rem; color:var(--text-secondary);">${d.problem.prompt}</p>
                <div class="drawer-toggles">
                  <button class="drawer-toggle-btn" data-action="toggle-drawer" data-target="setup-d${d.day}">Show Setup SQL</button>
                  <button class="drawer-toggle-btn" data-action="toggle-drawer" data-target="sol-d${d.day}">Show Solution SQL</button>
                  <button class="drawer-toggle-btn" data-action="toggle-drawer" data-target="out-d${d.day}">Show Expected Output &amp; Reasoning</button>
                </div>

                <div class="drawer-panel" id="setup-d${d.day}">
                  <div class="code-block" style="margin:0.4rem 0 0;">
                    <div class="code-header">
                      <span>day${d.day}_setup.sql (Run on onecompiler.com/postgresql)</span>
                      <button class="copy-btn" data-action="copy-code">Copy</button>
                    </div>
                    <pre><code>${highlightCode(d.problem.setup, 'sql')}</code></pre>
                  </div>
                </div>

                <div class="drawer-panel" id="sol-d${d.day}">
                  <div class="code-block" style="margin:0.4rem 0 0;">
                    <div class="code-header">
                      <span>day${d.day}_solution.sql</span>
                      <button class="copy-btn" data-action="copy-code">Copy</button>
                    </div>
                    <pre><code>${highlightCode(d.problem.solution, 'sql')}</code></pre>
                  </div>
                </div>

                <div class="drawer-panel" id="out-d${d.day}">
                  <div class="table-wrap" style="margin:0.5rem 0;">
                    <table>
                      <thead><tr>${d.problem.output.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                      <tbody>${d.problem.output.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                    </table>
                  </div>
                  <div style="font-size:0.85rem; color:var(--text-secondary);"><strong>Reasoning:</strong> ${d.problem.reasoning}</div>
                </div>
              </div>
            `
                : ''
            }
          </section>
        `
          )
          .join('')}

        <!-- Common Mistakes & Practice -->
        <h2 class="section-heading" id="sql-mistakes"><span class="sec-num">!</span> Week ${sw.weekNum} Common Mistakes (${sw.commonMistakes.length})</h2>
        <div class="card">
          <ol class="mistakes-list">
            ${sw.commonMistakes.map((m) => `<li>${m}</li>`).join('')}
          </ol>
        </div>

        <h2 class="section-heading" id="sql-practice"><span class="sec-num">★</span> Suggested Extra Practice</h2>
        <div class="card">
          <ul style="margin:0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.4rem; font-size:0.88rem;">
            ${sw.practice.map((pr) => `<li>${pr}</li>`).join('')}
          </ul>
        </div>

        <!-- Prev / Next SQL Week -->
        <div class="pager">
          ${prev ? `<a class="pager-btn" href="#${prev.id}" data-action="navigate" data-view="${prev.id}"><span class="pager-label">← Previous SQL Week</span><span class="pager-title">${prev.shortTitle} (${prev.rangeLabel})</span></a>` : `<div></div>`}
          ${next ? `<a class="pager-btn next" href="#${next.id}" data-action="navigate" data-view="${next.id}"><span class="pager-label">Next SQL Week →</span><span class="pager-title">${next.shortTitle} (${next.rangeLabel})</span></a>` : `<a class="pager-btn next" href="#week-1" data-action="navigate" data-view="week-1"><span class="pager-label">Continue to →</span><span class="pager-title">12-Week DE Roadmap</span></a>`}
        </div>

        ${renderNewsletter()}
      `;
}
