# timbal.dev

Data Engineering, SQL & Python mastery hub — a 12-week roadmap, 30-day PostgreSQL course, 30-day Python course,
interview Q&A bank, study timetable and job-search tracker.

A **static site with no build step**: plain HTML, CSS and ES modules, deployed by GitHub Pages straight from this repository.

## Quick start

```bash
npm install        # one-time (only installs Prettier for formatting)
npm start          # → http://localhost:8000   (any static server works)
npm run check      # formatting + content validation + render test of every page
```

> Open the site through a server (above), not by double-clicking `index.html`: browsers block ES modules on `file://`.

## Project layout

```
timbal.dev/
├── index.html              Page shell (top bar, sidebar, content slot, search dialog)
├── 404.html                Friendly "not found" page for GitHub Pages
├── CNAME  robots.txt  sitemap.xml  manifest.webmanifest  .nojekyll
│
├── content/                ← EVERYTHING YOU WRITE LIVES HERE (no app code)
│   ├── site.config.js        Name, contact, social links, booking + newsletter switches
│   ├── navigation.js         Sidebar group titles, home-page phases
│   ├── index.js              Registry: lists every lesson file
│   ├── de-roadmap/           week-01.js … week-12.js
│   ├── sql-mastery/          week-1.js … week-4.js
│   ├── python-mastery/       part-1.js … part-4.js
│   └── career/               timetable.js, jobs.js
│
├── assets/
│   ├── css/                  main.css (entry) → tokens, base, layout/, components/
│   ├── js/
│   │   ├── main.js             Entry point
│   │   ├── core/               state, storage, router, declarative actions
│   │   ├── views/              One file per page type → returns HTML
│   │   ├── components/         Sidebar, TOC, search, top bar, footer, toast…
│   │   └── lib/                DOM helpers, syntax highlighter
│   ├── fonts/                Self-hosted Inter + JetBrains Mono (OFL)
│   └── img/                  Favicon, app icons, social-share image
│
├── scripts/                validate-content.mjs, smoke-test.mjs
├── docs/                   ARCHITECTURE.md, ADDING-CONTENT.md
└── .github/                CI workflow, PR template
```

## Everyday tasks

| I want to…                        | Do this                                                 |
| --------------------------------- | ------------------------------------------------------- |
| Fix a typo / improve a lesson     | Edit the file in `content/…`, commit, push              |
| Add a lesson, week or course part | See [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)    |
| Change colours, spacing, fonts    | Edit `assets/css/tokens.css`                            |
| Turn on the "Book 1:1" button     | Set `booking.url` in `content/site.config.js`           |
| Turn on newsletter signup         | Set `newsletter.formAction` in `content/site.config.js` |
| Add footer social links           | Fill `social.*` in `content/site.config.js`             |
| Understand how it works           | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)            |

## Deployment

GitHub Pages deploys from the branch, exactly as before: **Settings → Pages → Deploy from a branch → `main` / (root)**.
The custom domain comes from the `CNAME` file. The `.nojekyll` file stops GitHub from running Jekyll over the site.
The CI workflow (`.github/workflows/ci.yml`) only checks quality; it does not change how the site is published.

## Visitor data

Progress, theme, job-tracker entries and checklist ticks are stored in the visitor's own browser (`localStorage`).
Nothing is sent to a server, and there are no third-party requests (fonts are self-hosted).
