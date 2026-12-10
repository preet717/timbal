#!/usr/bin/env node
/**
 * Render every page in Node (no browser) and make sure none is empty or leaks
 * template placeholders ("undefined", "[object Object]") into the HTML.   npm test
 */
import { resolveView, viewIds } from '../assets/js/views/index.js';

const bad = [];
for (const id of viewIds) {
  const { html, title } = resolveView(id);
  if (!html || html.length < 500) bad.push(`${id}: suspiciously short output`);
  // Template leaks only: a bare value as the whole text/attribute, e.g. >undefined< or ="NaN".
  // (Lessons legitimately mention NaN / undefined inside sentences.)
  if (/[>"'](undefined)[<"']|\[object Object\]|\$\{/.test(html.replace(/<pre[\s\S]*?<\/pre>/g, '')))
    bad.push(`${id}: template leak (undefined / [object Object] / unresolved \${})`);
  if (/\son(click|change|submit)=/.test(html)) bad.push(`${id}: inline event handler (use data-action)`);
  if (id !== 'home' && !title) bad.push(`${id}: missing page title`);
}
if (bad.length) {
  console.error('✖ smoke test failed:\n' + bad.map((b) => `  - ${b}`).join('\n'));
  process.exit(1);
}
console.log(`✔ rendered ${viewIds.length} pages without problems`);
