/**
 * Global search (Ctrl/⌘ + K): searches every SQL day, Python day, roadmap week and interview answer.
 * The index is built lazily on first use and cached.
 */
import { deWeeks, sqlWeeks, pythonParts, stats } from '../../../content/index.js';
import { registerActions } from '../core/actions.js';
import { navigate, navigateAndScroll } from '../core/router.js';
import { $, $$, escapeHtml, stripTags, debounce } from '../lib/dom.js';

const MAX_RESULTS = 18;
let index = null;
let lastFocus = null;

/* ---------- index ---------- */

/** Flatten a Python day (sections → blocks) into one lowercase searchable string. */
function pythonDayHaystack(d) {
  const parts = [d.title, d.question, d.takeaways.join(' ')];
  d.sections.forEach((s) => {
    parts.push(s.title);
    s.blocks.forEach((b) => {
      if (b.h) parts.push(b.h);
      if (b.items) parts.push(b.items.join(' '));
      if (b.code) parts.push(b.code);
      if (b.rows) parts.push(b.rows.map((r) => r.join(' ')).join(' '));
    });
  });
  return parts
    .join(' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .toLowerCase();
}

function buildIndex() {
  const entries = [];

  sqlWeeks.forEach((sw) =>
    sw.days.forEach((d) => {
      const p = d.problem;
      entries.push({
        hay: `${d.title} ${d.question} ${d.bullets.join(' ')} ${p ? `${p.title} ${p.prompt} ${p.solution}` : ''}`.toLowerCase(),
        kind: 'sql-day',
        view: sw.id,
        day: d.day,
        title: d.title,
        type: `SQL W${sw.weekNum} • Day ${d.day}`,
        snippet: d.question,
      });
    })
  );

  pythonParts.forEach((pp) =>
    pp.days.forEach((d) =>
      entries.push({
        hay: pythonDayHaystack(d),
        kind: 'py-day',
        view: pp.id,
        day: d.day,
        title: stripTags(d.title),
        type: `Python P${pp.partNum} • Day ${d.day}`,
        snippet: stripTags(d.question),
      })
    )
  );

  deWeeks.forEach((w) => {
    entries.push({
      hay: `${w.title} ${w.tagline} ${w.problem} ${w.underTheHood.join(' ')} ${w.code}`.toLowerCase(),
      kind: 'view',
      view: w.id,
      title: `Week ${w.num}: ${w.shortTitle}`,
      type: 'DE Study Guide',
      snippet: w.tagline,
    });
    w.qa.forEach((qa) =>
      entries.push({
        hay: `${qa.q} ${qa.a}`.toLowerCase(),
        kind: 'view',
        view: w.id,
        title: qa.q,
        type: `DE W${w.num} Q&A`,
        snippet: `${stripTags(qa.a).slice(0, 125)}...`,
      })
    );
  });

  return entries;
}

/* ---------- rendering ---------- */

const resultButton = (h) => `
        <button type="button" class="search-result-item" data-action="search-go" data-kind="${h.kind}" data-view="${h.view}" data-day="${h.day ?? ''}">
          <div style="display:flex; justify-content:space-between; gap:0.5rem; align-items:center;">
            <strong style="font-size:0.88rem;">${escapeHtml(h.title)}</strong>
            <span class="badge indigo" style="flex-shrink:0;">${escapeHtml(h.type)}</span>
          </div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:3px;">${escapeHtml(h.snippet)}</div>
        </button>`;

export function runSearch(query) {
  const q = query.trim().toLowerCase();
  const box = $('#searchResults');

  if (!q) {
    box.innerHTML =
      `<div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.5rem;">Quick Jump</div>` +
      deWeeks
        .slice(0, 6)
        .map(
          (w) => `
            <button type="button" class="search-result-item" data-action="search-go" data-kind="view" data-view="${w.id}">
              <div style="font-weight:600; font-size:0.9rem;">Week ${w.num}: ${escapeHtml(w.shortTitle)}</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(w.tagline)}</div>
            </button>`
        )
        .join('');
    return;
  }

  index ??= buildIndex();
  const hits = index.filter((e) => e.hay.includes(q));

  if (!hits.length) {
    box.innerHTML = `<p style="color:var(--text-muted); font-size:0.88rem;">No matches found for "<strong>${escapeHtml(query)}</strong>". Try "window", "gaps", "recursive", "null", "skew", "airflow", or "kafka".</p>`;
    return;
  }
  box.innerHTML = hits.slice(0, MAX_RESULTS).map(resultButton).join('');
}

/* ---------- open / close ---------- */

export function openSearch() {
  const modal = $('#searchModal');
  const input = $('#searchInput');
  lastFocus = document.activeElement;
  modal.classList.add('open');
  input.value = '';
  input.focus();
  runSearch('');
}

export function closeSearch() {
  const modal = $('#searchModal');
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  lastFocus?.focus?.();
}

export function initSearch() {
  const modal = $('#searchModal');
  const input = $('#searchInput');

  $('#searchHint').textContent =
    `Type a keyword to search across all ${stats.deWeeks} DE weeks, ${stats.sqlDays} SQL Mastery days (Days 0–30), ` +
    `${stats.pythonDays} Python lessons (Days 1–30), and interview Q&As.`;

  input.addEventListener(
    'input',
    debounce((e) => runSearch(e.target.value), 80)
  );

  // Click on the dark backdrop closes the dialog
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSearch();
  });

  // Keyboard: ↓/↑ move through results, Enter opens the first one
  modal.addEventListener('keydown', (e) => {
    const items = $$('.search-result-item', modal);
    if (!items.length) return;
    const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      (items[i + 1] ?? items[0]).focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (i <= 0) input.focus();
      else items[i - 1].focus();
    } else if (e.key === 'Enter' && document.activeElement === input) {
      e.preventDefault();
      items[0].click();
    }
  });
}

registerActions({
  'open-search': openSearch,
  'close-search': closeSearch,
  'search-go': (el) => {
    const { kind, view, day } = el.dataset;
    closeSearch();
    if (kind === 'sql-day') navigateAndScroll(view, `sql-day-${day}`);
    else if (kind === 'py-day') navigateAndScroll(view, `py-day-${day}`);
    else navigate(view);
  },
});
