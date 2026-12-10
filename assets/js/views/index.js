/**
 * View registry: maps a route id (the part after "#") to rendered HTML + page title.
 * Importing a view module also registers that view's click/submit handlers.
 */
import { deWeeks, sqlWeeks, pythonParts } from '../../../content/index.js';
import { renderHome } from './home.js';
import { renderWeek } from './de-week.js';
import { renderSqlWeek } from './sql-week.js';
import { renderPythonPart } from './python-part.js';
import { renderTimetable } from './timetable.js';
import { renderJobOs } from './job-os.js';
import { renderInterviewHub } from './interview-hub.js';

const staticViews = {
  home: { render: renderHome, title: '' },
  timetable: { render: renderTimetable, title: 'Study Timetable & Weekly Cadence' },
  'job-os': { render: renderJobOs, title: 'Job Search OS & Application Tracker' },
  'interview-hub': { render: renderInterviewHub, title: 'Interview Corner — Master Q&A Bank' },
};

export const viewIds = [
  ...Object.keys(staticViews),
  ...sqlWeeks.map((w) => w.id),
  ...pythonParts.map((p) => p.id),
  ...deWeeks.map((w) => w.id),
];

/** @returns {{id: string, html: string, title: string}} */
export function resolveView(id) {
  if (staticViews[id]) {
    const v = staticViews[id];
    return { id, html: v.render(), title: v.title };
  }
  if (id.startsWith('sql-week-')) {
    const sw = sqlWeeks.find((w) => w.id === id) ?? sqlWeeks[0];
    return { id: sw.id, html: renderSqlWeek(sw), title: sw.title };
  }
  if (id.startsWith('py-part-')) {
    const pp = pythonParts.find((p) => p.id === id) ?? pythonParts[0];
    return { id: pp.id, html: renderPythonPart(pp), title: pp.title };
  }
  const week = deWeeks.find((w) => w.id === id);
  if (week) return { id: week.id, html: renderWeek(week), title: week.title };
  return { id: 'home', html: renderHome(), title: '' };
}
