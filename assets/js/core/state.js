/**
 * Application state + persistence + progress maths.
 * Views are pure functions of (content, state) → HTML string.
 */
import { KEYS, read, readRaw, write, writeRaw } from './storage.js';
import { deWeeks } from '../../../content/index.js';
import { defaultJobs } from '../../../content/career/jobs.js';

export const state = {
  theme: readRaw(KEYS.theme, 'dark'),
  currentView: 'home',
  dodChecked: read(KEYS.dod, {}),
  jobs: read(KEYS.jobs, defaultJobs),
  timetableMode: readRaw(KEYS.timetable, 'fulltime'),
  editingJobId: null,
  interviewFilter: 'all',
  pyChecks: read(KEYS.pyChecks, {}),
  /** Titles of sidebar groups the visitor has collapsed. */
  collapsedGroups: read(KEYS.navGroups, []),
};

export function saveState() {
  writeRaw(KEYS.theme, state.theme);
  write(KEYS.dod, state.dodChecked);
  write(KEYS.jobs, state.jobs);
  writeRaw(KEYS.timetable, state.timetableMode);
  write(KEYS.pyChecks, state.pyChecks);
  write(KEYS.navGroups, state.collapsedGroups);
}

/* ---------- Progress (12-week roadmap "Definition of Done") ---------- */

export function getWeekProgress(week) {
  const total = week.dod.length;
  let done = 0;
  week.dod.forEach((_, i) => {
    if (state.dodChecked[`${week.id}-dod-${i}`]) done++;
  });
  return { done, total, complete: done === total && total > 0 };
}

export function getOverallProgress() {
  let done = 0;
  let total = 0;
  let weeksDone = 0;
  deWeeks.forEach((w) => {
    const wp = getWeekProgress(w);
    done += wp.done;
    total += wp.total;
    if (wp.complete) weeksDone++;
  });
  const pct = total ? Math.round((done / total) * 100) : 0;
  return { done, total, weeksDone, pct };
}
