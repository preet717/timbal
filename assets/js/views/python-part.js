/** One part of the 30-Day Python Mastery course. */
import { pythonParts } from '../../../content/index.js';
import { state, saveState } from '../core/state.js';
import { registerActions } from '../core/actions.js';
import { highlightCode } from '../lib/highlight.js';
import { renderNewsletter } from '../components/newsletter.js';

function pyBlockHtml(b, ctx) {
  switch (b.t) {
    case 'p':
      if (b.k === 'tip' || b.k === 'warn') return `<div class="callout ${b.k}">${b.h}</div>`;
      if (b.k === 'clar' || b.k === 'note') return `<div class="callout">${b.h}</div>`;
      return `<p class="py-p">${b.h}</p>`;
    case 'ul':
      return `<ul class="py-list">${b.items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
    case 'ol':
      return `<ol class="py-list">${b.items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
    case 'check':
      return `<ul class="py-check-list">${b.items
        .map((it, i) => {
          const k = `${ctx}-c${i}`;
          return `<li><label class="py-check"><input type="checkbox" ${state.pyChecks[k] ? 'checked' : ''} data-change="toggle-py-check" data-key="${k}" /><span>${it}</span></label></li>`;
        })
        .join('')}</ul>`;
    case 'table':
      return `<div class="table-wrap"><table>
            <thead><tr>${b.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<strong>${c}</strong>` : c}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>`;
    case 'code': {
      const lang = b.lang === 'py' ? 'python' : b.lang;
      const label = lang === 'python' ? 'PYTHON 3' : lang === 'text' ? 'OUTPUT' : lang.toUpperCase();
      return `<div class="code-block">
            <div class="code-header"><span>${label}</span><button class="copy-btn" data-action="copy-code">Copy</button></div>
            <pre><code>${highlightCode(b.code, lang)}</code></pre>
          </div>`;
    }
    case 'h4':
      return `<h4 class="py-h4">${b.h}</h4>`;
    case 'note':
      return `<div class="callout">${b.items.join('<br>')}</div>`;
    default:
      return '';
  }
}

function pySectionHtml(sec, ctx, allowDrawer) {
  if (sec.divider) return `<div class="py-divider">${sec.title}</div>`;
  const heading = sec.title
    ? `<h3 class="sub-heading">${sec.num ? `<span class="py-sec-num">${sec.num}</span>` : ''}${sec.title}</h3>`
    : '';
  const body = sec.blocks.map((b, i) => pyBlockHtml(b, `${ctx}-b${i}`)).join('');
  if (allowDrawer && sec.sol) {
    const pid = `pysol-${ctx}`;
    return `
          <div class="problem-box">
            <div class="problem-box-title">
              <span class="badge amber">Practice</span>
              <span>${sec.num ? `${sec.num} · ` : ''}${sec.title}</span>
            </div>
            <div class="drawer-toggles">
              <button class="drawer-toggle-btn py-drawer-btn" data-action="toggle-drawer" data-target="${pid}">Show Assignment &amp; Worked Solutions</button>
            </div>
            <div class="drawer-panel py-drawer" id="${pid}">${body}</div>
          </div>`;
  }
  return heading + body;
}

export function renderPythonPart(pp) {
  const idx = pythonParts.findIndex((w) => w.id === pp.id);
  const prev = idx > 0 ? pythonParts[idx - 1] : null;
  const next = idx < pythonParts.length - 1 ? pythonParts[idx + 1] : null;
  const hasSolutions = pp.days.some((d) => d.sections.some((s) => s.sol));
  const pn = pp.partNum;

  return `
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem; margin-bottom:0.65rem;">
          <span class="badge amber">30-Day Python Mastery</span>
          <span class="badge indigo">Python 3 for Data Engineering</span>
          <span class="badge green">${pp.rangeLabel}</span>
        </div>
        <h1 class="page-title">${pp.title}</h1>
        <p class="page-subtitle">${pp.subtitle}</p>

        <div class="callout">
          <span class="callout-title">Key Ideas to Carry Through Python Part ${pn}</span>
          <ul style="margin:0.35rem 0 0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.35rem;">
            ${pp.carryIdeas.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>

        ${
          pp.overview
            ? `
          <div class="table-wrap">
            <table>
              <thead><tr>${pp.overview.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${pp.overview.rows.map((r) => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<strong>${c}</strong>` : c}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>`
            : ''
        }

        ${pp.notes.map((n) => `<div class="callout ${n.startsWith('📌') ? 'warn' : ''}">${n}</div>`).join('')}
        ${pp.introExtra.map((t) => `<p class="py-p">${t}</p>`).join('')}

        <div class="day-pills" aria-label="Jump to day">
          ${pp.days.map((d) => `<button class="day-pill" data-action="scroll-to" data-target="py-day-${d.day}">Day ${d.day}</button>`).join('')}
          ${pp.extras.map((ex) => `<button class="day-pill" style="border-color:var(--amber); color:var(--amber);" data-action="scroll-to" data-target="py-extra-${ex.id}">${ex.kind === 'summary' ? 'Summary &amp; Cheat Sheet' : ex.title.replace(/^Appendix — /, '')}</button>`).join('')}
          ${hasSolutions ? `<button class="day-pill" style="border-color:var(--cyan); color:var(--cyan);" data-open="0" data-action="toggle-py-solutions">Expand all solutions</button>` : ''}
        </div>

        ${pp.days
          .map(
            (d) => `
          <section class="py-day-section" id="py-day-${d.day}">
            <div class="py-day-header">
              <h2 class="section-heading" id="heading-py-day-${d.day}" style="margin:0; border:none; padding:0;">
                <span class="sec-num">D${d.day}</span> ${d.title.replace(/^Day \d+\s*[—-]\s*/, '')}
              </h2>
              ${d.question ? `<span class="badge indigo">${d.question}</span>` : ''}
            </div>
            ${d.sections.map((s, si) => pySectionHtml(s, `p${pn}d${d.day}s${si}`, true)).join('')}
            ${
              d.takeaways.length
                ? `
              <div class="callout tip">
                <span class="callout-title">✅ Day ${d.day} Key Takeaways</span>
                <ul style="margin:0.35rem 0 0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.3rem;">
                  ${d.takeaways.map((t) => `<li>${t}</li>`).join('')}
                </ul>
              </div>`
                : ''
            }
          </section>
        `
          )
          .join('')}

        ${pp.extras
          .map(
            (ex) => `
          <section class="py-day-section" id="py-extra-${ex.id}">
            <h2 class="section-heading" style="margin:0 0 0.5rem;"><span class="sec-num">${ex.kind === 'summary' ? '∑' : '+'}</span> ${ex.title}</h2>
            ${ex.sections.map((s, si) => pySectionHtml(s, `p${pn}${ex.id}s${si}`, false)).join('')}
          </section>
        `
          )
          .join('')}

        <div class="pager">
          ${prev ? `<a class="pager-btn" href="#${prev.id}" data-action="navigate" data-view="${prev.id}"><span class="pager-label">← Previous Python Part</span><span class="pager-title">${prev.shortTitle} (${prev.rangeLabel})</span></a>` : `<div></div>`}
          ${next ? `<a class="pager-btn next" href="#${next.id}" data-action="navigate" data-view="${next.id}"><span class="pager-label">Next Python Part →</span><span class="pager-title">${next.shortTitle} (${next.rangeLabel})</span></a>` : `<a class="pager-btn next" href="#week-1" data-action="navigate" data-view="week-1"><span class="pager-label">Continue to →</span><span class="pager-title">12-Week DE Roadmap</span></a>`}
        </div>

        ${renderNewsletter()}
      `;
}

registerActions({
  'toggle-py-check': (el) => {
    if (el.checked) state.pyChecks[el.dataset.key] = true;
    else delete state.pyChecks[el.dataset.key];
    saveState();
  },

  'toggle-py-solutions': (btn) => {
    const open = btn.dataset.open !== '1';
    document.querySelectorAll('#contentArea .py-drawer').forEach((p) => p.classList.toggle('open', open));
    document.querySelectorAll('#contentArea .py-drawer-btn').forEach((b) => {
      b.classList.toggle('open', open);
      b.textContent = b.textContent.replace(open ? /^Show/ : /^Hide/, open ? 'Hide' : 'Show');
    });
    btn.dataset.open = open ? '1' : '0';
    btn.textContent = open ? 'Collapse all solutions' : 'Expand all solutions';
  },
});
