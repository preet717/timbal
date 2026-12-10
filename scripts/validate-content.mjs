#!/usr/bin/env node
/**
 * Content validator — catches typos before they reach production.
 *   npm run validate
 * Checks: required fields, unique ids, id ↔ order consistency, non-empty lessons.
 */
import { deWeeks, sqlWeeks, pythonParts } from '../content/index.js';

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const need = (obj, fields, where) =>
  fields.forEach((f) => {
    const v = obj[f];
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length))
      fail(where, `missing "${f}"`);
  });
const unique = (items, label) => {
  const seen = new Set();
  items.forEach((i) => (seen.has(i.id) ? fail(label, `duplicate id "${i.id}"`) : seen.add(i.id)));
};

/* 12-week roadmap */
unique(deWeeks, 'deWeeks');
deWeeks.forEach((w, i) => {
  const where = `deWeeks[${i}] (${w.id})`;
  need(
    w,
    [
      'id',
      'num',
      'month',
      'shortTitle',
      'title',
      'guideTitle',
      'tagline',
      'problem',
      'underTheHood',
      'code',
      'codeTitle',
      'codeLang',
      'pitfalls',
      'qa',
      'exercise',
      'dod',
      'refs',
    ],
    where
  );
  if (w.num !== i + 1) fail(where, `num is ${w.num} but position is ${i + 1}`);
  if (w.id !== `week-${w.num}`) fail(where, `id should be "week-${w.num}"`);
  if (![1, 2, 3].includes(w.month)) fail(where, 'month must be 1, 2 or 3');
  (w.refs ?? []).forEach((r) => !/^https?:\/\//.test(r.url) && fail(where, `bad ref url "${r.url}"`));
});

/* SQL mastery */
unique(sqlWeeks, 'sqlWeeks');
sqlWeeks.forEach((w, i) => {
  const where = `sqlWeeks[${i}] (${w.id})`;
  need(
    w,
    [
      'id',
      'weekNum',
      'shortTitle',
      'rangeLabel',
      'title',
      'subtitle',
      'carryIdeas',
      'days',
      'commonMistakes',
      'practice',
    ],
    where
  );
  if (w.id !== `sql-week-${i + 1}`) fail(where, `id should be "sql-week-${i + 1}"`);
  const days = new Set();
  w.days.forEach((d) => {
    need(d, ['day', 'title', 'question', 'bullets'], `${where} day ${d.day}`);
    if (days.has(d.day)) fail(where, `duplicate day ${d.day}`);
    days.add(d.day);
    if (d.problem)
      need(
        d.problem,
        ['title', 'difficulty', 'prompt', 'setup', 'solution', 'output', 'reasoning'],
        `${where} day ${d.day} problem`
      );
  });
});

/* Python mastery */
unique(pythonParts, 'pythonParts');
pythonParts.forEach((p, i) => {
  const where = `pythonParts[${i}] (${p.id})`;
  need(p, ['id', 'partNum', 'shortTitle', 'rangeLabel', 'title', 'subtitle', 'days'], where);
  if (p.id !== `py-part-${i + 1}`) fail(where, `id should be "py-part-${i + 1}"`);
  p.days.forEach((d) => need(d, ['day', 'title', 'sections'], `${where} day ${d.day}`));
});

/* Global: day numbers across a course should not repeat */
const dup = (list, key, label) => {
  const seen = new Map();
  list.forEach(([part, day]) => {
    if (seen.has(day)) fail(label, `day ${day} appears in ${seen.get(day)} and ${part}`);
    seen.set(day, part);
  });
};
dup(
  sqlWeeks.flatMap((w) => w.days.map((d) => [w.id, d.day])),
  'day',
  'SQL course'
);
dup(
  pythonParts.flatMap((p) => p.days.map((d) => [p.id, d.day])),
  'day',
  'Python course'
);

if (errors.length) {
  console.error(`✖ ${errors.length} content problem(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(
  `✔ content OK — ${deWeeks.length} DE weeks, ${sqlWeeks.length} SQL weeks, ${pythonParts.length} Python parts`
);
