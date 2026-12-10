/** Tiny DOM + string helpers shared across the app. No dependencies. */

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escape text for safe insertion into HTML (use for ANY user-provided value). */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

/** Remove tags from an HTML string (content fields may contain markup). */
export function stripTags(html) {
  return String(html ?? '').replace(/<[^>]+>/g, '');
}

/**
 * Return a safe http(s) URL or '' — blocks `javascript:` and other schemes
 * for links the visitor types into the job tracker.
 */
export function safeUrl(url) {
  const value = String(url ?? '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return ''; // any other scheme
  return `https://${value}`;
}

export function scrollToId(id, behavior = 'smooth') {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior });
}

/** Debounce for input handlers. */
export function debounce(fn, wait = 120) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
