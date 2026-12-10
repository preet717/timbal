/**
 * Generic, content-agnostic interactions used by many views:
 * navigation links, smooth-scroll, FAQ accordions, collapsible drawers, copy-to-clipboard.
 */
import { registerActions, isModifiedClick } from '../core/actions.js';
import { navigate } from '../core/router.js';
import { scrollToId } from '../lib/dom.js';
import { showToast } from './toast.js';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    // Fallback for older browsers / insecure contexts
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_e) {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

registerActions({
  /** <a href="#view" data-action="navigate" data-view="view"> — modifier-clicks open a new tab as normal. */
  navigate: (el, event) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    navigate(el.dataset.view);
  },

  /** Smooth-scroll to an element inside the current page (TOC, day pills). */
  'scroll-to': (el, event) => {
    event.preventDefault();
    scrollToId(el.dataset.target);
  },

  /** Interview-question accordion. */
  'toggle-qa': (el) => {
    const card = el.closest('.qa-card');
    if (!card) return;
    el.setAttribute('aria-expanded', String(card.classList.toggle('open')));
  },

  /** "Show Setup SQL / Solution / Output" drawers. */
  'toggle-drawer': (btn) => {
    const panel = document.getElementById(btn.dataset.target);
    if (!panel) return;
    const isOpen = panel.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.textContent = btn.textContent.replace(isOpen ? 'Show' : 'Hide', isOpen ? 'Hide' : 'Show');
  },

  'copy-code': async (btn) => {
    const code = btn.closest('.code-block')?.querySelector('pre code');
    const ok = await copyText(code ? code.textContent : '');
    if (!ok) return showToast('Copy failed — select the text manually');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    showToast('Code copied to clipboard');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('copied');
    }, 1600);
  },
});
