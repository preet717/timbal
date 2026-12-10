/**
 * Application entry point (loaded as <script type="module"> from index.html).
 *   content/  →  data          assets/js/views/  →  pages (HTML strings)
 *   core/     →  state/router  assets/js/components/  →  chrome (sidebar, search, …)
 */
import site from '../../content/site.config.js';
import { initActions } from './core/actions.js';
import { configureRouter, startRouter } from './core/router.js';
import { resolveView, viewIds } from './views/index.js';

import './components/interactions.js';
import { renderSidebar } from './components/sidebar.js';
import { buildToc, updateProgressWidget } from './components/toc.js';
import { initSearch } from './components/search.js';
import { initTopbar, syncTopbar, closeMobileNav } from './components/topbar.js';
import { renderFooter } from './components/footer.js';
import { newsletterEnabled } from './components/newsletter.js';

configureRouter({
  views: viewIds,
  resolve: resolveView,
  siteTitle: site.title,
  siteName: site.name,
  afterRender() {
    renderSidebar();
    updateProgressWidget();
    buildToc();
    syncTopbar();
    closeMobileNav();
  },
});

initActions();
initTopbar();
initSearch();

document.getElementById('siteFooter').innerHTML = renderFooter();
document.getElementById('tocNewsletter').hidden = !newsletterEnabled;

startRouter();
