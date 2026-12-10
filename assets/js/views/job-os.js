/** Job Search OS: application tracker stored in the visitor's own browser (localStorage). */
import { state, saveState } from '../core/state.js';
import { rerender } from '../core/router.js';
import { registerActions } from '../core/actions.js';
import { escapeHtml, safeUrl, scrollToId } from '../lib/dom.js';
import { jobStages } from '../../../content/career/jobs.js';
import { renderNewsletter } from '../components/newsletter.js';
import { showToast } from '../components/toast.js';

export function renderJobOs() {
  const stageColors = {
    Applied: 'indigo',
    Screening: 'cyan',
    Technical: 'amber',
    Managerial: 'amber',
    Offer: 'green',
    Rejected: 'rose',
  };
  const editJob = state.editingJobId ? state.jobs.find((j) => j.id === state.editingJobId) : null;

  return `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem; margin-bottom:1rem;">
          <div>
            <h1 class="page-title" style="margin-bottom:0.25rem;">Job Search OS &amp; Application Tracker</h1>
            <p class="page-subtitle" style="margin:0;">Start interviewing by Week 5. All applications are saved locally in your browser with 1-click CSV export.</p>
          </div>
          <button class="btn-secondary" data-action="job-export">↓ Export CSV</button>
        </div>

        <h2 class="section-heading" id="add-application"><span class="sec-num">01</span> ${editJob ? 'Edit Application' : 'Log New Application'}</h2>
        <form class="card" data-submit="job-save">
          <div class="grid-3" style="margin-bottom:0.75rem;">
            <input class="input" id="jobCompany" placeholder="Company (e.g., Databricks)" value="${editJob ? escapeHtml(editJob.company) : ''}" required />
            <input class="input" id="jobRole" placeholder="Role (e.g., Senior Data Engineer)" value="${editJob ? escapeHtml(editJob.role) : ''}" required />
            <select class="input" id="jobStage">
              ${jobStages.map((s) => `<option value="${s}" ${editJob && editJob.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="grid-3" style="margin-bottom:0.75rem;">
            <input class="input" id="jobSkills" placeholder="Core Skills (SQL, Spark, dbt...)" value="${editJob ? escapeHtml(editJob.skills) : ''}" />
            <input class="input" id="jobFeedback" placeholder="Interview Feedback / Questions Asked" value="${editJob ? escapeHtml(editJob.feedback) : ''}" />
            <input class="input" id="jobNext" placeholder="Next Action / Follow-up Date" value="${editJob ? escapeHtml(editJob.nextAction) : ''}" />
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <input class="input" id="jobLink" placeholder="Job Link URL (optional)" value="${editJob ? escapeHtml(editJob.link) : ''}" />
            <button type="submit" class="btn-cta">${editJob ? 'Update Application' : '+ Add Application'}</button>
            ${editJob ? `<button type="button" class="btn-secondary" data-action="job-cancel">Cancel</button>` : ''}
          </div>
        </form>

        <h2 class="section-heading" id="tracker-table"><span class="sec-num">02</span> Active Pipeline (${state.jobs.length})</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Company &amp; Role</th><th>Stage</th><th>Core Skills</th><th>Feedback &amp; Next Action</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${
                state.jobs.length
                  ? state.jobs
                      .map(
                        (j) => `
                <tr>
                  <td>
                    <strong>${escapeHtml(j.company)}</strong><br/>
                    <span style="font-size:0.82rem; color:var(--text-secondary);">${escapeHtml(j.role)}</span>
                    ${safeUrl(j.link) ? `<br/><a href="${escapeHtml(safeUrl(j.link))}" target="_blank" rel="noopener noreferrer" style="font-size:0.76rem;">Job Posting ↗</a>` : ''}
                  </td>
                  <td><span class="badge ${stageColors[j.stage] || 'indigo'}">${escapeHtml(j.stage)}</span><div style="font-size:0.72rem; color:var(--text-muted); margin-top:4px;">${escapeHtml(j.date || '')}</div></td>
                  <td style="font-size:0.82rem;">${escapeHtml(j.skills || '—')}</td>
                  <td style="font-size:0.82rem;">
                    <div><strong>Feedback:</strong> ${escapeHtml(j.feedback || '—')}</div>
                    <div style="color:var(--accent); margin-top:3px;"><strong>Next:</strong> ${escapeHtml(j.nextAction || '—')}</div>
                  </td>
                  <td style="white-space:nowrap;">
                    <button class="btn-secondary" style="padding:0.28rem 0.55rem; font-size:0.76rem;" data-action="job-edit" data-id="${j.id}">Edit</button>
                    <button class="btn-secondary" style="padding:0.28rem 0.55rem; font-size:0.76rem; color:var(--rose);" data-action="job-delete" data-id="${j.id}">Delete</button>
                  </td>
                </tr>
              `
                      )
                      .join('')
                  : `<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:1.5rem;">No applications logged yet. Add your first target role above!</td></tr>`
              }
            </tbody>
          </table>
        </div>
        ${renderNewsletter()}
      `;
}

/* ---------- Tracker actions (create / edit / delete / export) ---------- */

const value = (id) => document.getElementById(id)?.value.trim() ?? '';

/** Prefix cells that spreadsheets would execute as formulas (CSV injection). */
const csvCell = (v) => {
  let text = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

registerActions({
  'job-save': (_el, event) => {
    event.preventDefault();
    const payload = {
      id: state.editingJobId || `job-${Date.now()}`,
      company: value('jobCompany'),
      role: value('jobRole'),
      stage: value('jobStage'),
      skills: value('jobSkills'),
      feedback: value('jobFeedback'),
      nextAction: value('jobNext'),
      link: safeUrl(value('jobLink')),
      date: new Date().toISOString().slice(0, 10),
    };
    if (state.editingJobId) {
      const idx = state.jobs.findIndex((j) => j.id === state.editingJobId);
      if (idx !== -1) state.jobs[idx] = { ...state.jobs[idx], ...payload };
      state.editingJobId = null;
      showToast('Application updated');
    } else {
      state.jobs.unshift(payload);
      showToast('Application added to tracker');
    }
    saveState();
    rerender();
  },

  'job-edit': (el) => {
    state.editingJobId = el.dataset.id;
    rerender();
    scrollToId('add-application');
  },

  'job-cancel': () => {
    state.editingJobId = null;
    rerender();
  },

  'job-delete': (el) => {
    const id = el.dataset.id;
    state.jobs = state.jobs.filter((j) => j.id !== id);
    if (state.editingJobId === id) state.editingJobId = null;
    saveState();
    showToast('Application removed');
    rerender();
  },

  'job-export': () => {
    const headers = ['Company', 'Role', 'Stage', 'Date', 'Core Skills', 'Feedback', 'Next Action', 'Link'];
    const rows = state.jobs.map((j) =>
      [j.company, j.role, j.stage, j.date, j.skills, j.feedback, j.nextAction, j.link].map(csvCell).join(',')
    );
    const csv = `\uFEFF${[headers.join(','), ...rows].join('\n')}`; // BOM so Excel reads UTF-8
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'timbal-job-applications.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported CSV tracker');
  },
});
