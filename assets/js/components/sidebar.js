/** Left navigation: lesson groups generated from /content, with per-week progress badges. */
import { deWeeks, sqlWeeks, pythonParts, stats } from '../../../content/index.js';
import { overviewItems, careerItems, monthGroupTitles, groupTitles } from '../../../content/navigation.js';
import { state, saveState, getWeekProgress } from '../core/state.js';
import { registerActions } from '../core/actions.js';
import { escapeHtml } from '../lib/dom.js';

const trailing = (text) =>
  `<span style="font-size:0.68rem; color:var(--text-muted); font-family:var(--font-mono); flex-shrink:0;">${text}</span>`;

function link({ id, pill, pillColor, label, extra = '' }) {
  const active = state.currentView === id;
  const style = pillColor ? ` style="color:var(--${pillColor});"` : '';
  return `<a class="nav-item ${active ? 'active' : ''}" href="#${id}" data-action="navigate" data-view="${id}"${active ? ' aria-current="page"' : ''}>
      <span class="nav-item-left"><span class="week-pill"${style}>${pill}</span><span class="nav-item-label">${label}</span></span>
      ${extra}
    </a>`;
}

function buildGroups() {
  const monthGroup = (month) => ({
    title: monthGroupTitles[month],
    items: deWeeks
      .filter((w) => w.month === month)
      .map((w) => {
        const prog = getWeekProgress(w);
        let status = '';
        if (prog.complete) status = `<span class="done-dot complete" title="Week complete">✓</span>`;
        else if (prog.done > 0) status = `<span class="done-dot partial">${prog.done}/${prog.total}</span>`;
        return link({ id: w.id, pill: `W${w.num}`, label: w.shortTitle, extra: status });
      }),
  });

  return [
    {
      title: groupTitles.overview,
      items: overviewItems.map((i) => link({ id: i.id, pill: i.badge, label: i.label })),
    },
    {
      title: groupTitles.sql,
      items: sqlWeeks.map((sw) =>
        link({
          id: sw.id,
          pill: `SQL${sw.weekNum}`,
          pillColor: 'cyan',
          label: sw.shortTitle.replace(/^SQL Week \d+:\s*/, ''),
          extra: trailing(sw.rangeLabel.replace('Days ', 'D')),
        })
      ),
    },
    {
      title: groupTitles.python,
      items: pythonParts.map((pp) =>
        link({
          id: pp.id,
          pill: `PY${pp.partNum}`,
          pillColor: 'amber',
          label: pp.shortTitle.replace(/^Python Part \d+:\s*/, ''),
          extra: trailing(pp.rangeLabel.replace('Days ', 'D')),
        })
      ),
    },
    monthGroup(1),
    monthGroup(2),
    monthGroup(3),
    {
      title: groupTitles.career,
      items: careerItems.map((i) =>
        link({ id: i.id, pill: i.badge, label: i.label.replace('{count}', stats.interviewQuestions) })
      ),
    },
  ];
}

let firstRender = true;

export function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  const scrollTop = sidebar.scrollTop;

  sidebar.innerHTML = buildGroups()
    .map((g) => {
      const collapsed = state.collapsedGroups.includes(g.title);
      return `<div class="nav-group${collapsed ? ' collapsed' : ''}">
          <button type="button" class="nav-group-header" data-action="toggle-group" data-group="${escapeHtml(g.title)}" aria-expanded="${!collapsed}">
            <span>${escapeHtml(g.title)}</span>
            <svg class="chevron" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="nav-group-items">${g.items.join('')}</div>
        </div>`;
    })
    .join('');

  sidebar.scrollTop = scrollTop;
  if (firstRender) {
    firstRender = false;
    const active = sidebar.querySelector('.nav-item.active');
    if (active) sidebar.scrollTop = Math.max(0, active.offsetTop - sidebar.clientHeight / 3);
  }
}

registerActions({
  'toggle-group': (btn) => {
    const title = btn.dataset.group;
    const group = btn.closest('.nav-group');
    const collapsed = group.classList.toggle('collapsed');
    btn.setAttribute('aria-expanded', String(!collapsed));
    state.collapsedGroups = collapsed
      ? [...new Set([...state.collapsedGroups, title])]
      : state.collapsedGroups.filter((t) => t !== title);
    saveState();
  },
});
