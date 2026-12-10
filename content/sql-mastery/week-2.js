/**
 * 30-Day SQL Mastery (PostgreSQL 14+) — Week 2
 * Content only: rendered by assets/js/views/sql-week.js
 */
export default {
  id: 'sql-week-2',
  weekNum: 2,
  shortTitle: 'SQL Week 2: Windows & CTEs',
  rangeLabel: 'Days 7–15',
  title: 'SQL Week 2 — CASE, Window Functions, CTEs & Views (Days 7–15)',
  subtitle:
    'Compute without collapsing rows: CASE conditional aggregation, ranking, PARTITION BY, LAG/LEAD, running totals, FIRST/LAST/NTH_VALUE, NTILE/PERCENT_RANK, ROWS vs RANGE frames, and CTEs/Views.',
  carryIdeas: [
    '<strong>Window Anatomy:</strong> <code>function() OVER ([PARTITION BY ...] [ORDER BY ...] [ROWS|RANGE|GROUPS BETWEEN ...])</code>. Allowed only in <code>SELECT</code> and <code>ORDER BY</code> — wrap in a CTE to filter.',
    '<strong>Default Frame:</strong> With <code>ORDER BY</code> = <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code> (includes ties/peers). Without <code>ORDER BY</code> = whole partition.',
    '<strong>PostgreSQL specifics:</strong> <code>COUNT(DISTINCT x) OVER (...)</code> is not supported; <code>FILTER (WHERE ...)</code> is supported; <code>PERCENT_RANK</code>/<code>CUME_DIST</code> return <code>double precision</code> (cast <code>::numeric</code> before <code>ROUND</code>).',
  ],
  days: [
    {
      day: 7,
      title: 'Day 7 — CASE WHEN & Conditional Aggregation',
      question: 'How do I put if/else logic inside a query and pivot rows into columns?',
      bullets: [
        '<strong>Searched vs Simple CASE:</strong> Searched (<code>CASE WHEN cond THEN ...</code>) handles ranges and <code>IS NULL</code>. Simple (<code>CASE col WHEN val</code>) uses <code>=</code>, so <code>WHEN NULL</code> never matches.',
        '<strong>Evaluation:</strong> Top to bottom; first true <code>WHEN</code> wins. No <code>ELSE</code> returns <code>NULL</code>. All branches must share a compatible type.',
        "<strong>Conditional Aggregation:</strong> <code>COUNT(CASE WHEN status='Delivered' THEN 1 END)</code>, <code>SUM(CASE WHEN ... THEN 1 ELSE 0 END)</code>, or PostgreSQL's <code>COUNT(*) FILTER (WHERE ...)</code>.",
      ],
      problem: {
        title: 'Interview Problem: Customer Spend Tiers & Order-Status Counts',
        difficulty: 'Easy/Medium',
        prompt:
          'Return customer_name, total_spend, spend_tier (High >= 1000, Mid 500-999, Low < 500), delivered_orders, pending_orders. Order by total_spend DESC.',
        setup: `CREATE TABLE customers (customer_id INT, customer_name VARCHAR(100));
CREATE TABLE orders (order_id INT, customer_id INT, amount DECIMAL(10,2), status VARCHAR(50));
INSERT INTO customers VALUES (1,'Priya Sharma'),(2,'James O''Brien'),(3,'Ananya Iyer'),(4,'Carlos Mendez');
INSERT INTO orders VALUES (101,1,600,'Delivered'),(102,1,450,'Pending'),(103,2,200,'Delivered'),(104,2,150,'Delivered'),(105,3,1200,'Delivered'),(106,3,400,'Pending'),(107,4,80,'Pending'),(108,4,100,'Pending');`,
        solution: `SELECT c.customer_name,
       SUM(o.amount) AS total_spend,
       CASE
           WHEN SUM(o.amount) >= 1000 THEN 'High Value'
           WHEN SUM(o.amount) >= 500  THEN 'Mid Value'
           ELSE 'Low Value'
       END AS spend_tier,
       COUNT(CASE WHEN o.status = 'Delivered' THEN 1 END) AS delivered_orders,
       COUNT(CASE WHEN o.status = 'Pending'   THEN 1 END) AS pending_orders
FROM customers c
JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
ORDER BY total_spend DESC;`,
        output: {
          headers: ['customer_name', 'total_spend', 'spend_tier', 'delivered_orders', 'pending_orders'],
          rows: [
            ['Ananya Iyer', '1600.00', 'High Value', '1', '1'],
            ['Priya Sharma', '1050.00', 'High Value', '1', '1'],
            ["James O'Brien", '350.00', 'Low Value', '2', '0'],
            ['Carlos Mendez', '180.00', 'Low Value', '0', '2'],
          ],
        },
        reasoning:
          'Check >= 1000 before >= 500. Use LEFT JOIN + COALESCE(SUM(o.amount), 0) if customers with zero orders must be kept.',
      },
    },
    {
      day: 8,
      title: 'Day 8 — ROW_NUMBER, RANK, DENSE_RANK',
      question: 'How do I rank rows, and what happens on ties?',
      bullets: [
        '<strong>ROW_NUMBER():</strong> Unique 1, 2, 3, 4 — breaks ties arbitrarily (add a tie-breaker in <code>ORDER BY</code> for determinism).',
        '<strong>RANK():</strong> Ties share rank with gaps (1, 2, 2, 4 — competition ranking).',
        '<strong>DENSE_RANK():</strong> Ties share rank with NO gaps (1, 2, 2, 3 — ideal for "Nth highest distinct value").',
        '<strong>Named WINDOW clause:</strong> Standard SQL <code>WINDOW w AS (ORDER BY revenue DESC)</code> avoids repeating the window spec.',
      ],
      problem: {
        title: 'Interview Problem: Sales Leaderboard with All Three Functions',
        difficulty: 'Easy',
        prompt:
          'Rank sales reps by revenue DESC showing ROW_NUMBER (deterministic tie-breaker rep_name), RANK, and DENSE_RANK.',
        setup: `CREATE TABLE sales_reps (rep_id INT, rep_name VARCHAR(50), region VARCHAR(20), revenue NUMERIC(10,2));
INSERT INTO sales_reps VALUES (1,'Alice','North',9200),(2,'Bob','South',8100),(3,'Carol','East',8100),(4,'David','West',7500),(5,'Eve','North',6800),(6,'Frank','South',6800);`,
        solution: `SELECT rep_name, revenue,
       ROW_NUMBER() OVER (ORDER BY revenue DESC, rep_name) AS row_num,
       RANK()       OVER w AS rnk,
       DENSE_RANK() OVER w AS dense_rnk
FROM sales_reps
WINDOW w AS (ORDER BY revenue DESC)
ORDER BY revenue DESC, rep_name;`,
        output: {
          headers: ['rep_name', 'revenue', 'row_num', 'rnk', 'dense_rnk'],
          rows: [
            ['Alice', '9200.00', '1', '1', '1'],
            ['Bob', '8100.00', '2', '2', '2'],
            ['Carol', '8100.00', '3', '2', '2'],
            ['David', '7500.00', '4', '4', '3'],
            ['Eve', '6800.00', '5', '5', '4'],
            ['Frank', '6800.00', '6', '5', '4'],
          ],
        },
        reasoning:
          'Watch David: RANK jumps to 4 (3 skipped), DENSE_RANK goes to 3. Tie-breaker applies only to ROW_NUMBER so RANK/DENSE_RANK preserve ties.',
      },
    },
    {
      day: 9,
      title: 'Day 9 — PARTITION BY',
      question: 'How do I rank or total within each group without collapsing rows?',
      bullets: [
        '<strong>Mental model:</strong> "GROUP BY that doesn\'t collapse." Restarts the window function independently per partition while keeping all row-level columns.',
        '<strong>Share of group:</strong> <code>SUM(x) OVER (PARTITION BY category)</code> (no <code>ORDER BY</code>) gives the full category total on every row so you can compute <code>100.0 * x / SUM(x) OVER (...)</code>.',
        '<strong>Top-N per group:</strong> Compute <code>ROW_NUMBER()</code> / <code>RANK()</code> inside a CTE, then filter <code>WHERE rn &lt;= N</code> outside.',
      ],
      problem: {
        title: 'Interview Problem: Rank Products Within Each Category + % Share',
        difficulty: 'Easy/Medium',
        prompt:
          "Rank products by total_sales DESC within each category and show each product's percentage share of its category.",
        setup: `CREATE TABLE products (product_id INT, product_name VARCHAR(60), category VARCHAR(30), total_sales NUMERIC(10,2));
INSERT INTO products VALUES (1,'Laptop Pro','Electronics',45000),(2,'Wireless Mouse','Electronics',12000),(3,'USB-C Hub','Electronics',8500),(4,'Desk Chair','Furniture',22000),(5,'Standing Desk','Furniture',31000),(6,'Monitor Stand','Furniture',9800),(7,'Notebook','Stationery',3200),(8,'Gel Pens (12pk)','Stationery',2100),(9,'Sticky Notes','Stationery',1800);`,
        solution: `SELECT category, product_name, total_sales,
       ROW_NUMBER() OVER (PARTITION BY category ORDER BY total_sales DESC) AS rank_in_category,
       ROUND(100.0 * total_sales / SUM(total_sales) OVER (PARTITION BY category), 1) AS pct_of_category
FROM products
ORDER BY category, rank_in_category;`,
        output: {
          headers: ['category', 'product_name', 'total_sales', 'rank_in_category', 'pct_of_category'],
          rows: [
            ['Electronics', 'Laptop Pro', '45000.00', '1', '68.7'],
            ['Electronics', 'Wireless Mouse', '12000.00', '2', '18.3'],
            ['Electronics', 'USB-C Hub', '8500.00', '3', '13.0'],
            ['Furniture', 'Standing Desk', '31000.00', '1', '49.4'],
            ['Furniture', 'Desk Chair', '22000.00', '2', '35.0'],
            ['Stationery', 'Notebook', '3200.00', '1', '45.1'],
          ],
        },
        reasoning:
          'Only Laptop Pro (68.7%) exceeds 60% of its category. Omit ORDER BY inside SUM() OVER to get the full partition total.',
      },
    },
    {
      day: 10,
      title: 'Day 10 — LAG and LEAD',
      question: 'How do I read a value from the previous or next row?',
      bullets: [
        "<strong>Syntax:</strong> <code>LAG(expr [, offset [, default]]) OVER ([PARTITION BY ...] ORDER BY ...)</code>. <code>default</code> is used only when the target row doesn't exist (before first / after last row).",
        "<strong>NULL first-row CASE trap:</strong> When labelling trends (<code>Growth</code>/<code>Decline</code>/<code>Flat</code>), put <code>WHEN prev_revenue IS NULL THEN 'n/a'</code> <em>first</em> — otherwise NULL comparisons fall into <code>ELSE</code>.",
        '<strong>YoY caveat:</strong> <code>LAG(revenue, 12)</code> only works if zero months are missing; otherwise self-join to 1 year earlier.',
      ],
      problem: {
        title: 'Interview Problem: Month-over-Month Revenue & Trend',
        difficulty: 'Medium',
        prompt:
          'Compute prev_revenue, mom_change, mom_pct (1 decimal), and trend (n/a, Growth, Decline, Flat) for each month.',
        setup: `CREATE TABLE monthly_revenue (month_start DATE, revenue NUMERIC(12,2));
INSERT INTO monthly_revenue VALUES ('2024-01-01',48200),('2024-02-01',51400),('2024-03-01',47900),('2024-04-01',55100),('2024-05-01',59800),('2024-06-01',62300);`,
        solution: `WITH lagged AS (
    SELECT month_start, revenue,
           LAG(revenue) OVER (ORDER BY month_start) AS prev_revenue
    FROM monthly_revenue
)
SELECT month_start, revenue, prev_revenue,
       revenue - prev_revenue AS mom_change,
       ROUND(100.0 * (revenue - prev_revenue) / NULLIF(prev_revenue, 0), 1) AS mom_pct,
       CASE
           WHEN prev_revenue IS NULL   THEN 'n/a'
           WHEN revenue > prev_revenue THEN 'Growth'
           WHEN revenue < prev_revenue THEN 'Decline'
           ELSE 'Flat'
       END AS trend
FROM lagged
ORDER BY month_start;`,
        output: {
          headers: ['month_start', 'revenue', 'prev_revenue', 'mom_change', 'mom_pct', 'trend'],
          rows: [
            ['2024-01-01', '48200.00', 'NULL', 'NULL', 'NULL', 'n/a'],
            ['2024-02-01', '51400.00', '48200.00', '3200.00', '6.6', 'Growth'],
            ['2024-03-01', '47900.00', '51400.00', '-3500.00', '-6.8', 'Decline'],
            ['2024-04-01', '55100.00', '47900.00', '7200.00', '15.0', 'Growth'],
            ['2024-05-01', '59800.00', '55100.00', '4700.00', '8.5', 'Growth'],
            ['2024-06-01', '62300.00', '59800.00', '2500.00', '4.2', 'Growth'],
          ],
        },
        reasoning:
          'CTE computes LAG once so it can be reused across mom_change, mom_pct, and CASE. NULLIF guards against division by zero.',
      },
    },
    {
      day: 11,
      title: 'Day 11 — Aggregate Window Functions (Running Totals)',
      question: 'How do I get running totals, group totals, and running counts on every row?',
      bullets: [
        '<strong>Rule of thumb:</strong> <code>ORDER BY</code> inside <code>OVER</code> ⇒ running/cumulative; no <code>ORDER BY</code> ⇒ whole-partition total.',
        "<strong>Ties under default RANGE frame:</strong> If two transactions share a date, default <code>RANGE</code> includes both in each row's running total. Add a tie-breaker (<code>ORDER BY txn_date, txn_id</code>) or use explicit <code>ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>.",
      ],
      problem: {
        title: 'Interview Problem: Per-Customer Transaction Ledger',
        difficulty: 'Medium',
        prompt: 'For each transaction show running_total, customer_total, and txn_count_so_far per customer.',
        setup: `CREATE TABLE transactions (txn_id INT, customer_id INT, txn_date DATE, amount NUMERIC(10,2));
INSERT INTO transactions VALUES (1,101,'2024-01-05',500),(2,101,'2024-01-12',1200),(3,101,'2024-02-03',300),(4,102,'2024-01-08',800),(5,102,'2024-01-20',200),(6,102,'2024-02-11',1500),(7,102,'2024-02-28',400),(8,103,'2024-01-15',950),(9,103,'2024-02-07',600),(10,103,'2024-02-22',750);`,
        solution: `SELECT customer_id, txn_date, amount,
       SUM(amount) OVER (PARTITION BY customer_id ORDER BY txn_date, txn_id) AS running_total,
       SUM(amount) OVER (PARTITION BY customer_id)                          AS customer_total,
       COUNT(*)    OVER (PARTITION BY customer_id ORDER BY txn_date, txn_id) AS txn_count_so_far
FROM transactions
ORDER BY customer_id, txn_date;`,
        output: {
          headers: [
            'customer_id',
            'txn_date',
            'amount',
            'running_total',
            'customer_total',
            'txn_count_so_far',
          ],
          rows: [
            ['101', '2024-01-05', '500.00', '500.00', '2000.00', '1'],
            ['101', '2024-01-12', '1200.00', '1700.00', '2000.00', '2'],
            ['101', '2024-02-03', '300.00', '2000.00', '2000.00', '3'],
            ['102', '2024-02-28', '400.00', '2900.00', '2900.00', '4'],
            ['103', '2024-02-22', '750.00', '2300.00', '2300.00', '3'],
          ],
        },
        reasoning:
          'Self-check invariant: the final running_total of every customer must equal customer_total (2000 / 2900 / 2300).',
      },
    },
    {
      day: 12,
      title: 'Day 12 — FIRST_VALUE, LAST_VALUE, NTH_VALUE',
      question: 'How do I show the first, last, or n-th value of a group on every row?',
      bullets: [
        '<strong>The LAST_VALUE / NTH_VALUE Frame Trap:</strong> Default frame ends at <code>CURRENT ROW</code>, so <code>LAST_VALUE</code> returns the current row itself and <code>NTH_VALUE(x, 2)</code> returns NULL on row 1!',
        '<strong>The Fix:</strong> Always extend the frame to <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code> (or reverse the sort order and use <code>FIRST_VALUE</code>).',
      ],
      problem: {
        title: 'Interview Problem: Cheapest, Most Expensive & 2nd-Cheapest per Category',
        difficulty: 'Medium',
        prompt: 'For every product, show cheapest_in_cat, most_expensive_in_cat, and second_cheapest_in_cat.',
        setup: `CREATE TABLE products (product_id INT, product_name VARCHAR(50), category VARCHAR(30), price NUMERIC(10,2));
INSERT INTO products VALUES (1,'Wireless Mouse','Electronics',25),(2,'USB-C Hub','Electronics',45),(3,'Mechanical Keyboard','Electronics',120),(4,'Monitor Stand','Electronics',85),(5,'Laptop Sleeve','Accessories',18),(6,'Cable Organiser','Accessories',12),(7,'Webcam Cover','Accessories',8),(8,'Standing Desk','Furniture',480),(9,'Ergonomic Chair','Furniture',350),(10,'Monitor Arm','Furniture',95);`,
        solution: `SELECT product_name, category, price,
       FIRST_VALUE(product_name)  OVER w AS cheapest_in_cat,
       LAST_VALUE(product_name)   OVER w AS most_expensive_in_cat,
       NTH_VALUE(product_name, 2) OVER w AS second_cheapest_in_cat
FROM products
WINDOW w AS (
    PARTITION BY category
    ORDER BY price ASC
    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
)
ORDER BY category, price ASC;`,
        output: {
          headers: ['category', 'cheapest_in_cat', 'most_expensive_in_cat', 'second_cheapest_in_cat'],
          rows: [
            ['Accessories (3 rows)', 'Webcam Cover', 'Laptop Sleeve', 'Cable Organiser'],
            ['Electronics (4 rows)', 'Wireless Mouse', 'Mechanical Keyboard', 'USB-C Hub'],
            ['Furniture (3 rows)', 'Monitor Arm', 'Standing Desk', 'Ergonomic Chair'],
          ],
        },
        reasoning:
          'Using a named WINDOW with UNBOUNDED FOLLOWING ensures all 3 values are constant across every row of a category.',
      },
    },
    {
      day: 13,
      title: 'Day 13 — NTILE, PERCENT_RANK, CUME_DIST',
      question: 'Where does a row sit in a distribution (quartile, percentile)?',
      bullets: [
        '<strong>NTILE(n):</strong> Splits partition into <code>n</code> equal-ish buckets (earlier buckets get +1 row on remainder; ties can be split across buckets).',
        '<strong>PERCENT_RANK():</strong> <code>(rank - 1) / (N - 1)</code>, range 0.0 to 1.0. Lowest = 0.0; highest = 1.0 only if unique.',
        '<strong>CUME_DIST():</strong> <code>(rows &lt;= current including peers) / N</code>, range (0, 1]. Highest is always 1.0.',
        '<strong>⚠️ PostgreSQL ROUND trap:</strong> <code>PERCENT_RANK()</code> returns <code>double precision</code>, and <code>ROUND(double precision, int)</code> fails in PostgreSQL! Cast with <code>::numeric</code> first.',
      ],
      problem: {
        title: 'Interview Problem: Salary Quartiles & Percentile Rank',
        difficulty: 'Medium',
        prompt:
          'Assign each employee a salary quartile (NTILE(4) ASC: Q1 Entry, Q2 Mid, Q3 Senior, Q4 Lead) and percentile rank as a % to 1 decimal.',
        setup: `CREATE TABLE employees (emp_id INT, employee_name VARCHAR(30), department VARCHAR(20), salary INT);
INSERT INTO employees VALUES (1,'Amara','Engineering',62000),(2,'Ben','Marketing',48000),(3,'Claudia','Engineering',95000),(4,'David','Marketing',55000),(5,'Esha','Engineering',110000),(6,'Felix','Finance',72000),(7,'Grace','Finance',88000),(8,'Hamza','Engineering',130000),(9,'Irina','Marketing',42000),(10,'James','Finance',105000),(11,'Kavya','Engineering',78000),(12,'Liam','Marketing',58000);`,
        solution: `WITH salary_dist AS (
    SELECT employee_name, department, salary,
           NTILE(4) OVER (ORDER BY salary ASC) AS quartile,
           ROUND((PERCENT_RANK() OVER (ORDER BY salary ASC) * 100)::numeric, 1) AS pct_rank
    FROM employees
)
SELECT employee_name, department, salary, quartile,
       CASE quartile WHEN 1 THEN 'Entry' WHEN 2 THEN 'Mid' WHEN 3 THEN 'Senior' WHEN 4 THEN 'Lead' END AS tier,
       pct_rank
FROM salary_dist
ORDER BY salary ASC;`,
        output: {
          headers: ['employee_name', 'salary', 'quartile', 'tier', 'pct_rank'],
          rows: [
            ['Irina', '42000', '1', 'Entry', '0.0'],
            ['Liam', '58000', '2', 'Mid', '27.3'],
            ['Kavya', '78000', '3', 'Senior', '54.5'],
            ['Hamza', '130000', '4', 'Lead', '100.0'],
          ],
        },
        reasoning:
          '12 rows / 4 buckets = 3 per quartile. PERCENT_RANK steps are 100/11 ≈ 9.09. Casting ::numeric avoids PostgreSQL ROUND error.',
      },
    },
    {
      day: 14,
      title: 'Day 14 — Window Frames: ROWS vs RANGE vs GROUPS',
      question: 'Exactly which neighbouring rows does a window function look at?',
      bullets: [
        '<strong>ROWS:</strong> Counts physical rows (<code>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</code> = 3 data points).',
        "<strong>RANGE:</strong> Uses actual column values (<code>RANGE BETWEEN INTERVAL '2 days' PRECEDING AND CURRENT ROW</code>) and includes all peers.",
        '<strong>Missing days are NOT zero:</strong> Neither <code>ROWS</code> nor <code>RANGE</code> invents missing dates. For true calendar averages with zeros, build a spine with <code>generate_series</code> + <code>LEFT JOIN</code> + <code>COALESCE(..., 0)</code>.',
      ],
      problem: {
        title: 'Interview Problem: 3-Row vs 3-Day Rolling Average (With Date Gaps)',
        difficulty: 'Medium',
        prompt:
          'Compute both a 3-row (ROWS) and 3-calendar-day (RANGE) moving average on daily_sales where Jan 4 and Jan 7 are missing.',
        setup: `CREATE TABLE daily_sales (sale_date DATE, revenue NUMERIC(10,2));
INSERT INTO daily_sales VALUES ('2024-01-01',1200),('2024-01-02',980),('2024-01-03',1450),('2024-01-05',870),('2024-01-06',1100),('2024-01-08',1600),('2024-01-09',1350),('2024-01-10',900);`,
        solution: `SELECT sale_date, revenue,
       ROUND(AVG(revenue) OVER (ORDER BY sale_date
             ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS rows_3day_avg,
       ROUND(AVG(revenue) OVER (ORDER BY sale_date
             RANGE BETWEEN INTERVAL '2 days' PRECEDING AND CURRENT ROW), 2) AS range_3day_avg
FROM daily_sales
ORDER BY sale_date;`,
        output: {
          headers: ['sale_date', 'revenue', 'rows_3day_avg', 'range_3day_avg'],
          rows: [
            ['2024-01-03', '1450.00', '1210.00', '1210.00'],
            ['2024-01-05', '870.00', '1100.00', '1160.00'],
            ['2024-01-06', '1100.00', '1140.00', '985.00'],
            ['2024-01-08', '1600.00', '1190.00', '1350.00'],
            ['2024-01-09', '1350.00', '1350.00', '1475.00'],
          ],
        },
        reasoning:
          'On Jan 5, ROWS averages Jan 2+3+5 (1100.00), while RANGE covers Jan 3–5 and averages only Jan 3+5 (1160.00). Divergence signals date gaps.',
      },
    },
    {
      day: 15,
      title: 'Day 15 — CTEs and Views',
      question: 'How do I break complex logic into named, testable steps — and save queries?',
      bullets: [
        '<strong>PostgreSQL 12+ CTE behaviour:</strong> Non-recursive CTE referenced <em>once</em> is normally inlined; referenced <em>2+ times</em> is materialised once. Override with <code>AS MATERIALIZED</code> / <code>AS NOT MATERIALIZED</code>.',
        '<strong>No QUALIFY in PostgreSQL:</strong> Unlike Snowflake/BigQuery, PostgreSQL has no <code>QUALIFY</code> — always wrap window functions in a CTE to filter.',
        '<strong>Views vs Materialized Views vs Temp Tables:</strong> Views store only the SQL definition (re-run each time; <code>security_invoker = true</code> in PG15+). Materialized Views store data and require <code>REFRESH MATERIALIZED VIEW</code>. Temp tables live for one session.',
      ],
      problem: {
        title: 'Interview Problem: "Double Winners" — Top 5 by Units AND Revenue',
        difficulty: 'Medium',
        prompt: 'Find products that rank in the top 5 by total units sold AND top 5 by total revenue.',
        setup: `CREATE TABLE order_items (order_id INT, product_id INT, product_name VARCHAR(30), quantity INT, unit_price NUMERIC(10,2));
INSERT INTO order_items VALUES (1001,1,'Wireless Mouse',200,25),(1001,7,'Cable Pack',300,10),(1002,2,'USB Hub',180,45),(1002,5,'Webcam HD',160,30),(1003,3,'Keyboard Pro',70,120),(1003,8,'Laptop Stand',100,70),(1004,4,'Monitor 4K',50,240),(1005,1,'Wireless Mouse',150,25),(1005,7,'Cable Pack',220,10),(1006,6,'Desk Lamp',90,20),(1007,2,'USB Hub',120,45),(1008,5,'Webcam HD',150,30),(1009,1,'Wireless Mouse',100,25),(1009,8,'Laptop Stand',75,70),(1010,3,'Keyboard Pro',50,120),(1011,4,'Monitor 4K',35,240),(1012,2,'USB Hub',80,45),(1013,6,'Desk Lamp',80,20);`,
        solution: `WITH product_totals AS (
    SELECT product_id, product_name,
           SUM(quantity)              AS total_qty,
           SUM(quantity * unit_price) AS total_revenue
    FROM order_items
    GROUP BY product_id, product_name
),
product_ranked AS (
    SELECT product_name,
           total_qty,     RANK() OVER (ORDER BY total_qty DESC)     AS unit_rank,
           total_revenue, RANK() OVER (ORDER BY total_revenue DESC) AS revenue_rank
    FROM product_totals
)
SELECT product_name, total_qty, unit_rank, total_revenue, revenue_rank
FROM product_ranked
WHERE unit_rank <= 5 AND revenue_rank <= 5
ORDER BY unit_rank;`,
        output: {
          headers: ['product_name', 'total_qty', 'unit_rank', 'total_revenue', 'revenue_rank'],
          rows: [
            ['Wireless Mouse', '450', '2', '11250.00', '5'],
            ['USB Hub', '380', '3', '17100.00', '2'],
            ['Laptop Stand', '175', '5', '12250.00', '4'],
          ],
        },
        reasoning:
          'Monitor 4K is #1 by revenue (20,400) but #8 by units (85). Cable Pack is #1 by units (520) but #7 by revenue (5,200). Only 3 products make both top-5 lists.',
      },
    },
  ],
  commonMistakes: [
    'Filtering on a window function in WHERE instead of wrapping in a CTE.',
    'Using LAST_VALUE / NTH_VALUE with the default frame (ends at CURRENT ROW).',
    'Referencing a window alias in the same SELECT.',
    'ROW_NUMBER on ties without a deterministic tie-breaker.',
    'Using ROW_NUMBER when all tied top rows must be kept (use RANK/DENSE_RANK).',
    'Forgetting PARTITION BY (computing global instead of per-group).',
    'Confusing GROUP BY (collapses) with PARTITION BY (preserves rows).',
    'Running totals with duplicate ORDER BY values under default RANGE frame.',
    'Checking revenue < LAG(revenue) without an IS NULL branch for row 1.',
    'Calling ROUND(double precision, n) in PostgreSQL without ::numeric cast.',
    'CASE without ELSE, or simple CASE ... WHEN NULL (never matches).',
    'SUM(CASE ... THEN x END) returning NULL when nothing matches (add ELSE 0).',
    'Assuming RANGE/ROWS rolling windows treat missing dates as zero.',
    'Using LAG(x, 12) for YoY when months are missing.',
    'Expecting COUNT(DISTINCT ...) OVER to work in PostgreSQL.',
  ],
  practice: [
    'Day 7: LeetCode #1179 Reformat Department Table; #1393 Capital Gain/Loss',
    'Day 8–9: LeetCode #178 Rank Scores; #184 Department Highest Salary; #185 Department Top Three Salaries',
    'Day 10: LeetCode #197 Rising Temperature; #180 Consecutive Numbers; DataLemur Y-o-Y Growth Rate',
    'Day 11–12: LeetCode #1204 Last Person to Fit in the Bus; #176 Second Highest Salary',
    "Day 14: LeetCode #1321 Restaurant Growth; DataLemur Tweets' Rolling Averages",
  ],
};
