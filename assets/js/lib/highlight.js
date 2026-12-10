/**
 * Lightweight syntax highlighting for code blocks (no external library).
 * Produces <span class="tok-*"> markup; colours live in assets/css/components/code.css.
 */
import { escapeHtml } from './dom.js';

// prettier-ignore
const PY_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue',
  'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in',
  'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with',
  'yield', 'self'
]);
// prettier-ignore
const PY_BUILTINS = new Set([
  'print', 'len', 'range', 'int', 'float', 'str', 'bool', 'list', 'dict', 'set', 'tuple',
  'frozenset', 'type', 'isinstance', 'sorted', 'sum', 'min', 'max', 'abs', 'round', 'enumerate',
  'zip', 'map', 'filter', 'reduce', 'open', 'input', 'any', 'all', 'reversed', 'next', 'iter',
  'super', 'repr', 'format', 'id', 'hash', 'divmod', 'pow', 'chr', 'ord', 'bytes', 'object',
  'Exception', 'ValueError', 'TypeError', 'KeyError', 'IndexError', 'ZeroDivisionError',
  'FileNotFoundError', 'AttributeError', 'RuntimeError', 'StopIteration', 'OSError', 'ImportError',
  'Counter'
]);
const PY_TOKEN_RE =
  /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?''')|((?:[fFrRbBuU]{1,2})?(?:"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(@[A-Za-z_][\w.]*)|(\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)/g;

function highlightPython(code) {
  const re = new RegExp(PY_TOKEN_RE.source, 'g');
  let out = '',
    last = 0,
    prevWord = '',
    m;
  while ((m = re.exec(code)) !== null) {
    out += escapeHtml(code.slice(last, m.index));
    last = re.lastIndex;
    const t = m[0];
    const e = escapeHtml(t);
    if (m[1]) {
      out += `<span class="tok-com">${e}</span>`;
      prevWord = '';
    } else if (m[2] || m[3]) {
      out += `<span class="tok-str">${e}</span>`;
      prevWord = '';
    } else if (m[4]) {
      out += `<span class="tok-fn">${e}</span>`;
      prevWord = '';
    } else if (m[5]) {
      out += `<span class="tok-num">${e}</span>`;
      prevWord = '';
    } else {
      if (PY_KEYWORDS.has(t)) out += `<span class="tok-kw">${e}</span>`;
      else if (prevWord === 'def' || prevWord === 'class' || PY_BUILTINS.has(t))
        out += `<span class="tok-fn">${e}</span>`;
      else out += e;
      prevWord = t;
    }
  }
  out += escapeHtml(code.slice(last));
  return out;
}

export function highlightCode(code, lang) {
  if (lang === 'python') return highlightPython(code);
  let s = escapeHtml(code);
  if (lang === 'sql') {
    s = s.replace(/(--[^\n]*)/g, '<span class="tok-com">$1</span>');
    s = s.replace(/(&#39;[^&#]*?&#39;)/g, '<span class="tok-str">$1</span>');
    s = s.replace(
      /\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|JOIN|LEFT JOIN|INNER JOIN|RIGHT JOIN|FULL OUTER JOIN|CROSS JOIN|LATERAL|ON|AS|WITH|RECURSIVE|UNION ALL|UNION|INTERSECT|EXCEPT|OVER|PARTITION BY|ROWS|RANGE|GROUPS|BETWEEN|PRECEDING|FOLLOWING|UNBOUNDED|CURRENT ROW|CASE|WHEN|THEN|ELSE|END|AND|OR|NOT|IN|IS|NULL|EXISTS|DISTINCT|LIMIT|OFFSET|CREATE TABLE|INSERT INTO|VALUES|UPDATE|SET|DELETE|MERGE INTO|USING|WHEN MATCHED|WHEN NOT MATCHED|FILTER|WINDOW|QUALIFY|OPTIMIZE|VACUUM|DESC|ASC)\b/gi,
      '<span class="tok-kw">$1</span>'
    );
  } else if (lang === 'yaml' || lang === 'json') {
    s = s.replace(/(#[^\n]*)/g, '<span class="tok-com">$1</span>');
    s = s.replace(/(&quot;[^&]*?&quot;)/g, '<span class="tok-str">$1</span>');
  }
  return s;
}
