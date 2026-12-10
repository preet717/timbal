/** Home / master dashboard. */
import { sqlWeeks, pythonParts, deWeeks } from '../../../content/index.js';
import { roadmapPhases } from '../../../content/navigation.js';
import { getOverallProgress, getWeekProgress } from '../core/state.js';
import { renderNewsletter } from '../components/newsletter.js';

export function renderHome() {
  const p = getOverallProgress();

  return `
        <div class="hero-card">
          <span class="hero-eyebrow">timbal.dev • Data Engineering, SQL &amp; Python Mastery Hub</span>
          <h1 class="page-title">12-Week Data Engineering Roadmap, 30-Day SQL &amp; Python Mastery</h1>
          <p class="page-subtitle">
            One unified, production-grade learning hub: master <strong>PostgreSQL 14+</strong> from Day 0 to Day 30 and <strong>Python 3 for Data Engineering</strong> from Day 1 to Day 30 alongside the complete <strong>12-Week Data Engineering Roadmap</strong> (SQL, Python, Modeling, PySpark, AWS, Lakehouse, Snowflake/dbt, Airflow 3, Kafka, Streaming, and DataOps).
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-bottom:1.25rem;">
            <button class="btn-cta" data-action="navigate" data-view="sql-week-1">Open 30-Day SQL Mastery →</button>
            <button class="btn-cta" data-action="navigate" data-view="py-part-1">Open 30-Day Python Mastery →</button>
            <button class="btn-secondary" data-action="navigate" data-view="week-1">Start 12-Week DE Roadmap</button>
            <button class="btn-secondary" data-action="navigate" data-view="timetable">Daily Timetable</button>
            <button class="btn-secondary" data-action="navigate" data-view="job-os">Job Search Tracker</button>
          </div>
          <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:var(--radius-md); padding:0.9rem 1.05rem;">
            <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:0.45rem;">
              <strong>Your 12-Week DE Progress</strong>
              <span style="color:var(--accent); font-family:var(--font-mono); font-weight:700;">${p.pct}% (${p.done}/${p.total} milestones • ${p.weeksDone}/${deWeeks.length} weeks)</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${p.pct}%;"></div></div>
          </div>
        </div>

        <h2 class="section-heading" id="sql-mastery-hub"><span class="sec-num">SQL</span> 30-Day SQL Mastery (PostgreSQL 14+)</h2>
        <div class="grid-4">
          ${sqlWeeks
            .map(
              (sw) => `
            <a class="card card-clickable" href="#${sw.id}" data-action="navigate" data-view="${sw.id}">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
                <span class="badge cyan">SQL Week ${sw.weekNum}</span>
                <span style="font-size:0.72rem; color:var(--text-muted); font-family:var(--font-mono);">${sw.rangeLabel}</span>
              </div>
              <h3 style="margin:0 0 0.3rem; font-size:0.95rem;">${sw.shortTitle.replace(/^SQL Week \d+:\s*/, '')}</h3>
              <p style="margin:0 0 0.6rem; font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${sw.days.length} lessons with runnable PostgreSQL 14+ setups, solutions &amp; traps.</p>
              <div style="font-size:0.78rem; color:var(--cyan); font-weight:600;">Study ${sw.rangeLabel} →</div>
            </a>
          `
            )
            .join('')}
        </div>

        <h2 class="section-heading" id="python-mastery-hub"><span class="sec-num">PY</span> 30-Day Python Mastery (Python 3 for Data Engineering)</h2>
        <div class="grid-4">
          ${pythonParts
            .map(
              (pp) => `
            <a class="card card-clickable" href="#${pp.id}" data-action="navigate" data-view="${pp.id}">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
                <span class="badge amber">Python Part ${pp.partNum}</span>
                <span style="font-size:0.72rem; color:var(--text-muted); font-family:var(--font-mono);">${pp.rangeLabel}</span>
              </div>
              <h3 style="margin:0 0 0.3rem; font-size:0.95rem;">${pp.shortTitle.replace(/^Python Part \d+:\s*/, '')}</h3>
              <p style="margin:0 0 0.6rem; font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${pp.days.length} lessons with runnable Python 3 examples, worked solutions &amp; pitfalls.</p>
              <div style="font-size:0.78rem; color:var(--amber); font-weight:600;">Study ${pp.rangeLabel} →</div>
            </a>
          `
            )
            .join('')}
        </div>

        <h2 class="section-heading" id="roadmap-glance"><span class="sec-num">01</span> 12-Week DE Roadmap at a Glance</h2>
        <div class="grid-3">
          ${roadmapPhases
            .map(
              (ph) => `
            <div class="card">
              <span class="badge ${ph.badge}" style="margin-bottom:0.5rem;">${ph.weeks}</span>
              <h3 style="margin:0 0 0.35rem; font-size:1rem;">${ph.phase}</h3>
              <p style="margin:0; font-size:0.84rem; color:var(--text-secondary);">${ph.outcome}</p>
            </div>
          `
            )
            .join('')}
        </div>

        <h2 class="section-heading" id="curriculum-grid"><span class="sec-num">02</span> All 12 Weekly Engineering Guides</h2>
        <div class="grid-3">
          ${deWeeks
            .map((w) => {
              const wp = getWeekProgress(w);
              return `
              <a class="card card-clickable" href="#${w.id}" data-action="navigate" data-view="${w.id}">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                  <span class="badge ${w.month === 1 ? 'indigo' : w.month === 2 ? 'cyan' : 'green'}">Week ${w.num}</span>
                  ${wp.complete ? '<span class="badge green">✓ Done</span>' : `<span style="font-size:0.74rem; color:var(--text-muted); font-family:var(--font-mono);">${wp.done}/${wp.total}</span>`}
                </div>
                <h3 style="margin:0 0 0.3rem; font-size:0.98rem;">${w.shortTitle}</h3>
                <p style="margin:0 0 0.65rem; font-size:0.82rem; color:var(--text-secondary); line-height:1.45;">${w.tagline}</p>
                <div style="font-size:0.78rem; color:var(--accent); font-weight:600;">Read ${w.guideTitle} →</div>
              </a>
            `;
            })
            .join('')}
        </div>

        <h2 class="section-heading" id="core-pipeline"><span class="sec-num">03</span> The 7-Part Note Standard</h2>
        <div class="card">
          <p style="margin-top:0; font-size:0.9rem; color:var(--text-secondary);">
            Every weekly module in <code>timbal.dev</code> follows a battle-tested engineering template so each page doubles as both deep study material and a public portfolio piece:
          </p>
          <div class="grid-4">
            <div class="pitfall-card"><div class="pitfall-tag">1–2. Intuition &amp; Internals</div><p>The problem it solves, architecture diagrams, and under-the-hood mechanics.</p></div>
            <div class="pitfall-card"><div class="pitfall-tag">3–4. Code &amp; Trade-offs</div><p>Copy-ready production SQL/Python/Spark/YAML and cost/latency pitfalls.</p></div>
            <div class="pitfall-card"><div class="pitfall-tag">5. Interview Corner</div><p>Scenario-based Q&amp;As with expandable senior-level technical answers.</p></div>
            <div class="pitfall-card"><div class="pitfall-tag">6–7. Lab &amp; DoD</div><p>Hands-on exercise, interactive Definition of Done tracker, and official docs.</p></div>
          </div>
        </div>

        ${renderNewsletter()}
      `;
}
