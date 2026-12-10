# Adding and editing content

All lessons are plain JavaScript objects in `content/`. Code samples are template literals, so they stay readable
and copy-pasteable. After any change run `npm run check`.

## Edit an existing lesson

Open the file (for example `content/sql-mastery/week-2.js`), edit the text, save. Text fields accept HTML
(`<strong>`, `<code>`, `<em>`, links). Escape `<`/`>` that are meant literally as `&lt;` / `&gt;`.

## Add a week to the 12-week roadmap

1. Copy `content/de-roadmap/week-12.js` to `week-13.js`.
2. Update `id: 'week-13'`, `num: 13`, `month` (1–3) and the text.
3. In `content/index.js` add `import deWeek13 from './de-roadmap/week-13.js';` and append `deWeek13` to `deWeeks`.
4. `npm run validate` checks required fields, id/number consistency and link formats.

Fields: `shortTitle`, `title`, `guideTitle`, `tagline`, `problem`, `underTheHood[]`, optional `diagramSvg` and
`extraTable`, `codeTitle`/`codeLang`/`code`, `pitfalls[]`, `qa[]`, `exercise`, `dod[]`, `refs[]`.

## Add a SQL day

Open the right `content/sql-mastery/week-N.js`, add an object to `days`:

```js
{
  day: 31,
  title: 'Day 31 — Topic',
  question: 'The question this lesson answers',
  bullets: ['<strong>Point</strong> …'],
  problem: { title, difficulty, prompt, setup, solution, output: { headers, rows }, reasoning }, // optional
}
```

Day numbers must be unique across the course (validated).

## Add a Python day / part

Python lessons are made of `sections`, each containing `blocks`. Block types: `p` (with optional `k`:
`tip`/`warn`/`clar`/`note`), `ul`, `ol`, `check`, `table`, `code`, `h4`, `note`. Copy an existing day in
`content/python-mastery/part-N.js` as a template.

## Add a whole new course (e.g. "Spark in 30 days")

1. Create `content/spark-mastery/week-1.js` …
2. Register it in `content/index.js` and add its sidebar group in `assets/js/components/sidebar.js`.
3. Add a view in `assets/js/views/` (copy `sql-week.js`), register it in `assets/js/views/index.js`.

## Content checklist

- Unique `id`s (`week-5`, `sql-week-2`, `py-part-3`) — they become the URL hash (`timbal.dev/#week-5`).
- Every code sample runs.
- Run `npm run check`, then open the page in the browser in dark and light mode.
