/**
 * Minimal hash router.  #home, #sql-week-2, #week-5 …
 *
 * The router knows nothing about views: main.js hands it a `resolve(id)` function
 * (returns { id, html, title }) and an `afterRender` hook. That keeps this module free of
 * circular imports — views can import `rerender` without the router importing views.
 */
import { state } from './state.js';

let config = {
  views: [],
  resolve: (id) => ({ id, html: '', title: '' }),
  afterRender: () => {},
  siteTitle: typeof document === 'undefined' ? '' : document.title,
  siteName: '',
};

export function configureRouter(next) {
  config = { ...config, ...next };
}

const routeFromHash = () => window.location.hash.replace(/^#/, '');

export function isValidView(id) {
  return config.views.includes(id);
}

export function renderCurrentView() {
  const container = document.getElementById('contentArea');
  const view = config.resolve(state.currentView);
  state.currentView = view.id;
  container.innerHTML = view.html;
  document.title = view.title ? `${view.title} · ${config.siteName}` : config.siteTitle;
  config.afterRender(view);
}

/** Re-draw the current view (after state changes). Keeps scroll position. */
export const rerender = renderCurrentView;

export function navigate(viewId, { pushHash = true } = {}) {
  state.currentView = viewId;
  if (pushHash && routeFromHash() !== viewId) window.location.hash = viewId;
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/** Navigate, then smooth-scroll to an element inside the new view. */
export function navigateAndScroll(viewId, elementId) {
  navigate(viewId);
  setTimeout(() => {
    document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth' });
  }, 60);
}

export function startRouter() {
  // Back/forward buttons and manual hash edits. Hashes that are not a view id
  // (e.g. in-page anchors like #problem) are left to the browser.
  window.addEventListener('hashchange', () => {
    const id = routeFromHash() || 'home';
    if (isValidView(id) && id !== state.currentView) navigate(id, { pushHash: false });
  });

  const initial = routeFromHash();
  state.currentView = isValidView(initial) ? initial : 'home';
  renderCurrentView();
}
