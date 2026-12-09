import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('legacy-index.html', 'utf8');

const scriptBlocks = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
const scriptBody = scriptBlocks.map((m) => m[1]).find((s) => s.includes('const WEEKS_DATA ='));
if (!scriptBody) throw new Error('Could not find curriculum <script> block in legacy-index.html');

function extractArrayConst(source, constName) {
  const decl = `const ${constName} =`;
  const start = source.indexOf(decl);
  if (start === -1) throw new Error(`Could not find "${decl}"`);
  const arrayStart = source.indexOf('[', start + decl.length);

  let depth = 0;
  let quote = null;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = arrayStart; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];

    if (inLineComment) { if (ch === '\n') inLineComment = false; continue; }
    if (inBlockComment) { if (ch === '*' && next === '/') { inBlockComment = false; i++; } continue; }
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
      continue;
    }

    if (ch === '/' && next === '/') { inLineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { inBlockComment = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) return source.slice(arrayStart, i + 1);
    }
  }
  throw new Error(`Unterminated array for ${constName}`);
}

const WEEKS_DATA = vm.runInNewContext(`(${extractArrayConst(scriptBody, 'WEEKS_DATA')})`);
const SQL_WEEKS_DATA = vm.runInNewContext(`(${extractArrayConst(scriptBody, 'SQL_WEEKS_DATA')})`);
const PYTHON_PARTS_DATA = vm.runInNewContext(`(${extractArrayConst(scriptBody, 'PYTHON_PARTS_DATA')})`);

const ensureDir = (dir) => fs.mkdirSync(dir, { recursive: true });
ensureDir('public/diagrams');
ensureDir('src/content/docs/de-roadmap');
ensureDir('src/content/docs/sql-30-days');
ensureDir('src/content/docs/python-30-days');

const decodeEntities = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

// Converts inline HTML safely to MDX-compliant Markdown
function toMdx(raw = '') {
  const codeTokens = [];
  let s = String(raw)
    .replace(/<br\s*\/?>/gi, '<br />')
    .replace(/<code>([\s\S]*?)<\/code>/gi, (_, inner) => {
      const text = decodeEntities(inner);
      const fence = text.includes('`') ? '``' : '`';
      const pad = text.startsWith('`') || text.endsWith('`') ? ' ' : '';
      const token = `__CODE_TOKEN_${codeTokens.length}__`;
      codeTokens.push(`${fence}${pad}${text}${pad}${fence}`);
      return token;
    });

  // Escape raw braces and stray < outside allowed tags
  s = s
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/<(?!\/?(?:strong|em|b|i|br\s*\/|a\b|sup|sub)\b)/gi, '&lt;');

  return s.replace(/__CODE_TOKEN_(\d+)__/g, (_, i) => codeTokens[Number(i)]);
}

const mdTable = (headers = [], rows = []) => {
  const cell = (v) => toMdx(v).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  return [
    `| ${headers.map(cell).join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`),
  ].join('\n');
};

const yamlStr = (s = '') => JSON.stringify(String(s));

// 1. Export 12-Week DE Roadmap
for (const w of WEEKS_DATA) {
  const num = String(w.num).padStart(2, '0');
  let diagramBlock = '';
  if (w.diagramSvg) {
    fs.writeFileSync(`public/diagrams/week-${num}.svg`, w.diagramSvg.trim(), 'utf8');
    diagramBlock = `\n![${w.diagramCaption || w.title}](/diagrams/week-${num}.svg)\n\n*${toMdx(w.diagramCaption || '')}*\n`;
  }

  const extraTableBlock = w.extraTable ? `\n${mdTable(w.extraTable.headers, w.extraTable.rows)}\n` : '';

  const mdx = `---
title: ${yamlStr(w.title)}
description: ${yamlStr(w.tagline)}
sidebar:
  order: ${w.num}
  label: ${yamlStr(`W${w.num}: ${w.shortTitle}`)}
---

import DoDChecklist from '../../../components/DoDChecklist.astro';

## The Problem

${toMdx(w.problem)}

## Under the Hood

${w.underTheHood.map((b) => `- ${toMdx(b)}`).join('\n')}
${extraTableBlock}${diagramBlock}
## Production Reference Code

\`\`\`${w.codeLang || 'sql'} title="${w.codeTitle}"
${w.code}
\`\`\`

## Common Pitfalls

${w.pitfalls.map((p) => `- **${toMdx(p.tag)}:** ${toMdx(p.text)}`).join('\n')}

## Interview Q&A

${w.qa.map((item) => `<details>\n<summary><strong>${toMdx(item.q)}</strong></summary>\n\n${toMdx(item.a)}\n</details>`).join('\n\n')}

## Hands-On Exercise

${toMdx(w.exercise)}

## Definition of Done

<DoDChecklist id="de-week-${num}" items={${JSON.stringify(w.dod)}} />
`;
  fs.writeFileSync(`src/content/docs/de-roadmap/week-${num}.mdx`, mdx, 'utf8');
}

