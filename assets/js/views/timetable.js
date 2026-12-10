/** Study timetable: two schedules (full-time sprint vs working professional). */
import { state, saveState } from '../core/state.js';
import { rerender } from '../core/router.js';
import { registerActions } from '../core/actions.js';
import { dailyBlocks, weeklyCadence, successMetrics } from '../../../content/career/timetable.js';
import { renderNewsletter } from '../components/newsletter.js';

export function renderTimetable() {
  const isFull = state.timetableMode === 'fulltime';
  const blocks = isFull ? dailyBlocks.fulltime : dailyBlocks.working;

  return `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem; margin-bottom:1rem;">
          <div>
            <h1 class="page-title" style="margin-bottom:0.25rem;">Study Timetable &amp; Weekly Cadence</h1>
            <p class="page-subtitle" style="margin:0;">Switch between the Full-Time Sprint (5h/day) and Working Professional (2.5–3h/day) schedules.</p>
          </div>
          <div class="segmented">
            <button class="seg-btn ${isFull ? 'active' : ''}" data-action="set-timetable-mode" data-mode="fulltime">Full-Time (5h/day)</button>
            <button class="seg-btn ${!isFull ? 'active' : ''}" data-action="set-timetable-mode" data-mode="working">Working Pro (2.5–3h)</button>
          </div>
        </div>

        <h2 class="section-heading" id="daily-blocks"><span class="sec-num">01</span> 4-Block Daily Schedule</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Block</th><th>Duration</th><th>Activity</th><th>Required Output</th></tr></thead>
            <tbody>
              ${blocks.map((bl) => `<tr><td><strong>${bl.block}</strong></td><td><span class="badge indigo">${bl.duration}</span></td><td>${bl.activity}</td><td>${bl.output}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>

        <h2 class="section-heading" id="weekly-cadence"><span class="sec-num">02</span> Mon–Sun Weekly Cadence</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Day</th><th>Focus</th><th>Expected Result</th></tr></thead>
            <tbody>
              ${weeklyCadence.map(([day, focus, result]) => `<tr><td><strong>${day}</strong></td><td>${focus}</td><td>${result}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>

        <h2 class="section-heading" id="success-metrics"><span class="sec-num">03</span> 12-Week Success Metrics</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Area</th><th>12-Week Outcome Target</th></tr></thead>
            <tbody>
              ${successMetrics.map(([area, target]) => `<tr><td><strong>${area}</strong></td><td>${target}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>

        <div style="margin-top:1.5rem;">
          <button class="btn-cta" data-action="navigate" data-view="job-os">Open Interactive Job Application Tracker →</button>
        </div>
        ${renderNewsletter()}
      `;
}

registerActions({
  'set-timetable-mode': (el) => {
    state.timetableMode = el.dataset.mode;
    saveState();
    rerender();
  },
});
