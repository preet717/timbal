/**
 * Site-wide settings. Edit this file to change branding, contact details and
 * to switch optional features (booking, newsletter, social links) on or off.
 *
 * Optional features are HIDDEN until configured, so visitors never see a
 * half-working button.
 */
export default {
  name: 'timbal.dev',
  title: 'Timbal.dev — Data Engineering, SQL & Python Mastery Hub',
  tagline: 'DE, SQL & Python Hub',
  description:
    'Production-grade 12-week Data Engineering roadmap, 30-Day PostgreSQL 14+ SQL Mastery and 30-Day Python for Data Engineering study notes, interview guides, timetable, and job search OS.',
  url: 'https://timbal.dev',
  author: 'Timbal',

  contact: {
    email: 'hello@timbal.dev',
  },

  /** Leave a value empty ('') to hide that link in the footer. */
  social: {
    github: '', // e.g. 'https://github.com/your-handle'
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
    x: '', // e.g. 'https://x.com/your-handle'
  },

  /**
   * "Book 1:1" button in the top bar. Paste your Topmate / Cal.com / Calendly
   * link. Empty string = button is hidden.
   */
  booking: {
    url: '',
    label: 'Book 1:1',
  },

  /**
   * Newsletter signup. Works with any provider that accepts a plain HTML form
   * POST (Buttondown, Kit/ConvertKit, Mailchimp, Formspree, ...). Paste the
   * provider's form action URL. Empty string = signup boxes are hidden.
   *
   *   Buttondown: 'https://buttondown.com/api/emails/embed-subscribe/<username>'
   */
  newsletter: {
    formAction: '',
    emailField: 'email',
    heading: 'Timbal Weekly Data Engineering Dispatch',
    blurb:
      'One deep-dive architecture note, 2 real SQL/PySpark interview drills, and job-search tactics every Sunday. Zero fluff.',
  },
};
