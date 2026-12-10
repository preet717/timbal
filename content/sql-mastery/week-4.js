/**
 * 30-Day SQL Mastery (PostgreSQL 14+) — Week 4
 * Content only: rendered by assets/js/views/sql-week.js
 */
export default {
  id: 'sql-week-4',
  weekNum: 4,
  shortTitle: 'SQL Week 4: Advanced & Capstone',
  rangeLabel: 'Days 23–30',
  title: 'SQL Week 4 — Advanced Patterns, Performance & Capstone (Days 23–30)',
  subtitle:
    'Time-series frames, Gaps & Islands, Pivot/Unpivot, Many-to-Many relational division, Recursive CTEs, EXPLAIN ANALYZE performance tuning, Cohort Retention, Market-Basket, and Capstones.',
  carryIdeas: [
    '<strong>Gaps &amp; Islands:</strong> <code>date - ROW_NUMBER()::int</code> is constant within an unbroken streak and changes at every gap.',
    '<strong>Co-occurrence pairs:</strong> Self-join on group ID with <code>id1 &lt; id2</code> produces each pair exactly once without self-pairs.',
    '<strong>Performance &amp; Correctness:</strong> Sargable half-open ranges, parenthesised <code>OR</code>s, named columns, and <code>EXPLAIN (ANALYZE, BUFFERS)</code>.',
  ],
  days: [
    {
      day: 23,
      title: 'Day 23 — Running Totals & Moving Averages',
      question: 'How do I build cumulative and rolling metrics with the right frame?',
      bullets: [
        '<strong>Why moving averages need an explicit frame:</strong> Default frame with <code>ORDER BY</code> is cumulative (from partition start), so <code>AVG(x) OVER (ORDER BY d)</code> is a <em>running</em> average, not a rolling one.',
        '<strong>N-period rolling average:</strong> <code>ROWS BETWEEN (N-1) PRECEDING AND CURRENT ROW</code>. In PostgreSQL, <code>AVG(integer)</code> returns <code>numeric</code> (no truncation).',
      ],
      problem: {
        title: 'Interview Problem: Daily Sales Running Total + 3-Day Moving Average',
        difficulty: 'Medium',
        prompt:
          'Compute running_total and 3-day moving_avg_3d (2 decimals) over 12 consecutive days of sales.',
        setup: `CREATE TABLE daily_sales (sale_date DATE, revenue NUMERIC(10,2));
INSERT INTO daily_sales VALUES ('2024-01-01',1200),('2024-01-02',980),('2024-01-03',1450),('2024-01-04',870),('2024-01-05',1320),('2024-01-06',1680),('2024-01-07',2100),('2024-01-08',1550),('2024-01-09',1890),('2024-01-10',2250),('2024-01-11',1780),('2024-01-12',2340);`,
        solution: `SELECT sale_date, revenue,
       SUM(revenue) OVER (ORDER BY sale_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       ROUND(AVG(revenue) OVER (ORDER BY sale_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3d
FROM daily_sales
ORDER BY sale_date;`,
        output: {
          headers: ['sale_date', 'revenue', 'running_total', 'moving_avg_3d'],
          rows: [
            ['2024-01-01', '1200.00', '1200.00', '1200.00'],
            ['2024-01-02', '980.00', '2180.00', '1090.00'],
            ['2024-01-03', '1450.00', '3630.00', '1210.00'],
            ['2024-01-12', '2340.00', '19410.00', '2123.33'],
          ],
        },
        reasoning:
          'Day 12 moving avg = (2250 + 1780 + 2340) / 3 = 2123.33. Explicit ROWS frame protects against duplicate dates.',
      },
    },
    {
      day: 24,
      title: 'Day 24 — Gaps and Islands',
      question: 'How do I find unbroken streaks and the gaps between them?',
      bullets: [
        '<strong>Constant-key trick:</strong> <code>login_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date))::int</code> produces a constant date within each streak. Cast <code>ROW_NUMBER()</code> (bigint) to <code>int</code>.',
        '<strong>Duplicate-date trap:</strong> Multiple logins on the same day break <code>ROW_NUMBER</code> — deduplicate first with <code>SELECT DISTINCT</code> or use <code>DENSE_RANK()</code>.',
        '<strong>Alternative:</strong> Flag breaks with <code>LAG</code> (0 if consecutive, 1 if gap), then take a running <code>SUM</code> of flags as <code>island_id</code>.',
      ],
      problem: {
        title: 'Interview Problem: Login Streaks for User 42',
        difficulty: 'Medium',
        prompt:
          'Return streak_start, streak_end, and streak_length_days for every consecutive login streak of user 42.',
        setup: `CREATE TABLE user_logins (user_id INT, login_date DATE);
INSERT INTO user_logins VALUES (42,'2024-01-01'),(42,'2024-01-02'),(42,'2024-01-03'),(42,'2024-01-04'),(42,'2024-01-07'),(42,'2024-01-08'),(42,'2024-01-09'),(42,'2024-01-12'),(42,'2024-01-13'),(42,'2024-01-14'),(42,'2024-01-15'),(42,'2024-01-16'),(42,'2024-01-18'),(42,'2024-01-21'),(42,'2024-01-22');`,
        solution: `WITH login_groups AS (
    SELECT user_id, login_date,
           login_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date))::int AS island_key
    FROM user_logins
    WHERE user_id = 42
)
SELECT MIN(login_date) AS streak_start,
       MAX(login_date) AS streak_end,
       COUNT(*)        AS streak_length_days
FROM login_groups
GROUP BY user_id, island_key
ORDER BY streak_start;`,
        output: {
          headers: ['streak_start', 'streak_end', 'streak_length_days'],
          rows: [
            ['2024-01-01', '2024-01-04', '4'],
            ['2024-01-07', '2024-01-09', '3'],
            ['2024-01-12', '2024-01-16', '5'],
            ['2024-01-18', '2024-01-18', '1'],
            ['2024-01-21', '2024-01-22', '2'],
          ],
        },
        reasoning: 'Total 4+3+5+1+2 = 15 logins. Single-day login (Jan 18) is an island of length 1.',
      },
    },
    {
      day: 25,
      title: 'Day 25 — Pivot and Unpivot',
      question: 'How do I reshape long data to wide and back?',
      bullets: [
        "<strong>Pivot (long → wide):</strong> <code>MAX(CASE WHEN subject='Math' THEN score END)</code> or <code>MAX(score) FILTER (WHERE ...)</code> with <code>GROUP BY</code>. PostgreSQL has no <code>PIVOT</code> keyword (<code>tablefunc</code> extension provides <code>crosstab</code>).",
        "<strong>Unpivot (wide → long):</strong> <code>CROSS JOIN LATERAL (VALUES ('Math', w.math_score), ('English', w.english_score)) AS u(subject, score)</code> or multi-argument <code>UNNEST</code>.",
      ],
      problem: {
        title: 'Interview Problem: Exam Scores to Report Card',
        difficulty: 'Easy/Medium',
        prompt:
          'Pivot exam_scores into one row per student with math_score, english_score, science_score, and total_score.',
        setup: `CREATE TABLE exam_scores (student_id INT, student_name VARCHAR(50), subject VARCHAR(30), score INT);
INSERT INTO exam_scores VALUES (1,'Alice','Math',92),(1,'Alice','English',88),(1,'Alice','Science',95),(2,'Bob','Math',78),(2,'Bob','English',82),(2,'Bob','Science',71),(3,'Carol','Math',95),(3,'Carol','English',91),(3,'Carol','Science',89),(4,'David','Math',65),(4,'David','English',72),(4,'David','Science',68);`,
        solution: `SELECT student_name,
       MAX(CASE WHEN subject = 'Math'    THEN score END) AS math_score,
       MAX(CASE WHEN subject = 'English' THEN score END) AS english_score,
       MAX(CASE WHEN subject = 'Science' THEN score END) AS science_score,
       SUM(score) AS total_score
FROM exam_scores
GROUP BY student_id, student_name
ORDER BY student_name;`,
        output: {
          headers: ['student_name', 'math_score', 'english_score', 'science_score', 'total_score'],
          rows: [
            ['Alice', '92', '88', '95', '275'],
            ['Bob', '78', '82', '71', '231'],
            ['Carol', '95', '91', '89', '275'],
            ['David', '65', '72', '68', '205'],
          ],
        },
        reasoning:
          'Must GROUP BY both student_id and student_name because exam_scores has no primary key making student_name functionally dependent.',
      },
    },
    {
      day: 26,
      title: 'Day 26 — Many-to-Many & Bridge Tables',
      question: 'How do I query through a junction table, including "enrolled in ALL of these"?',
      bullets: [
        '<strong>Bridge design:</strong> Composite PK <code>(student_id, course_id)</code> + FKs to both parents prevents duplicate pairs.',
        '<strong>Relational Division ("has ALL N"):</strong> Filter to the N targets, <code>GROUP BY entity_id</code>, and assert <code>HAVING COUNT(DISTINCT target_col) = N</code> (or use <code>INTERSECT</code>).',
      ],
      problem: {
        title: 'Interview Problem: Students in BOTH Machine Learning & SQL Fundamentals',
        difficulty: 'Medium',
        prompt:
          'Return student_name and total_courses (across ALL courses) for students enrolled in BOTH Machine Learning and SQL Fundamentals.',
        setup: `CREATE TABLE students (student_id INT PRIMARY KEY, student_name VARCHAR(50));
CREATE TABLE courses (course_id INT PRIMARY KEY, course_name VARCHAR(60));
CREATE TABLE enrollments (student_id INT, course_id INT, enrolled_date DATE, PRIMARY KEY (student_id, course_id));
INSERT INTO students VALUES (1,'Alice'),(2,'Bob'),(3,'Carol'),(4,'David'),(5,'Eve');
INSERT INTO courses VALUES (101,'SQL Fundamentals'),(102,'Machine Learning'),(103,'Python Basics'),(104,'Statistics'),(105,'Data Engineering');
INSERT INTO enrollments VALUES (1,101,'2024-01-10'),(1,102,'2024-01-10'),(1,103,'2024-02-01'),(2,101,'2024-01-15'),(2,104,'2024-01-15'),(3,101,'2024-02-05'),(3,102,'2024-02-05'),(3,105,'2024-02-10'),(4,102,'2024-01-20'),(4,103,'2024-01-20'),(4,104,'2024-02-01'),(5,103,'2024-03-01'),(5,105,'2024-03-05');`,
        solution: `SELECT s.student_name, COUNT(*) AS total_courses
FROM students s
JOIN enrollments e ON e.student_id = s.student_id
JOIN courses c     ON c.course_id  = e.course_id
GROUP BY s.student_id, s.student_name
HAVING COUNT(DISTINCT c.course_name)
       FILTER (WHERE c.course_name IN ('Machine Learning', 'SQL Fundamentals')) = 2
ORDER BY s.student_name;`,
        output: {
          headers: ['student_name', 'total_courses'],
          rows: [
            ['Alice', '3'],
            ['Carol', '3'],
          ],
        },
        reasoning:
          "Single-pass FILTER in HAVING avoids filtering out the student's other courses when counting total_courses.",
      },
    },
    {
      day: 27,
      title: 'Day 27 — Recursive CTEs',
      question: 'How do I walk a hierarchy of unknown depth?',
      bullets: [
        '<strong>Structure:</strong> Anchor (seed roots) + <code>UNION ALL</code> (or <code>UNION</code>) + Recursive term referencing the CTE once. Anchor and recursive column types must match (cast anchor <code>::text</code> when building string paths!).',
        '<strong>Cycle protection:</strong> PostgreSQL has <em>no</em> default recursion depth limit! Guard with <code>WHERE level &lt; 20</code>, array path checks (<code>e.id &lt;&gt; ALL(path)</code>), or PG 14+ <code>CYCLE employee_id SET is_cycle USING path</code>.',
      ],
      problem: {
        title: 'Interview Problem: Org-Chart Hierarchy with Levels',
        difficulty: 'Medium',
        prompt:
          'Traverse the employees org chart from the CEO (level 1) down to all leaf reports, returning employee_id, employee_name, department, and level.',
        setup: `CREATE TABLE employees (employee_id INT, employee_name VARCHAR(50), manager_id INT, department VARCHAR(40));
INSERT INTO employees VALUES (1,'Sarah Chen',NULL,'Executive'),(2,'James Taylor',1,'Engineering'),(3,'Maria Garcia',1,'Marketing'),(4,'Ravi Kumar',2,'Engineering'),(5,'Priya Patel',2,'Engineering'),(6,'Alex Johnson',3,'Marketing'),(7,'Yuki Tanaka',4,'Engineering'),(8,'Nina Okafor',4,'Engineering'),(9,'Tom Brown',5,'Engineering'),(10,'Emma Wilson',6,'Marketing');`,
        solution: `WITH RECURSIVE org_chart AS (
    SELECT employee_id, employee_name, manager_id, department, 1 AS level
    FROM employees
    WHERE manager_id IS NULL
    UNION ALL
    SELECT e.employee_id, e.employee_name, e.manager_id, e.department, oc.level + 1
    FROM employees e
    JOIN org_chart oc ON e.manager_id = oc.employee_id
)
SELECT employee_id, employee_name, department, level
FROM org_chart
ORDER BY level, employee_name;`,
        output: {
          headers: ['level', 'employees at level', 'count'],
          rows: [
            ['1', 'Sarah Chen (Executive)', '1'],
            ['2', 'James Taylor, Maria Garcia', '2'],
            ['3', 'Alex Johnson, Priya Patel, Ravi Kumar', '3'],
            ['4', 'Emma Wilson, Nina Okafor, Tom Brown, Yuki Tanaka', '4 (10 total)'],
          ],
        },
        reasoning:
          'Anchoring at James Taylor (id=2) returns 6 rows (James + 5 reports). For total descendant counts per manager, carry (ancestor_id, descendant_id) pairs.',
      },
    },
    {
      day: 28,
      title: 'Day 28 — Query Performance & Anti-Patterns',
      question: 'Why is a query slow or silently wrong, and how do I read EXPLAIN?',
      bullets: [
        '<strong>Non-sargable predicates:</strong> Wrapping an indexed column in <code>EXTRACT()</code> or <code>LOWER()</code> disables plain B-tree indexes and warehouse partition pruning. Rewrite as half-open ranges or use expression indexes.',
        '<strong>AND/OR precedence:</strong> <code>AND</code> binds tighter than <code>OR</code>. Always parenthesise <code>OR</code> or use <code>IN (...)</code>.',
        '<strong>SELECT *:</strong> Blocks index-only scans, pulls TOASTed/wide columns, and inflates columnar warehouse scan bills.',
        '<strong>Composite B-tree order:</strong> Equality columns first, range column last. Use <code>EXPLAIN (ANALYZE, BUFFERS)</code> and compare estimated vs actual rows.',
      ],
      problem: {
        title: 'Interview Problem: Fix the Slow & Buggy March Report',
        difficulty: 'Medium',
        prompt:
          'Fix the buggy query (EXTRACT on date, unparenthesised OR returning 8 rows instead of 6, SELECT *) to return March 2024 Pay-merchant transactions with status completed or pending.',
        setup: `CREATE TABLE transactions (transaction_id INT, user_id INT, transaction_date DATE, amount NUMERIC(10,2), status VARCHAR(20), merchant_name VARCHAR(60));
INSERT INTO transactions VALUES (1001,501,'2024-03-05',125,'completed','PayPal'),(1002,502,'2024-03-08',450,'pending','SquarePay'),(1003,503,'2024-03-12',89,'completed','StripePayments'),(1004,504,'2024-02-15',320,'completed','PayPal'),(1005,505,'2024-03-20',175,'failed','ApplePay'),(1006,506,'2024-03-22',250,'completed','PayPal'),(1007,501,'2024-04-01',310,'pending','SquarePay'),(1008,507,'2024-03-28',95,'completed','StripePayments'),(1009,508,'2024-03-14',680,'pending','PayPal'),(1010,509,'2024-02-28',200,'pending','PayPal');`,
        solution: `SELECT transaction_id, user_id, transaction_date, amount, status, merchant_name
FROM transactions
WHERE transaction_date >= '2024-03-01'
  AND transaction_date <  '2024-04-01'
  AND merchant_name LIKE '%Pay%'
  AND status IN ('completed', 'pending')
ORDER BY transaction_date;`,
        output: {
          headers: ['transaction_id', 'transaction_date', 'amount', 'status', 'merchant_name'],
          rows: [
            ['1001', '2024-03-05', '125.00', 'completed', 'PayPal'],
            ['1002', '2024-03-08', '450.00', 'pending', 'SquarePay'],
            ['1003', '2024-03-12', '89.00', 'completed', 'StripePayments'],
            ['1009', '2024-03-14', '680.00', 'pending', 'PayPal'],
            ['1006', '2024-03-22', '250.00', 'completed', 'PayPal'],
            ['1008', '2024-03-28', '95.00', 'completed', 'StripePayments'],
          ],
        },
        reasoning:
          "The unparenthesised OR let April's 1007 and Feb's 1010 leak in (8 wrong rows → 6 correct). Half-open < '2024-04-01' is both sargable and timestamp-safe.",
      },
    },
    {
      day: 29,
      title: 'Day 29 — Cohort Retention & Market-Basket Analysis',
      question: 'How do I measure monthly retention and "frequently bought together" pairs?',
      bullets: [
        "<strong>Cohort Retention:</strong> Define cohort by <code>HAVING DATE_TRUNC('month', MIN(purchase_date))::date = ...</code>, deduplicate (customer, activity_month), and divide active count by cohort size.",
        '<strong>Market-Basket (Co-occurrence):</strong> Self-join <code>order_items</code> on <code>order_id</code> with <code>oi1.product_id &lt; oi2.product_id</code> so each pair appears once without self-pairs. Association metrics: <em>Support</em> = pair/N, <em>Confidence(A→B)</em> = pair/A, <em>Lift</em> = Support(A,B)/(Support(A)×Support(B)).',
      ],
      problem: {
        title: 'Interview Problems: Jan 2024 Cohort Retention + Products Bought Together',
        difficulty: 'Medium',
        prompt:
          '(1) Compute Jan–Mar retention for the Jan 2024 cohort (100% / 60% / 40%). (2) Find product pairs bought together in >= 2 orders.',
        setup: `CREATE TABLE order_items (order_id INT, product_id INT, product_name VARCHAR(50));
INSERT INTO order_items VALUES (1001,1,'Laptop'),(1001,2,'Mouse'),(1001,3,'Keyboard'),(1002,1,'Laptop'),(1002,2,'Mouse'),(1002,4,'Monitor'),(1003,2,'Mouse'),(1003,3,'Keyboard'),(1004,1,'Laptop'),(1004,4,'Monitor'),(1005,2,'Mouse'),(1005,3,'Keyboard'),(1005,4,'Monitor'),(1006,1,'Laptop'),(1006,2,'Mouse');`,
        solution: `-- Problem 2: Frequently Bought Together (>= 2 orders)
SELECT oi1.product_name AS product_1,
       oi2.product_name AS product_2,
       COUNT(*)         AS pair_count
FROM order_items oi1
JOIN order_items oi2
  ON  oi1.order_id   = oi2.order_id
  AND oi1.product_id < oi2.product_id
GROUP BY oi1.product_name, oi2.product_name
HAVING COUNT(*) >= 2
ORDER BY pair_count DESC, oi1.product_name;`,
        output: {
          headers: ['product_1', 'product_2', 'pair_count'],
          rows: [
            ['Laptop', 'Mouse', '3'],
            ['Mouse', 'Keyboard', '3'],
            ['Laptop', 'Monitor', '2'],
            ['Mouse', 'Monitor', '2'],
          ],
        },
        reasoning:
          'In Problem 1 (Jan cohort = 5 customers: 101–105), 3 return in Feb (60.0%) and 2 in Mar (40.0%). In Problem 2, Laptop→Mouse has support 0.50, confidence 0.75, lift 0.90.',
      },
    },
    {
      day: 30,
      title: 'Day 30 — Capstone (LTV Tiers, MoM Trend & ROLLUP)',
      question: 'Can I combine cohorts, CTEs, ranking, CASE, and LAG in production queries?',
      bullets: [
        '<strong>Capstone 1 (LTV Tiers):</strong> Jan 2024 cohort CTE → stats CTE (<code>MAX(order_date) - MIN(order_date)</code>) → <code>RANK()</code> + ordered <code>CASE</code> (Platinum >= 5000, Gold >= 1500, Silver >= 500, Bronze).',
        '<strong>Capstone 2 (MoM Trend):</strong> <code>LAG(revenue) OVER (PARTITION BY product_id ORDER BY sale_month)</code> + <code>NULLIF</code> + <code>IS NULL</code> first in <code>CASE</code>.',
        '<strong>Bonus (ROLLUP / CUBE / GROUPING SETS):</strong> <code>GROUP BY ROLLUP(a, b)</code> produces subtotals (a,b), (a), and grand total (). Use <code>GROUPING(col) = 1</code> to distinguish subtotal NULLs from real NULLs.',
      ],
      problem: {
        title: 'Capstone Problem 1: Customer Lifetime Value with Tiers',
        difficulty: 'Hard',
        prompt:
          'For the Jan 2024 cohort compute total_orders, total_spend, first_order, last_order, days_as_customer, spend_rank, and tier (Platinum/Gold/Silver/Bronze).',
        setup: `CREATE TABLE customer_orders (order_id INT, customer_id INT, order_date DATE, amount NUMERIC(10,2), category VARCHAR(50));
INSERT INTO customer_orders VALUES (1001,101,'2024-01-05',250,'Electronics'),(1002,101,'2024-02-15',480,'Books'),(1003,101,'2024-03-20',820,'Electronics'),(1004,101,'2024-04-10',1100,'Clothing'),(1005,102,'2024-01-12',150,'Books'),(1006,102,'2024-02-28',200,'Books'),(1007,103,'2024-01-18',600,'Electronics'),(1008,103,'2024-01-25',750,'Electronics'),(1009,103,'2024-03-05',900,'Electronics'),(1010,103,'2024-05-15',1800,'Electronics'),(1011,104,'2024-01-22',1200,'Clothing'),(1012,104,'2024-02-10',2400,'Clothing'),(1013,104,'2024-03-15',1800,'Clothing'),(1014,104,'2024-04-20',900,'Clothing'),(1015,105,'2024-01-30',300,'Books'),(1016,105,'2024-03-10',450,'Books');`,
        solution: `WITH jan_cohort AS (
    SELECT customer_id FROM customer_orders
    GROUP BY customer_id
    HAVING DATE_TRUNC('month', MIN(order_date))::date = DATE '2024-01-01'
),
customer_stats AS (
    SELECT o.customer_id, COUNT(o.order_id) AS total_orders, SUM(o.amount) AS total_spend,
           MIN(o.order_date) AS first_order, MAX(o.order_date) AS last_order,
           MAX(o.order_date) - MIN(o.order_date) AS days_as_customer
    FROM customer_orders o JOIN jan_cohort j ON o.customer_id = j.customer_id
    GROUP BY o.customer_id
)
SELECT customer_id, total_orders, total_spend, days_as_customer,
       RANK() OVER (ORDER BY total_spend DESC) AS spend_rank,
       CASE WHEN total_spend >= 5000 THEN 'Platinum'
            WHEN total_spend >= 1500 THEN 'Gold'
            WHEN total_spend >=  500 THEN 'Silver'
            ELSE 'Bronze' END AS tier
FROM customer_stats
ORDER BY total_spend DESC;`,
        output: {
          headers: ['customer_id', 'total_orders', 'total_spend', 'days_as_customer', 'spend_rank', 'tier'],
          rows: [
            ['104', '4', '6300.00', '89', '1', 'Platinum'],
            ['103', '4', '4050.00', '118', '2', 'Gold'],
            ['101', '4', '2650.00', '96', '3', 'Gold'],
            ['105', '2', '750.00', '40', '4', 'Silver'],
            ['102', '2', '350.00', '47', '5', 'Bronze'],
          ],
        },
        reasoning:
          '2024 is a leap year (Feb has 29 days). Ordered >= thresholds in CASE avoid decimal gaps that BETWEEN 1500 AND 4999 would leave.',
      },
    },
  ],
  commonMistakes: [
    'Moving average without an explicit ROWS frame (becomes cumulative).',
    'Treating a 7-row frame as "7 days" when dates have gaps.',
    'Gaps-and-islands on non-unique dates without deduplicating first.',
    'date - ROW_NUMBER() without ::int cast (bigint error).',
    'Selecting non-grouped columns without a PK dependency.',
    'Pivot with duplicate (entity, category) rows hidden by MAX.',
    'Filtering the bridge join by course when counting total courses.',
    'Recursive CTE varchar vs text mismatch or missing cycle guard.',
    'Assuming PostgreSQL has a default recursion depth limit.',
    'Wrapping an indexed column in EXTRACT() in WHERE.',
    'Unparenthesised AND/OR mixtures.',
    'SELECT * in production queries.',
    'Comparing DATE_TRUNC directly to DATE without ::date cast.',
    'Counting a customer twice in the same cohort month (missing DISTINCT).',
    'Putting broad thresholds or ELSE-like branches first in CASE.',
    'Dividing without NULLIF(denom, 0).',
  ],
  practice: [
    'Day 23–24: LeetCode #1321 Restaurant Growth; #601 Human Traffic of Stadium; #1285 Continuous Ranges',
    'Day 25–26: LeetCode #1179 Reformat Department Table; #1045 Customers Who Bought All Products',
    'Day 27: LeetCode #1270 All People Report to the Given Manager',
    'Day 29–30: LeetCode #550 Game Play Analysis IV; HackerRank 15 Days of Learning SQL',
  ],
};
