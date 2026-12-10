/**
 * App chrome: theme toggle, collapsible side panels, mobile navigation drawer,
 * keyboard shortcuts, top-tab highlighting and optional "Book" button.
 */
import site from '../../../content/site.config.js';
import { state, saveState } from '../core/state.js';
import { KEYS, readRaw, writeRaw } from '../core/storage.js';
import { $, $$ } from '../lib/dom.js';
import { openSearch, closeSearch } from './search.js';

/* ---------- theme ---------- */

const THEME_COLORS = { dark: '#0b0e14', light: '#f8fafc' };

export function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  $('#themeIconSun').style.display = state.theme === 'dark' ? 'block' : 'none';
  $('#themeIconMoon').style.display = state.theme === 'light' ? 'block' : 'none';
  $('#themeToggleBtn').setAttribute(
    'aria-label',
    `Switch to ${state.theme === 'dark' ? 'light' : 'dark'} theme`
  );
  $('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[state.theme]);
}

/* ---------- mobile drawer ---------- */

export function openMobileNav() {
  $('#sidebar').classList.add('open');
  $('#drawerBackdrop').classList.add('open');
  $('#mobileMenuBtn').setAttribute('aria-expanded', 'true');
}

export function closeMobileNav() {
  $('#sidebar').classList.remove('open');
  $('#drawerBackdrop').classList.remove('open');
  $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
}

/* ---------- desktop side panels (left nav / right TOC) ---------- */

function applyPanelState() {
  const left = readRaw(KEYS.leftCollapsed) === '1';
  const right = readRaw(KEYS.rightCollapsed) === '1';
  document.body.classList.toggle('left-collapsed', left);
  document.body.classList.toggle('right-collapsed', right);
  [
    ['#toggleLeftSidebarBtn', left],
    ['#toggleRightSidebarBtn', right],
  ].forEach(([sel, collapsed]) => {
    const btn = $(sel);
    btn.classList.toggle('panel-active', !collapsed);
    btn.setAttribute('aria-pressed', String(!collapsed));
  });
}

function togglePanel(key, bodyClass) {
  const next = !document.body.classList.contains(bodyClass);
  writeRaw(key, next ? '1' : '0');
  applyPanelState();
}

/* ---------- top tabs highlight ---------- */

export function syncTopbar() {
  const v = state.currentView;
  const active = {
    home: v === 'home',
    sql: v.startsWith('sql-week-'),
    python: v.startsWith('py-part-'),
    notes: v.startsWith('week-'),
    timetable: v === 'timetable' || v === 'job-os',
    'interview-hub': v === 'interview-hub',
  };
  $$('.top-tab').forEach((tab) => {
    const on = Boolean(active[tab.dataset.tab]);
    tab.classList.toggle('active', on);
    if (on) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  });
}

/* ---------- init ---------- */

export function initTopbar() {
  applyTheme();
  applyPanelState();

  $('#themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });
  $('#openSearchBtn').addEventListener('click', openSearch);
  $('#mobileMenuBtn').addEventListener('click', openMobileNav);
  $('#drawerBackdrop').addEventListener('click', closeMobileNav);
  $('#toggleLeftSidebarBtn').addEventListener('click', () =>
    togglePanel(KEYS.leftCollapsed, 'left-collapsed')
  );
  $('#toggleRightSidebarBtn').addEventListener('click', () =>
    togglePanel(KEYS.rightCollapsed, 'right-collapsed')
  );

  // Optional "Book 1:1" button — only shown when a booking URL is configured
  const book = $('#bookingLink');
  if (site.booking?.url) {
    book.href = site.booking.url;
    $('.book-label', book).textContent = site.booking.label || 'Book 1:1';
    book.hidden = false;
  }

  document.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();
    if (mod && key === 'k') {
      e.preventDefault();
      openSearch();
    } else if (mod && key === 'b') {
      e.preventDefault();
      if (e.shiftKey) togglePanel(KEYS.rightCollapsed, 'right-collapsed');
      else togglePanel(KEYS.leftCollapsed, 'left-collapsed');
    } else if (e.key === 'Escape') {
      closeSearch();
      closeMobileNav();
    }
  });
}
