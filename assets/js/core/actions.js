/**
 * Declarative event handling.
 *
 * Markup says WHAT should happen (no inline JavaScript, so the site can use a strict CSP):
 *
 *   <button data-action="toggle-drawer" data-target="panel-1">…</button>
 *   <input  data-change="toggle-dod"   data-key="week-1-dod-0" type="checkbox">
 *   <form   data-submit="job-save">…</form>
 *
 * Modules register handlers once with registerActions({...}); every handler
 * receives (element, event). Attributes on the element are the arguments.
 */
const registry = new Map();

export function registerActions(map) {
  Object.entries(map).forEach(([name, handler]) => {
    if (registry.has(name)) console.warn(`[actions] "${name}" registered twice`);
    registry.set(name, handler);
  });
}

function dispatch(attribute, event) {
  const el = event.target instanceof Element ? event.target.closest(`[${attribute}]`) : null;
  if (!el) return;
  const name = el.getAttribute(attribute);
  const handler = registry.get(name);
  if (!handler) {
    console.warn(`[actions] no handler for "${name}"`);
    return;
  }
  handler(el, event);
}

export function initActions(root = document) {
  root.addEventListener('click', (e) => dispatch('data-action', e));
  root.addEventListener('change', (e) => dispatch('data-change', e));
  root.addEventListener('submit', (e) => dispatch('data-submit', e));
}

/** True when the click should be left to the browser (new tab, download, etc.). */
export function isModifiedClick(event) {
  return event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}
