/**
 * Newsletter signup box. Renders NOTHING until `newsletter.formAction` is set in
 * content/site.config.js — so visitors never see a form that does not work.
 * Uses a plain HTML form POST: works with Buttondown, Kit, Mailchimp, Formspree…
 */
import site from '../../../content/site.config.js';
import { escapeHtml } from '../lib/dom.js';
import { registerActions } from '../core/actions.js';

export const newsletterEnabled = Boolean(site.newsletter?.formAction);

export function renderNewsletter() {
  if (!newsletterEnabled) return '';
  const { formAction, emailField = 'email', heading, blurb } = site.newsletter;
  return `
        <section class="newsletter-box" id="newsletter-section">
          <div style="flex:1; min-width:250px;">
            <span class="badge indigo" style="margin-bottom:0.45rem;">Weekly Dispatch • @${escapeHtml(site.name)}</span>
            <h3 style="margin:0 0 0.3rem; font-size:1.15rem;">${escapeHtml(heading)}</h3>
            <p style="margin:0; font-size:0.87rem; color:var(--text-secondary);">${escapeHtml(blurb)}</p>
          </div>
          <form class="newsletter-form" action="${escapeHtml(formAction)}" method="post" target="_blank" rel="noopener">
            <input type="email" name="${escapeHtml(emailField)}" class="input" placeholder="you@company.com" required aria-label="Email address" autocomplete="email" />
            <button type="submit" class="btn-cta">Join Free</button>
          </form>
        </section>`;
}

registerActions({
  'scroll-newsletter': () =>
    document.getElementById('newsletter-section')?.scrollIntoView({ behavior: 'smooth' }),
});
