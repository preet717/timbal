/**
 * 12-Week Data Engineering Roadmap — Week 1
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-1',
  num: 1,
  month: 1,
  shortTitle: 'SQL & Query Optimization',
  title: 'Week 1 — SQL & Query Optimization',
  guideTitle: 'SQL Interview Patterns',
  tagline:
    'Master analytical window functions, recursive graph queries, execution plans, indexing, and anti-join semantics.',
  problem:
    'Analytical databases routinely require deduplication, rolling 7-day metrics, sessionization, hierarchical rollups, and finding missing records across billions of rows. Naive self-joins and correlated subqueries trigger O(N²) execution plans, spilling to disk and timing out in production—and failing technical screens.',
  underTheHood: [
    '<strong>Logical Execution Order:</strong> SQL does not execute top-to-bottom. The engine evaluates <code>FROM / JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>WINDOW</code> → <code>SELECT</code> → <code>DISTINCT</code> → <code>ORDER BY</code> → <code>LIMIT</code>. This explains why you cannot filter a window function directly in <code>WHERE</code> (use a CTE or <code>QUALIFY</code>).',
    '<strong>Window Frames &amp; Partitioning:</strong> Window functions sort data within each <code>PARTITION BY</code> bucket. <code>ROWS BETWEEN 6 PRECEDING AND CURRENT ROW</code> counts physical rows, whereas <code>RANGE</code> groups peer ties by value (e.g., 7 calendar days even with gaps).',
    '<strong>Execution Plans (<code>EXPLAIN ANALYZE</code>):</strong> Inspect actual rows vs. estimated rows (stale statistics cause bad plans). Watch for <em>Seq Scan</em> on large filtered tables, <em>Nested Loop</em> joins exploding on high cardinality (prefer <em>Hash Join</em> or <em>Merge Join</em>), and <em>External Merge Disk</em> sorts.',
    '<strong>B-Tree vs. BRIN Indexes &amp; Partitioning:</strong> B-Tree stores pointers for every key (ideal for high-selectivity point lookups). <strong>BRIN</strong> (Block Range Index) stores only min/max per 128-page block—tiny footprint, ideal for append-only time-series tables. Range partitioning on <code>event_date</code> enables <em>partition pruning</em> so queries skip irrelevant files entirely.',
    '<strong>Anti-Joins &amp; Semi-Joins:</strong> Use <code>NOT EXISTS</code> (Anti-Join) instead of <code>NOT IN</code>. If the subquery in <code>NOT IN</code> returns even a single <code>NULL</code>, the entire predicate evaluates to <code>UNKNOWN</code> and returns zero rows.',
  ],
  diagramSvg: `
          <svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="#818cf8"/></marker></defs>
            <rect x="8" y="38" width="110" height="58" rx="8" fill="#1e293b" stroke="#6366f1" stroke-width="1.5"/>
            <text x="63" y="63" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">1. FROM / JOIN</text>
            <text x="63" y="80" fill="#94a3b8" font-size="9.5" text-anchor="middle">Prune partitions</text>
            <line x1="118" y1="67" x2="144" y2="67" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr1)"/>
            <rect x="148" y="38" width="106" height="58" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="201" y="63" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">2. WHERE</text>
            <text x="201" y="80" fill="#94a3b8" font-size="9.5" text-anchor="middle">Index / BRIN filter</text>
            <line x1="254" y1="67" x2="280" y2="67" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr1)"/>
            <rect x="284" y="38" width="118" height="58" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="1.5"/>
            <text x="343" y="63" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">3. GROUP / HAV.</text>
            <text x="343" y="80" fill="#94a3b8" font-size="9.5" text-anchor="middle">Hash Aggregate</text>
            <line x1="402" y1="67" x2="428" y2="67" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr1)"/>
            <rect x="432" y="38" width="132" height="58" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="498" y="63" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">4. WINDOW / SEL.</text>
            <text x="498" y="80" fill="#94a3b8" font-size="9.5" text-anchor="middle">RANK, LAG, Frames</text>
            <line x1="564" y1="67" x2="590" y2="67" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr1)"/>
            <rect x="594" y="38" width="154" height="58" rx="8" fill="#1e293b" stroke="#fb7185" stroke-width="1.5"/>
            <text x="671" y="63" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">5. ORDER / LIMIT</text>
            <text x="671" y="80" fill="#94a3b8" font-size="9.5" text-anchor="middle">Top-N Heap Sort</text>
            <text x="380" y="132" fill="#94a3b8" font-size="10.5" text-anchor="middle">SQL Logical Query Evaluation Pipeline — Filter early (WHERE) before sorting/windowing</text>
          </svg>`,
  diagramCaption:
    'Logical SQL evaluation order and where partition pruning, indexes, and window functions execute.',
  codeTitle: 'sql/interview_patterns.sql',
  codeLang: 'sql',
  code: `-- 1. Rolling 7-Day Revenue & Deduplication with Window Functions
WITH daily_rev AS (
    SELECT
        order_date,
        customer_id,
        SUM(amount_usd) AS daily_total,
        ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn
    FROM fact_orders
    WHERE order_date >= CURRENT_DATE - INTERVAL '90 days'
    GROUP BY order_date, customer_id
)
SELECT
    order_date,
    customer_id,
    daily_total,
    LAG(daily_total, 1, 0) OVER (PARTITION BY customer_id ORDER BY order_date) AS prev_day,
    SUM(daily_total) OVER (
        PARTITION BY customer_id
        ORDER BY order_date
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS rolling_7d_rev
FROM daily_rev;

-- 2. Recursive CTE: Org Chart Hierarchy Traversal
WITH RECURSIVE org_tree AS (
    SELECT emp_id, manager_id, full_name, 1 AS depth, ARRAY[emp_id] AS path
    FROM employees
    WHERE manager_id IS NULL
    UNION ALL
    SELECT e.emp_id, e.manager_id, e.full_name, t.depth + 1, t.path || e.emp_id
    FROM employees e
    JOIN org_tree t ON e.manager_id = t.emp_id
    WHERE NOT (e.emp_id = ANY(t.path)) -- cycle guard
)
SELECT * FROM org_tree ORDER BY depth, emp_id;

-- 3. Safe Anti-Join (immune to NULL traps unlike NOT IN)
SELECT c.customer_id
FROM dim_customers c
WHERE NOT EXISTS (
    SELECT 1 FROM fact_orders o
    WHERE o.customer_id = c.customer_id
      AND o.order_date >= DATE '2026-01-01'
);`,
  pitfalls: [
    {
      tag: 'Performance',
      text: "Wrapping indexed columns in functions like WHERE YEAR(created_at) = 2026 disables index & partition pruning (non-SARGable). Rewrite as created_at >= '2026-01-01' AND created_at < '2027-01-01'.",
    },
    {
      tag: 'Correctness (NULLs)',
      text: 'NOT IN returns 0 rows if any subquery value is NULL. Always prefer NOT EXISTS or LEFT JOIN ... WHERE right.key IS NULL.',
    },
    {
      tag: 'Memory & Spill',
      text: 'High-cardinality DISTINCT or ORDER BY without supporting indexes causes external disk sorts. Check EXPLAIN (ANALYZE, BUFFERS) for temp written blocks.',
    },
    {
      tag: 'Rank Ties',
      text: 'RANK() skips numbers after ties (1,1,3); DENSE_RANK() does not (1,1,2); ROW_NUMBER() breaks ties arbitrarily unless ORDER BY is deterministic.',
    },
  ],
  qa: [
    {
      q: 'What is the difference between ROWS and RANGE in a window frame clause?',
      a: "<strong>ROWS</strong> defines the frame by a fixed physical offset of rows relative to the current row (e.g., <code>ROWS BETWEEN 6 PRECEDING AND CURRENT ROW</code>). <strong>RANGE</strong> defines the frame logically by value—so duplicate ORDER BY values (ties) are included together, and you can use intervals like <code>RANGE BETWEEN INTERVAL '6 days' PRECEDING AND CURRENT ROW</code> even when dates have gaps.",
    },
    {
      q: 'Why did my query do a Sequential Scan even though an index exists on the filtered column?',
      a: 'The query planner skips an index when: (1) selectivity is low (e.g., >10–15% of the table matches), making sequential I/O cheaper than random index lookups; (2) the predicate is non-SARGable (e.g., <code>LOWER(email) = ...</code>); (3) table statistics are stale (run <code>ANALYZE</code>); or (4) implicit type casting occurs between column and literal.',
    },
    {
      q: 'When would you choose a BRIN index over a B-Tree index?',
      a: 'Choose <strong>BRIN</strong> for massive, append-only tables where values correlate physically with disk order (e.g., <code>event_timestamp</code> in an immutable log table). A BRIN index can be 1000x smaller than a B-Tree while still pruning 99% of disk blocks. Use B-Tree for random point lookups, joins, and unique constraints.',
    },
    {
      q: 'How do you prevent infinite loops in a Recursive CTE?',
      a: 'Track visited node IDs in an array/path column and add a guard predicate <code>WHERE NOT (child.id = ANY(tree.path))</code>, plus an optional <code>depth &lt; 20</code> hard cap. PostgreSQL 14+ also supports the native <code>CYCLE id SET is_cycle USING path</code> clause.',
    },
  ],
  exercise:
    'Solve 40 medium-to-hard SQL problems (focusing on top-N per group, retention cohorts, gaps-and-islands, and running totals), run <code>EXPLAIN ANALYZE</code> on a 1M-row Postgres table with B-Tree vs. Range Partitioning, and publish your <strong>SQL Interview Patterns</strong> guide.',
  dod: [
    'Can explain and implement RANK, DENSE_RANK, ROW_NUMBER, LEAD/LAG, and rolling frames without assistance.',
    'Can read EXPLAIN ANALYZE output and diagnose Seq Scans, Hash vs. Nested Loop joins, and partition pruning.',
    'Notes and 40 solved SQL patterns are committed and live on timbal.dev.',
  ],
  refs: [
    {
      label: 'PostgreSQL Window Functions Docs',
      url: 'https://www.postgresql.org/docs/current/tutorial-window.html',
    },
    { label: 'Use The Index, Luke — SQL Indexing Guide', url: 'https://use-the-index-luke.com/' },
  ],
};
