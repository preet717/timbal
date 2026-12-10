# Architecture

**Goal:** a site anyone can maintain with a text editor — no bundler, no framework, nothing to upgrade except content.

## Data flow

```
content/*.js  ──►  views/*.js (pure functions → HTML string)  ──►  #contentArea
                         ▲                                   │
                core/state.js  (progress, jobs, theme)       ├─►  components/sidebar.js, toc.js
                         ▲                                   └─►  document.title
                core/router.js (#hash ↔ view)
```

- **Views are pure**: `renderWeek(week)` returns a string. They never touch the DOM, which is why
  `scripts/smoke-test.mjs` can render every page in Node.
- **No inline JavaScript.** Markup declares intent with data attributes and `core/actions.js` dispatches them:

  ```html
  <button data-action="toggle-drawer" data-target="panel-1">…</button>
  <input type="checkbox" data-change="toggle-dod" data-key="week-1-dod-0" />
  <form data-submit="job-save">…</form>
  ```

  Handlers are registered with `registerActions({ 'toggle-drawer': (el, event) => … })`. This keeps the door open
  for a strict Content-Security-Policy and means there are no globals.

- **Routing** is hash-based (`#week-5`). Links are real `<a href="#week-5">` elements, so open-in-new-tab and
  copy-link work. Hashes that are not a page id (e.g. in-page anchors) are ignored by the router.
- **Persistence**: `core/storage.js` wraps `localStorage` (keys unchanged since v1, so visitors keep progress).

## CSS

`assets/css/main.css` imports files in cascade order. Colours, radii, fonts and layout sizes are CSS variables in
`tokens.css`; light theme overrides them under `[data-theme='light']`.

## Known limitation: hash routes and search engines

Search engines treat everything after `#` as the same page, so individual lessons are not indexed separately.
If organic search traffic matters, the natural next step is **one real URL per lesson**. The content layout here is
already compatible with a static-site generator such as Astro or Eleventy: each `content/**/*.js` file maps to one
page, and the view functions can become templates.

## Optional later upgrades

- Bundle/minify CSS+JS with Vite or esbuild (currently ~60 small files over HTTP/2).
- Lazy-load course data per page instead of at start-up (~700 KB of lesson text is loaded once, then cached).
- Generate a sitemap with one URL per lesson (after moving to real URLs).
