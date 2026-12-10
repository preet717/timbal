/**
 * Content registry — the single place that lists every lesson.
 *
 * To add a lesson: create the file in the matching folder, then add ONE import
 * and ONE array entry below. No application code needs to change.
 * Run `npm run validate` afterwards to check ids, required fields and ordering.
 */

import deWeek1 from './de-roadmap/week-01.js';
import deWeek2 from './de-roadmap/week-02.js';
import deWeek3 from './de-roadmap/week-03.js';
import deWeek4 from './de-roadmap/week-04.js';
import deWeek5 from './de-roadmap/week-05.js';
import deWeek6 from './de-roadmap/week-06.js';
import deWeek7 from './de-roadmap/week-07.js';
import deWeek8 from './de-roadmap/week-08.js';
import deWeek9 from './de-roadmap/week-09.js';
import deWeek10 from './de-roadmap/week-10.js';
import deWeek11 from './de-roadmap/week-11.js';
import deWeek12 from './de-roadmap/week-12.js';
import sqlWeek1 from './sql-mastery/week-1.js';
import sqlWeek2 from './sql-mastery/week-2.js';
import sqlWeek3 from './sql-mastery/week-3.js';
import sqlWeek4 from './sql-mastery/week-4.js';
import pyPart1 from './python-mastery/part-1.js';
import pyPart2 from './python-mastery/part-2.js';
import pyPart3 from './python-mastery/part-3.js';
import pyPart4 from './python-mastery/part-4.js';

export const deWeeks = [
  deWeek1,
  deWeek2,
  deWeek3,
  deWeek4,
  deWeek5,
  deWeek6,
  deWeek7,
  deWeek8,
  deWeek9,
  deWeek10,
  deWeek11,
  deWeek12,
];

export const sqlWeeks = [sqlWeek1, sqlWeek2, sqlWeek3, sqlWeek4];

export const pythonParts = [pyPart1, pyPart2, pyPart3, pyPart4];

/** Live counts used in headings, the sidebar and the search hint. */
export const stats = {
  deWeeks: deWeeks.length,
  interviewQuestions: deWeeks.reduce((n, w) => n + w.qa.length, 0),
  sqlDays: sqlWeeks.reduce((n, w) => n + w.days.length, 0),
  pythonDays: pythonParts.reduce((n, p) => n + p.days.length, 0),
};