// 2. Export 30-Day SQL Mastery
for (const sw of SQL_WEEKS_DATA) {
  const daysMdx = sw.days.map((d) => {
    const bullets = (d.bullets || []).map((b) => `- ${toMdx(b)}`).join('\n');
    const tbl = d.table ? `\n${mdTable(d.table.headers, d.table.rows)}\n` : '';
    const codeSec = d.code ? `\n\`\`\`sql title="${d.codeTitle || `day${d.day}.sql`}"\n${d.code}\n\`\`\`\n` : '';
    const probSec = d.problem
      ? `\n<ProblemDrawer title={${JSON.stringify(d.problem.title)}} difficulty={${JSON.stringify(d.problem.difficulty)}} prompt={${JSON.stringify(d.problem.prompt)}}>
<details>
<summary>Setup Schema & Sample Data</summary>

\`\`\`sql
${d.problem.setup}
\`\`\`
</details>

<details>
<summary>Reference Solution & Expected Output</summary>

\`\`\`sql
${d.problem.solution}
\`\`\`

${d.problem.output ? mdTable(d.problem.output.headers, d.problem.output.rows) : ''}

**Reasoning:** ${toMdx(d.problem.reasoning)}
</details>
</ProblemDrawer>`
      : '';

    return `## ${toMdx(d.title)}\n\n> **Core question:** ${toMdx(d.question)}\n\n${bullets}\n${tbl}${codeSec}${probSec}`;
  }).join('\n\n---\n\n');

  const mdx = `---
title: ${yamlStr(sw.title)}
description: ${yamlStr(sw.subtitle)}
sidebar:
  order: ${sw.weekNum}
  label: ${yamlStr(`${sw.shortTitle} (${sw.rangeLabel})`)}
---

import ProblemDrawer from '../../../components/ProblemDrawer.astro';

:::tip[Key Ideas to Carry Forward]
${sw.carryIdeas.map((c) => `- ${toMdx(c)}`).join('\n')}
:::

${daysMdx}

## Common Mistakes

${sw.commonMistakes.map((m) => `- ${toMdx(m)}`).join('\n')}
`;
  fs.writeFileSync(`src/content/docs/sql-30-days/week-${sw.weekNum}.mdx`, mdx, 'utf8');
}

// 3. Export 30-Day Python Mastery
function renderPyBlock(b, partNum, checkCounter) {
  if (b.t === 'p') {
    if (b.k === 'tip') return `:::tip\n${toMdx(b.h)}\n:::`;
    if (b.k === 'warn') return `:::caution\n${toMdx(b.h)}\n:::`;
    if (b.k === 'clar' || b.k === 'note') return `:::note\n${toMdx(b.h)}\n:::`;
    return toMdx(b.h);
  }
  if (b.t === 'h4') return `#### ${toMdx(b.h)}`;
  if (b.t === 'ul') return (b.items || []).map((i) => `- ${toMdx(i)}`).join('\n');
  if (b.t === 'ol') return (b.items || []).map((i, idx) => `${idx + 1}. ${toMdx(i)}`).join('\n');
  if (b.t === 'table') return mdTable(b.head, b.rows);
  if (b.t === 'code') return `\`\`\`${b.lang || 'python'}\n${b.code}\n\`\`\``;
  if (b.t === 'check') {
    const id = `py-p${partNum}-chk-${checkCounter.n++}`;
    return `<DoDChecklist id=${JSON.stringify(id)} items={${JSON.stringify(b.items)}} />`;
  }
  return '';
}

for (const part of PYTHON_PARTS_DATA) {
  const checkCounter = { n: 0 };
  const overview = part.overview ? renderPyBlock(part.overview, part.partNum, checkCounter) : '';

  const renderSections = (sections = []) =>
    sections.map((sec) => {
      const heading = sec.title ? `### ${sec.num ? `${sec.num} ` : ''}${toMdx(sec.title)}\n\n` : '';
      const body = (sec.blocks || []).map((b) => renderPyBlock(b, part.partNum, checkCounter)).filter(Boolean).join('\n\n');
      return `${heading}${body}`;
    }).join('\n\n');

  const daysMdx = (part.days || []).map((d) => {
    const takeaways = d.takeaways?.length
      ? `\n\n:::tip[Key Takeaways]\n${d.takeaways.map((t) => `- ${toMdx(t)}`).join('\n')}\n:::`
      : '';
    return `## ${toMdx(d.title)}\n\n> **Core question:** ${toMdx(d.question)}\n\n${renderSections(d.sections)}${takeaways}`;
  }).join('\n\n---\n\n');

  const extrasMdx = (part.extras || []).map((ex) => `## ${toMdx(ex.title)}\n\n${renderSections(ex.sections)}`).join('\n\n---\n\n');

  const mdx = `---
title: ${yamlStr(part.title)}
description: ${yamlStr(part.subtitle.replace(/<[^>]+>/g, ''))}
sidebar:
  order: ${part.partNum}
  label: ${yamlStr(`${part.shortTitle} (${part.rangeLabel})`)}
---

import DoDChecklist from '../../../components/DoDChecklist.astro';

${overview}

${daysMdx}

${extrasMdx ? `---\n\n${extrasMdx}` : ''}
`;
  fs.writeFileSync(`src/content/docs/python-30-days/part-${part.partNum}.mdx`, mdx, 'utf8');
}

console.log(`Exported ${WEEKS_DATA.length} DE weeks, ${SQL_WEEKS_DATA.length} SQL weeks, ${PYTHON_PARTS_DATA.length} Python parts.`);