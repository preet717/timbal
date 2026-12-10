/** Site footer, driven by content/site.config.js. Empty social links are omitted. */
import site from '../../../content/site.config.js';
import { escapeHtml } from '../lib/dom.js';

const nav = [
  ['sql-week-1', '30-Day SQL'],
  ['py-part-1', '30-Day Python'],
  ['week-1', '12-Week DE Roadmap'],
  ['timetable', 'Timetable & Job OS'],
  ['interview-hub', 'Interview Corner'],
];

const socials = [
  ['github', 'GitHub'],
  ['linkedin', 'LinkedIn'],
  ['x', 'X'],
];

export function renderFooter() {
  const year = new Date().getFullYear();
  const external = socials
    .filter(([key]) => site.social?.[key])
    .map(
      ([key, label]) =>
        `<a href="${escapeHtml(site.social[key])}" target="_blank" rel="noopener noreferrer">${label}</a>`
    );
  if (site.contact?.email) {
    external.push(`<a href="mailto:${escapeHtml(site.contact.email)}">${escapeHtml(site.contact.email)}</a>`);
  }

  return `
    <div class="site-footer-inner">
      <div class="site-footer-brand">
        <a class="brand" href="#home" data-action="navigate" data-view="home">
          <span class="brand-icon" aria-hidden="true">t.</span><span>${escapeHtml(site.name)}</span>
        </a>
        <p>Study notes, interview guides and a job-search system for data engineers.</p>
      </div>
      <nav class="site-footer-links" aria-label="Footer">
        ${nav.map(([id, label]) => `<a href="#${id}" data-action="navigate" data-view="${id}">${escapeHtml(label)}</a>`).join('')}
      </nav>
      <div class="site-footer-meta">
        ${external.length ? `<div class="site-footer-external">${external.join('')}</div>` : ''}
        <small>© ${year} ${escapeHtml(site.author)}. All rights reserved.</small>
      </div>
    </div>`;
}
