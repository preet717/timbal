/**
 * 30-Day SQL Mastery (PostgreSQL 14+) — Week 3
 * Content only: rendered by assets/js/views/sql-week.js
 */
export default {
  id: 'sql-week-3',
  weekNum: 3,
  shortTitle: 'SQL Week 3: Patterns & Cleaning',
  rangeLabel: 'Days 16–22',
  title: 'SQL Week 3 — Practical Patterns & Data Cleaning (Days 16–22)',
  subtitle:
    'Chained CTEs, production deduplication, date/time sargability, string & regex cleaning, FILTER conditional aggregation, set operators, and Top-N per group.',
  carryIdeas: [
    '<strong>Rank/aggregate inside, filter outside:</strong> Multi-granularity problems become clean when each stage is a named CTE.',
    '<strong>State the grain and tie rule first:</strong> "One row per what?" and "what if values tie?" determine <code>ROW_NUMBER</code> vs <code>RANK</code>.',
    '<strong>Prefer sargable, explicit logic:</strong> Half-open date ranges, explicit tie-breakers, and NULL-safe set operations.',
  ],
  days: [
    {
      day: 16,
      title: 'Day 16 — Chained CTEs',
      question: 'How do I solve multi-stage problems (aggregate → rank → filter → join back)?',
      bullets: [
        '<strong>Chained vs Parallel:</strong> Chained CTEs read the previous CTE; parallel CTEs read base tables independently and join at the end.',
        '<strong>PostgreSQL 12+ materialisation:</strong> Referenced once ⇒ inlined; referenced 2+ times ⇒ materialised once. Debug by running <code>SELECT * FROM step_one</code>.',
      ],
      problem: {
        title: 'Interview Problem: Top 3 Departments by Avg Salary + Top Earner in Each',
        difficulty: 'Medium',
        prompt:
          "Find the top 3 departments by average salary, and return each department's avg_salary, dept_rank, top_earner, and top_salary.",
        setup: `CREATE TABLE employees (emp_id INT, employee_name VARCHAR(30), department VARCHAR(20), salary INT);
INSERT INTO employees VALUES (1,'Sarah Chen','Engineering',95000),(2,'Marcus Thompson','Engineering',88000),(3,'Priya Patel','Engineering',105000),(4,'James Wilson','Marketing',72000),(5,'Lisa Rodriguez','Marketing',68000),(6,'David Kim','Marketing',81000),(7,'Emma Johnson','Finance',92000),(8,'Alex Nguyen','Finance',87000),(9,'Nina Okafor','Finance',99000),(10,'Tom Baker','HR',58000),(11,'Zara Ahmed','HR',62000),(12,'Chris Martinez','HR',55000);`,
        solution: `WITH dept_stats AS (
    SELECT department,
           ROUND(AVG(salary), 2)                   AS avg_salary,
           RANK() OVER (ORDER BY AVG(salary) DESC) AS dept_rank
    FROM employees GROUP BY department
),
top_depts AS (
    SELECT department, avg_salary, dept_rank FROM dept_stats WHERE dept_rank <= 3
),
ranked_within_dept AS (
    SELECT e.department, e.employee_name, e.salary,
           ROW_NUMBER() OVER (PARTITION BY e.department ORDER BY e.salary DESC, e.emp_id) AS salary_rank
    FROM employees e JOIN top_depts td ON e.department = td.department
)
SELECT td.department, td.avg_salary, td.dept_rank,
       rwd.employee_name AS top_earner, rwd.salary AS top_salary
FROM top_depts td
JOIN ranked_within_dept rwd ON td.department = rwd.department
WHERE rwd.salary_rank = 1
ORDER BY td.dept_rank;`,
        output: {
          headers: ['department', 'avg_salary', 'dept_rank', 'top_earner', 'top_salary'],
          rows: [
            ['Engineering', '96000.00', '1', 'Priya Patel', '105000'],
            ['Finance', '92666.67', '2', 'Nina Okafor', '99000'],
            ['Marketing', '73666.67', '3', 'David Kim', '81000'],
          ],
        },
        reasoning:
          'HR averages 58,333.33 (rank 4, filtered out). Window RANK() over AVG(salary) works in CTE 1 because windows run after GROUP BY.',
      },
    },
    {
      day: 17,
      title: 'Day 17 — Deduplication',
      question: 'Which technique removes duplicates, and how do I keep the right row?',
      bullets: [
        '<strong>3 Strategies:</strong> <code>SELECT DISTINCT</code> (exact full-row duplicates), <code>GROUP BY</code> (key + aggregate only), <code>ROW_NUMBER() OVER (PARTITION BY key ORDER BY created_at DESC, id DESC)</code> + <code>rn = 1</code> (keeps entire winning row).',
        '<strong>PostgreSQL shortcut:</strong> <code>SELECT DISTINCT ON (email) ... ORDER BY email, created_at DESC, id DESC</code>.',
        '<strong>Deleting duplicates safely:</strong> Prefix <code>DELETE</code> with <code>WITH ranked AS (...)</code> inside a <code>BEGIN; ... COMMIT;</code> transaction and delete <code>WHERE id IN (SELECT id FROM ranked WHERE rn > 1)</code>. Prevent future dupes with <code>UNIQUE</code> + <code>ON CONFLICT</code>.',
      ],
      problem: {
        title: 'Interview Problem: Keep Most Recent Record per Email',
        difficulty: 'Medium',
        prompt:
          'Deduplicate customer_staging (12 rows) to keep only the most recent row per email (8 unique emails).',
        setup: `CREATE TABLE customer_staging (id INT, email VARCHAR(40), customer_name VARCHAR(30), phone VARCHAR(15), created_at TIMESTAMP);
INSERT INTO customer_staging VALUES (1,'alice@example.com','Alice Johnson','555-0101','2024-01-10 09:00'),(2,'bob@example.com','Bob Smith','555-0102','2024-01-12 10:30'),(3,'alice@example.com','Alice Johnson','555-0101','2024-02-05 14:00'),(4,'carol@example.com','Carol Williams','555-0103','2024-01-15 08:00'),(5,'dave@example.com','Dave Brown','555-0104','2024-02-01 11:00'),(6,'bob@example.com','Bobby Smith','555-0102','2024-03-08 16:00'),(7,'eve@example.com','Eve Davis','555-0105','2024-01-20 13:00'),(8,'frank@example.com','Frank Miller','555-0106','2024-02-14 09:00'),(9,'carol@example.com','Carol Williams','555-0103','2024-03-01 10:00'),(10,'alice@example.com','Alice M. Johnson','555-0101','2024-04-02 12:00'),(11,'grace@example.com','Grace Lee','555-0107','2024-02-28 15:00'),(12,'henry@example.com','Henry Wilson','555-0108','2024-03-15 14:30');`,
        solution: `WITH ranked_customers AS (
    SELECT id, email, customer_name, phone, created_at,
           ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at DESC, id DESC) AS rn
    FROM customer_staging
)
SELECT id, email, customer_name, phone, created_at
FROM ranked_customers
WHERE rn = 1
ORDER BY email;`,
        output: {
          headers: ['id', 'email', 'customer_name', 'created_at'],
          rows: [
            ['10', 'alice@example.com', 'Alice M. Johnson', '2024-04-02 12:00:00'],
            ['6', 'bob@example.com', 'Bobby Smith', '2024-03-08 16:00:00'],
            ['9', 'carol@example.com', 'Carol Williams', '2024-03-01 10:00:00'],
            ['5, 7, 8, 11, 12', '(5 single-row emails)', 'Dave, Eve, Frank, Grace, Henry', '8 rows total'],
          ],
        },
        reasoning:
          'Never use RANK() for dedup — ties would both get rank 1 and duplicates would survive. Add id DESC as tie-breaker.',
      },
    },
    {
      day: 18,
      title: 'Day 18 — Date/Time Functions & BETWEEN',
      question: 'How do I do date arithmetic, bucket by month, and filter ranges safely?',
      bullets: [
        '<strong>DATE_TRUNC:</strong> "GROUP BY for time." Returns <code>timestamptz</code> for date input — cast with <code>::date</code>.',
        "<strong>Arithmetic:</strong> <code>date - date</code> = integer days; <code>date + 30</code> = date; <code>date + INTERVAL '30 days'</code> = timestamp; <code>AGE(a, b)</code> gives symbolic years/months/days.",
        "<strong>BETWEEN timestamp trap:</strong> <code>BETWEEN '2024-01-01' AND '2024-12-31'</code> misses <code>2024-12-31 08:00</code>. Always use half-open ranges: <code>ts &gt;= '2024-01-01' AND ts &lt; '2025-01-01'</code> (also sargable for indexes!).",
      ],
      problem: {
        title: 'Interview Problem: Subscription Health Report (as of 2024-12-01)',
        difficulty: 'Medium',
        prompt:
          'Compute days_until_expiry, completed months_active (using AGE), expiry_month name, and is_expiring_soon (within 30 days inclusive).',
        setup: `CREATE TABLE subscriptions (sub_id INT, user_id INT, plan_type VARCHAR(10), start_date DATE, end_date DATE);
INSERT INTO subscriptions VALUES (1,1001,'annual','2024-01-15','2024-12-15'),(2,1002,'monthly','2024-11-01','2024-11-30'),(3,1003,'annual','2024-03-20','2025-03-19'),(4,1004,'monthly','2024-11-15','2024-12-14'),(5,1005,'quarterly','2024-09-01','2024-11-30'),(6,1006,'annual','2024-06-10','2025-06-09'),(7,1007,'monthly','2024-11-25','2024-12-24'),(8,1008,'quarterly','2024-09-15','2024-12-14'),(9,1009,'annual','2023-12-01','2024-11-30'),(10,1010,'monthly','2024-12-01','2024-12-31');`,
        solution: `SELECT sub_id, plan_type,
       end_date - DATE '2024-12-01' AS days_until_expiry,
       ( EXTRACT(YEAR  FROM AGE(DATE '2024-12-01', start_date))::int * 12
       + EXTRACT(MONTH FROM AGE(DATE '2024-12-01', start_date))::int ) AS months_active,
       TO_CHAR(end_date, 'FMMonth') AS expiry_month,
       end_date BETWEEN DATE '2024-12-01' AND DATE '2024-12-01' + 30 AS is_expiring_soon
FROM subscriptions
ORDER BY sub_id;`,
        output: {
          headers: [
            'sub_id',
            'plan_type',
            'days_until_expiry',
            'months_active',
            'expiry_month',
            'is_expiring_soon',
          ],
          rows: [
            ['1', 'annual', '14', '10', 'December', 'true'],
            ['2', 'monthly', '-1', '1', 'November', 'false'],
            ['3', 'annual', '108', '8', 'March', 'false'],
            ['9', 'annual', '-1', '12', 'November', 'false'],
            ['10', 'monthly', '30', '0', 'December', 'true'],
          ],
        },
        reasoning:
          '5 subscriptions expire soon (1, 4, 7, 8, 10); 3 are already expired (2, 5, 9). FMMonth strips trailing spaces.',
      },
    },
    {
      day: 19,
      title: 'Day 19 — String Functions, LIKE/ILIKE & Regex',
      question: 'How do I clean, split, and pattern-match text?',
      bullets: [
        "<strong>Key functions:</strong> <code>TRIM</code>, <code>LOWER</code>, <code>INITCAP</code> (caution: breaks <code>McDonald</code> and <code>John's</code>), <code>SPLIT_PART(s, delim, n)</code> (returns whole string for part 1 if delim absent), <code>REGEXP_REPLACE(s, pat, repl, 'g')</code> (must pass <code>'g'</code> to replace all matches!).",
        "<strong>LIKE / ILIKE &amp; Indexes:</strong> Leading wildcard <code>'%pattern%'</code> cannot use a B-tree index — use a <code>pg_trgm</code> GIN/GiST index.",
      ],
      problem: {
        title: 'Interview Problem: Parse & Standardise Messy User Profiles',
        difficulty: 'Easy/Medium',
        prompt:
          'Clean full_name, extract first_name, lowercase email, extract email_domain, and strip all non-digits from phone_raw.',
        setup: `CREATE TABLE user_profiles (user_id INT, full_name VARCHAR(50), email VARCHAR(50), phone_raw VARCHAR(25));
INSERT INTO user_profiles VALUES (1,'  alice johnson  ','ALICE@GMAIL.COM','(555) 101-2020'),(2,'BOB SMITH','bob@company.org','555.102.3030'),(4,'dave brown jr.','dave@startup.io','(555)104-5050'),(6,'frank miller','Frank@corp.co','+1 555 106 7070');`,
        solution: `SELECT user_id,
       INITCAP(TRIM(full_name))                     AS name_clean,
       INITCAP(SPLIT_PART(TRIM(full_name), ' ', 1)) AS first_name,
       LOWER(TRIM(email))                           AS email_clean,
       LOWER(SPLIT_PART(TRIM(email), '@', 2))       AS email_domain,
       REGEXP_REPLACE(phone_raw, '[^0-9]', '', 'g') AS digits_only
FROM user_profiles
ORDER BY user_id;`,
        output: {
          headers: ['user_id', 'name_clean', 'first_name', 'email_domain', 'digits_only'],
          rows: [
            ['1', 'Alice Johnson', 'Alice', 'gmail.com', '5551012020'],
            ['2', 'Bob Smith', 'Bob', 'company.org', '5551023030'],
            ['4', 'Dave Brown Jr.', 'Dave', 'startup.io', '5551045050'],
            ['6', 'Frank Miller', 'Frank', 'corp.co', '15551067070'],
          ],
        },
        reasoning:
          "Always TRIM before SPLIT_PART so leading spaces don't make part 1 empty. Pass 'g' to REGEXP_REPLACE so all non-digits are stripped.",
      },
    },
    {
      day: 20,
      title: 'Day 20 — Conditional Aggregation with FILTER',
      question: 'How do I build a wide summary (one column per status) in one scan?',
      bullets: [
        "<strong>FILTER vs CASE:</strong> <code>COUNT(*) FILTER (WHERE status='completed')</code> is cleaner in PostgreSQL (and works with <code>COUNT(DISTINCT ...)</code>). For MySQL/SQL Server/Oracle, use <code>CASE</code>.",
        '<strong>NULL difference:</strong> <code>SUM(amount) FILTER (WHERE ...)</code> returns <code>NULL</code> if no rows match (wrap in <code>COALESCE(..., 0)</code>), whereas <code>SUM(CASE ... ELSE 0 END)</code> returns 0.',
        '<strong>Rates:</strong> Multiply by <code>100.0</code> for exact numeric division, not integer division.',
      ],
      problem: {
        title: 'Interview Problem: Monthly Order Summary by Status & Cancellation Rate',
        difficulty: 'Medium',
        prompt:
          'For each order_month return total_orders, completed_orders, completed_revenue, pending_orders, pending_revenue, cancelled_orders, and cancellation_rate (% to 1 decimal).',
        setup: `CREATE TABLE orders (order_id INT, customer_id INT, order_month VARCHAR(7), status VARCHAR(10), amount NUMERIC(10,2));
INSERT INTO orders VALUES (1001,1,'2024-01','completed',150),(1002,2,'2024-01','completed',200),(1003,3,'2024-01','pending',75),(1004,1,'2024-01','cancelled',120),(1005,4,'2024-02','completed',300),(1006,2,'2024-02','completed',180),(1007,5,'2024-02','pending',90),(1008,3,'2024-02','pending',110),(1009,1,'2024-02','cancelled',200),(1010,6,'2024-03','completed',250),(1011,4,'2024-03','completed',320),(1012,5,'2024-03','completed',175),(1013,2,'2024-03','pending',85),(1014,7,'2024-03','cancelled',140),(1015,6,'2024-03','cancelled',95);`,
        solution: `SELECT order_month,
       COUNT(*)                                         AS total_orders,
       COUNT(*)    FILTER (WHERE status = 'completed')  AS completed_orders,
       SUM(amount) FILTER (WHERE status = 'completed')  AS completed_revenue,
       COUNT(*)    FILTER (WHERE status = 'pending')    AS pending_orders,
       SUM(amount) FILTER (WHERE status = 'pending')    AS pending_revenue,
       COUNT(*)    FILTER (WHERE status = 'cancelled')  AS cancelled_orders,
       ROUND(COUNT(*) FILTER (WHERE status = 'cancelled') * 100.0 / COUNT(*), 1) AS cancellation_rate
FROM orders
GROUP BY order_month
ORDER BY order_month;`,
        output: {
          headers: ['order_month', 'total', 'completed', 'comp_rev', 'pending', 'cancelled', 'cancel_rate'],
          rows: [
            ['2024-01', '4', '2', '350.00', '1', '1', '25.0'],
            ['2024-02', '5', '2', '480.00', '2', '1', '20.0'],
            ['2024-03', '6', '3', '745.00', '1', '2', '33.3'],
          ],
        },
        reasoning:
          'Single table scan produces 7 metrics per month. Adding FILTER columns never alters the row count.',
      },
    },
    {
      day: 21,
      title: 'Day 21 — Set Operators (UNION, INTERSECT, EXCEPT)',
      question: 'How do I compare populations ("in A but not B", "in both")?',
      bullets: [
        '<strong>Operators:</strong> <code>UNION</code> (deduped), <code>UNION ALL</code> (keeps dupes, faster), <code>INTERSECT</code> (in both), <code>EXCEPT</code> (in first, not second; order matters).',
        '<strong>NULL-safety &amp; Precedence:</strong> Set operators treat NULLs as equal, so <code>EXCEPT</code> is NULL-safe (unlike <code>NOT IN</code>). <code>INTERSECT</code> binds tighter than <code>UNION</code>/<code>EXCEPT</code>.',
      ],
      problem: {
        title: 'Interview Problem: Churned Customers (Q1 2024 but not Q2)',
        difficulty: 'Medium',
        prompt:
          'Find customers who ordered in Q1 2024 but NOT in Q2 2024, along with their last_q1_order and q1_spend. Sort by q1_spend DESC.',
        setup: `CREATE TABLE orders (order_id INT, customer_id INT, order_date DATE, amount NUMERIC(10,2));
INSERT INTO orders VALUES (1001,101,'2024-01-10',120),(1002,102,'2024-01-15',85),(1003,103,'2024-01-20',200),(1004,104,'2024-02-05',150),(1005,105,'2024-02-12',175),(1006,106,'2024-03-01',90),(1007,101,'2024-03-10',110),(1008,104,'2024-04-05',160),(1009,105,'2024-04-18',220),(1010,106,'2024-05-02',130),(1011,107,'2024-04-10',95);`,
        solution: `-- EXCEPT + enrich (also doable in 1 pass with HAVING COUNT(*) FILTER)
WITH churned AS (
    SELECT customer_id FROM orders WHERE order_date >= '2024-01-01' AND order_date < '2024-04-01'
    EXCEPT
    SELECT customer_id FROM orders WHERE order_date >= '2024-04-01' AND order_date < '2024-07-01'
)
SELECT c.customer_id, MAX(o.order_date) AS last_q1_order, SUM(o.amount) AS q1_spend
FROM churned c
JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_date >= '2024-01-01' AND o.order_date < '2024-04-01'
GROUP BY c.customer_id
ORDER BY q1_spend DESC;`,
        output: {
          headers: ['customer_id', 'last_q1_order', 'q1_spend'],
          rows: [
            ['101', '2024-03-10', '230.00'],
            ['103', '2024-01-20', '200.00'],
            ['102', '2024-01-15', '85.00'],
          ],
        },
        reasoning:
          "Re-filtering the enrichment join to Q1 ensures any 2023/Q3 orders wouldn't pollute q1_spend. Retained (INTERSECT): 104, 105, 106.",
      },
    },
    {
      day: 22,
      title: 'Day 22 — Top-N per Group',
      question: 'How do I get the best N rows within each group?',
      bullets: [
        '<strong>Pattern:</strong> Rank inside a CTE (<code>ROW_NUMBER</code> for exact N, <code>RANK</code>/<code>DENSE_RANK</code> to keep ties), filter <code>WHERE rn &lt;= N</code> outside.',
        '<strong>Alternatives:</strong> <code>DISTINCT ON (category)</code> for Top-1 in PostgreSQL, or <code>CROSS JOIN LATERAL (... LIMIT N)</code> (often fastest with an index on <code>(category, revenue DESC)</code>).',
      ],
      problem: {
        title: 'Interview Problem: Top 2 Products per Category by Revenue',
        difficulty: 'Medium',
        prompt: 'Return the top 2 products by revenue within each category (Books, Clothing, Electronics).',
        setup: `CREATE TABLE product_revenue (product_id INT, product_name VARCHAR(60), category VARCHAR(30), revenue NUMERIC(12,2));
INSERT INTO product_revenue VALUES (1,'Laptop Pro','Electronics',85000),(2,'SmartPhone X','Electronics',72000),(3,'Tablet Air','Electronics',45000),(5,'Winter Jacket','Clothing',29000),(6,'Running Shoes','Clothing',51000),(7,'Denim Jeans','Clothing',34000),(9,'SQL Mastery','Books',12000),(10,'Python Deep Dive','Books',19500),(11,'Data Engineering Handbook','Books',15000);`,
        solution: `WITH ranked_products AS (
    SELECT product_id, product_name, category, revenue,
           ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, product_id) AS rn
    FROM product_revenue
)
SELECT category, rn AS rank_within_category, product_name, revenue
FROM ranked_products
WHERE rn <= 2
ORDER BY category, rn;`,
        output: {
          headers: ['category', 'rank', 'product_name', 'revenue'],
          rows: [
            ['Books', '1', 'Python Deep Dive', '19500.00'],
            ['Books', '2', 'Data Engineering Handbook', '15000.00'],
            ['Clothing', '1', 'Running Shoes', '51000.00'],
            ['Clothing', '2', 'Denim Jeans', '34000.00'],
            ['Electronics', '1', 'Laptop Pro', '85000.00'],
            ['Electronics', '2', 'SmartPhone X', '72000.00'],
          ],
        },
        reasoning:
          'Clarify tie rules with the interviewer: ROW_NUMBER guarantees exactly 2 rows per category; RANK/DENSE_RANK may return 3+ on ties.',
      },
    },
  ],
  commonMistakes: [
    'Referencing a CTE from a separate DELETE statement (WITH must prefix DELETE).',
    'Using RANK() for dedup instead of ROW_NUMBER() + tie-breaker.',
    'Using BETWEEN with timestamps instead of half-open ranges.',
    'Wrapping an indexed date column in EXTRACT() in WHERE.',
    'Assuming DATE_TRUNC returns a date (cast with ::date).',
    "Forgetting the 'g' flag in REGEXP_REPLACE.",
    "Using INITCAP blindly on names like McDonald or O'Brien.",
    'Assuming SUM ... FILTER returns 0 when nothing matches (it returns NULL).',
    'Integer division in percentages — multiply by 100.0.',
    'Using NOT IN against nullable columns instead of EXCEPT / NOT EXISTS.',
    'Forgetting to scope the enrichment join to the target period.',
    'Checking only one direction in EXCEPT-based migration reconciliation.',
  ],
  practice: [
    'Day 16: LeetCode #185 Department Top Three Salaries; #1321 Restaurant Growth',
    'Day 17: LeetCode #196 Delete Duplicate Emails; #182 Duplicate Emails',
    'Day 18: LeetCode #1141 User Activity for the Past 30 Days I; DataLemur Average Post Hiatus',
    'Day 19: LeetCode #1667 Fix Names in a Table; #1517 Find Users With Valid E-Mails',
    'Day 20: LeetCode #1907 Count Salary Categories; #1211 Queries Quality and Percentage',
    'Day 21: LeetCode #1965 Employees With Missing Information',
  ],
};
