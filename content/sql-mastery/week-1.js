/**
 * 30-Day SQL Mastery (PostgreSQL 14+) — Week 1
 * Content only: rendered by assets/js/views/sql-week.js
 */
export default {
  id: 'sql-week-1',
  weekNum: 1,
  shortTitle: 'SQL Week 1: Foundations',
  rangeLabel: 'Days 0–6',
  title: 'SQL Week 1 — Foundations (Days 0–6)',
  subtitle:
    'PostgreSQL 14+ core vocabulary and mental model: RDBMS keys, logical execution order, GROUP BY/HAVING, JOINs, NULL 3-valued logic, self joins, and subqueries.',
  carryIdeas: [
    'SQL is <strong>declarative</strong> — you describe the result, the query optimiser decides how to get it.',
    'SQL runs in a <strong>logical order that differs from the written order</strong> (Day 1) — explaining most alias and aggregate errors.',
    '<strong>NULL is not a value, it is "unknown"</strong> (Day 4) — it silently affects filters, aggregates, joins, and <code>NOT IN</code>.',
  ],
  days: [
    {
      day: 0,
      title: 'Day 0 — Orientation: What SQL Is & Why It Matters',
      question: 'What am I working with, and why does it matter?',
      bullets: [
        '<strong>Declarative language:</strong> Standardised by ANSI (1986) / ISO (1987). State <em>what</em> you want; the optimiser chooses <em>how</em>.',
        '<strong>Primary Key (PK):</strong> Uniquely identifies each row (Unique + NOT NULL); PostgreSQL auto-creates a unique index.',
        '<strong>Foreign Key (FK):</strong> References a parent PK. Deleting a parent with children is rejected by default (<code>NO ACTION</code>/<code>RESTRICT</code>) unless <code>ON DELETE CASCADE</code> or <code>SET NULL</code>. PostgreSQL does <em>not</em> auto-index FKs — add indexes yourself on large tables.',
        '<strong>Data Types:</strong> <code>INT</code>, <code>NUMERIC(p,s)</code> (exact decimals for money, never float), <code>VARCHAR(n)</code>/<code>TEXT</code>, <code>DATE</code>, <code>TIMESTAMP</code>/<code>TIMESTAMPTZ</code>, <code>BOOLEAN</code>, <code>SERIAL</code> / <code>GENERATED ALWAYS AS IDENTITY</code>.',
        '<strong>Modern Data Stack:</strong> OLTP (PostgreSQL, MySQL), Warehouses (Snowflake, BigQuery, Redshift), Lakehouses (Databricks, Delta, Iceberg), Distributed Engines (Spark SQL, Trino, Athena), ELT (dbt), BI (Tableau, Power BI, Looker).',
      ],
      table: {
        headers: ['Concept', 'Purpose', 'Example', 'Enforced Rule'],
        rows: [
          ['Primary Key', 'Identify each row', 'customer_id INT PRIMARY KEY', 'Unique + NOT NULL'],
          [
            'Foreign Key',
            'Link to parent PK',
            'customer_id INT REFERENCES customers(customer_id)',
            'Value must exist in parent',
          ],
          [
            'Composite PK',
            'Multi-column identity',
            'PRIMARY KEY (order_id, product_id)',
            'Combination unique',
          ],
        ],
      },
      codeTitle: 'day0_first_query.sql',
      code: `CREATE TABLE products (
  product_id INT, product_name VARCHAR(50), category VARCHAR(30), price NUMERIC(8,2)
);
INSERT INTO products VALUES
  (1,'Laptop Pro','Electronics',1299.99), (2,'Running Shoes','Clothing',89.99),
  (3,'Python Handbook','Books',39.99),    (4,'SmartPhone X','Electronics',899.99),
  (5,'Denim Jeans','Clothing',59.99),     (6,'SQL for Everyone','Books',29.99);

SELECT category,
       COUNT(*)             AS product_count,
       ROUND(AVG(price), 2) AS avg_price
FROM   products
GROUP  BY category
ORDER  BY avg_price DESC;
-- Output: Electronics (2, 1099.99), Clothing (2, 74.99), Books (2, 34.99)`,
    },
    {
      day: 1,
      title: 'Day 1 — SELECT, FROM, WHERE, ORDER BY, LIMIT, DISTINCT',
      question: 'How do I pick columns, filter rows, and sort?',
      bullets: [
        '<strong>Logical Execution Order:</strong> <code>FROM/JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>Window</code> → <code>SELECT</code> → <code>DISTINCT</code> → <code>ORDER BY</code> → <code>LIMIT/OFFSET</code>.',
        '<strong>Alias rule:</strong> <code>WHERE</code> and <code>HAVING</code> never accept <code>SELECT</code> aliases in PostgreSQL. <code>ORDER BY</code> does (and PostgreSQL leniently permits aliases/positions in <code>GROUP BY</code>).',
        '<strong>DISTINCT:</strong> Applies to the <em>entire selected row</em>. If you reach for <code>DISTINCT</code> to fix duplicate rows after a join, fix the join fan-out instead.',
        '<strong>WHERE operators:</strong> <code>AND</code> binds tighter than <code>OR</code> (always parenthesise). <code>BETWEEN x AND y</code> is inclusive. <code>LIKE</code> is case-sensitive in PostgreSQL; <code>ILIKE</code> is case-insensitive. NULLs sort last in <code>ASC</code> and first in <code>DESC</code>.',
      ],
      problem: {
        title: 'Interview Problem: Employee Salary Report',
        difficulty: 'Easy',
        prompt:
          'Return name, department, salary, hire_date of all Engineering employees earning MORE than 70,000. Sort by salary descending, then name ascending.',
        setup: `CREATE TABLE employees (employee_id INT, name VARCHAR(100), department VARCHAR(50), salary INT, hire_date DATE);
INSERT INTO employees VALUES
(1,'Arjun Mehta','Engineering',95000,'2020-03-15'), (2,'Priya Sharma','Marketing',72000,'2019-07-01'),
(3,'Rohit Verma','Engineering',85000,'2021-01-10'), (4,'Sneha Patel','Engineering',65000,'2022-06-20'),
(5,'Kiran Das','Sales',58000,'2020-11-05'),         (6,'Ananya Iyer','Engineering',85000,'2021-09-14'),
(7,'Vikram Nair','Engineering',71000,'2023-02-28'), (8,'Deepa Raj','HR',63000,'2018-04-12');`,
        solution: `SELECT name, department, salary, hire_date
FROM   employees
WHERE  department = 'Engineering'
  AND  salary > 70000
ORDER  BY salary DESC, name ASC;`,
        output: {
          headers: ['name', 'department', 'salary', 'hire_date'],
          rows: [
            ['Arjun Mehta', 'Engineering', '95000', '2020-03-15'],
            ['Ananya Iyer', 'Engineering', '85000', '2021-09-14'],
            ['Rohit Verma', 'Engineering', '85000', '2021-01-10'],
            ['Vikram Nair', 'Engineering', '71000', '2023-02-28'],
          ],
        },
        reasoning:
          'Select exact 4 columns. "More than" = strictly >. Rohit & Ananya tie at 85,000, so name ASC breaks the tie (Ananya first). Sneha (65,000) fails → 4 rows.',
      },
    },
    {
      day: 2,
      title: 'Day 2 — GROUP BY, Aggregates & HAVING',
      question: 'How do I summarise many rows into few?',
      bullets: [
        '<strong>WHERE vs HAVING:</strong> <code>WHERE</code> filters individual rows <em>before</em> grouping; <code>HAVING</code> filters groups <em>after</em> aggregation.',
        '<strong>NULL behaviour:</strong> <code>COUNT(*)</code> counts all rows; <code>COUNT(col)</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code> skip NULLs. If every value is NULL, <code>SUM/AVG/MIN/MAX</code> return <code>NULL</code> (not 0).',
        "<strong>SELECT rule:</strong> Every non-aggregated column in <code>SELECT</code> must appear in <code>GROUP BY</code> (PostgreSQL exception: grouping by a table's PK allows selecting other columns from that table).",
        "<strong>Half-open date ranges:</strong> Prefer <code>order_date >= '2024-01-01' AND order_date < '2024-03-01'</code> over <code>BETWEEN</code> so timestamps stay safe. Integer division truncates in PostgreSQL (<code>5/2 = 2</code>); multiply by <code>100.0</code>.",
      ],
      problem: {
        title: 'Interview Problem: Category Performance Report',
        difficulty: 'Easy',
        prompt:
          'For Jan–Feb 2024 orders, return each category with at least 3 orders AND total revenue > 1000: category, order_count, total_revenue. Sort by revenue descending.',
        setup: `CREATE TABLE orders (order_id INT, customer_name VARCHAR(100), category VARCHAR(50), amount INT, order_date DATE);
INSERT INTO orders VALUES
(1,'Riya Desai','Electronics',1200,'2024-01-05'), (2,'James Liu','Electronics',850,'2024-01-08'),
(3,'Priya Nair','Clothing',120,'2024-01-10'),     (4,'Sam Chen','Clothing',95,'2024-01-12'),
(5,'Aarav Shah','Books',45,'2024-01-14'),         (6,'Emma Wilson','Electronics',2100,'2024-01-15'),
(7,'Meera Joshi','Clothing',180,'2024-01-16'),    (8,'David Kim','Electronics',760,'2024-01-18'),
(9,'Sanjay Patel','Toys',3200,'2024-01-20'),      (10,'Laura Singh','Clothing',220,'2024-01-23'),
(11,'Vikram Gupta','Books',60,'2024-01-25'),      (12,'Tanya Roy','Toys',1800,'2024-01-28'),
(13,'Hassan Al-Farsi','Home Decor',650,'2024-01-30'), (14,'Neha Bose','Home Decor',420,'2024-02-02'),
(15,'Chris Park','Home Decor',310,'2024-02-05');`,
        solution: `SELECT category,
       COUNT(*)    AS order_count,
       SUM(amount) AS total_revenue
FROM   orders
WHERE  order_date >= '2024-01-01'
  AND  order_date <  '2024-03-01'
GROUP  BY category
HAVING COUNT(*) >= 3
   AND SUM(amount) > 1000
ORDER  BY total_revenue DESC;`,
        output: {
          headers: ['category', 'order_count', 'total_revenue'],
          rows: [
            ['Electronics', '4', '4910'],
            ['Home Decor', '3', '1380'],
          ],
        },
        reasoning:
          'Toys has 5000 revenue but only 2 orders (fails count). Clothing has 4 orders but only 615 (fails revenue). Only Electronics and Home Decor pass both HAVING predicates.',
      },
    },
    {
      day: 3,
      title: 'Day 3 — JOINs & Anti-Joins',
      question: 'How do I combine tables without losing or duplicating rows by accident?',
      bullets: [
        '<strong>Join types:</strong> <code>INNER JOIN</code> (matches only — unmatched vanish silently), <code>LEFT JOIN</code> (all left rows + matches), <code>RIGHT JOIN</code>, <code>FULL OUTER JOIN</code>, <code>CROSS JOIN</code> (Cartesian product).',
        '<strong>Anti-join ("no match"):</strong> <code>LEFT JOIN b ON ... WHERE b.pk IS NULL</code> or <code>WHERE NOT EXISTS (...)</code>. Both compile to an anti-join plan in PostgreSQL; avoid <code>NOT IN</code> (NULL trap).',
        '<strong>ON vs WHERE with LEFT JOIN:</strong> Filtering the right table inside <code>WHERE</code> drops NULL-extended rows and silently turns it into an <code>INNER JOIN</code>. Put right-table filters in <code>ON</code>.',
        '<strong>Join fan-out:</strong> Joining 1-to-many repeats the 1-side row and inflates sums. Pre-aggregate the many-side in a CTE/derived table before joining.',
      ],
      problem: {
        title: 'Interview Problem: Employee Directory with Department Info',
        difficulty: 'Easy',
        prompt:
          'Return employee name, salary, department name, and location. Include employees with NO department (NULLs). Sort by name ascending.',
        setup: `CREATE TABLE employees (emp_id INT, name VARCHAR(100), salary INT, dept_id INT);
CREATE TABLE departments (dept_id INT, dept_name VARCHAR(100), location VARCHAR(100));
INSERT INTO employees VALUES
(1,'Aisha Patel',95000,NULL), (2,'Ben Carter',88000,2), (3,'Cleo Mendoza',72000,1),
(4,'David Kim',105000,3), (5,'Eva Torres',67000,2), (6,'Frank Nguyen',91000,1), (7,'Grace Okafor',83000,4);
INSERT INTO departments VALUES (1,'Engineering','San Francisco'),(2,'Marketing','New York'),(3,'Finance','Chicago'),(4,'HR','Austin'),(5,'Legal','Boston');`,
        solution: `SELECT e.name, e.salary, d.dept_name, d.location
FROM   employees AS e
LEFT JOIN departments AS d
       ON e.dept_id = d.dept_id
ORDER  BY e.name ASC;`,
        output: {
          headers: ['name', 'salary', 'dept_name', 'location'],
          rows: [
            ['Aisha Patel', '95000', 'NULL', 'NULL'],
            ['Ben Carter', '88000', 'Marketing', 'New York'],
            ['Cleo Mendoza', '72000', 'Engineering', 'San Francisco'],
            ['David Kim', '105000', 'Finance', 'Chicago'],
            ['Eva Torres', '67000', 'Marketing', 'New York'],
            ['Frank Nguyen', '91000', 'Engineering', 'San Francisco'],
            ['Grace Okafor', '83000', 'HR', 'Austin'],
          ],
        },
        reasoning:
          'employees is the anchor table → LEFT JOIN keeps Aisha Patel (7 rows). INNER JOIN would silently drop her. Legal (no employees) is excluded.',
      },
    },
    {
      day: 4,
      title: 'Day 4 — NULL Handling (3-Valued Logic)',
      question: 'How does "unknown" behave, and what silently breaks around it?',
      bullets: [
        '<strong>3-Valued Logic:</strong> Any comparison with NULL (<code>=</code>, <code>&lt;&gt;</code>, even <code>NULL = NULL</code>) evaluates to <code>UNKNOWN</code>. Always use <code>IS NULL</code>, <code>IS NOT NULL</code>, or <code>IS DISTINCT FROM</code>.',
        '<strong>COUNT(*) vs COUNT(col):</strong> Together they compute response rates. <code>AVG</code>/<code>SUM</code> skip NULLs; if all values are NULL they return <code>NULL</code>.',
        "<strong>COALESCE &amp; NULLIF:</strong> <code>COALESCE(a, b, 'Unknown')</code> returns the first non-NULL (for display — don't replace NULL with 0 before <code>AVG</code> unless business logic requires it). <code>revenue / NULLIF(orders, 0)</code> prevents division by zero.",
        '<strong>Grouping &amp; Joins:</strong> <code>GROUP BY</code> and <code>DISTINCT</code> group all NULLs together; <code>JOIN ON a.x = b.x</code> never matches NULLs.',
      ],
      problem: {
        title: 'Interview Problem: Doctor Rating Summary',
        difficulty: 'Easy',
        prompt:
          'For each doctor return doctor_name, total_appointments, rated_appointments, and avg_rating (1 decimal; 0.0 if no ratings). Sort by total_appointments DESC, doctor_name ASC.',
        setup: `CREATE TABLE appointments (appointment_id INT, doctor_name VARCHAR(100), patient_name VARCHAR(100), appointment_date DATE, rating INT);
INSERT INTO appointments VALUES
(1,'Dr. Patel','Alice Johnson','2024-01-10',5), (2,'Dr. Patel','Bob Lee','2024-01-12',NULL),
(3,'Dr. Reyes','Carol White','2024-01-13',4),   (4,'Dr. Reyes','David Brown','2024-01-15',3),
(5,'Dr. Patel','Eve Davis','2024-01-17',4),     (6,'Dr. Reyes','Frank Green','2024-01-18',NULL),
(7,'Dr. Patel','Grace Hall','2024-01-20',NULL), (8,'Dr. Singh','Henry Mills','2024-01-22',NULL),
(9,'Dr. Singh','Irene Clark','2024-01-23',NULL),(10,'Dr. Reyes','Jack Turner','2024-01-25',5),
(11,'Dr. Patel','Karen Adams','2024-01-27',3);`,
        solution: `SELECT doctor_name,
       COUNT(*)      AS total_appointments,
       COUNT(rating) AS rated_appointments,
       COALESCE(ROUND(AVG(rating), 1), 0.0) AS avg_rating,
       ROUND(COUNT(rating) * 100.0 / COUNT(*), 1) AS response_rate_pct
FROM   appointments
GROUP  BY doctor_name
ORDER  BY total_appointments DESC, doctor_name ASC;`,
        output: {
          headers: [
            'doctor_name',
            'total_appointments',
            'rated_appointments',
            'avg_rating',
            'response_rate_pct',
          ],
          rows: [
            ['Dr. Patel', '5', '3', '4.0', '60.0'],
            ['Dr. Reyes', '4', '3', '4.0', '75.0'],
            ['Dr. Singh', '2', '0', '0.0', '0.0'],
          ],
        },
        reasoning:
          'Dr. Singh has all NULL ratings, so AVG returns NULL and COALESCE turns it into 0.0. Multiplying by 100.0 avoids integer division for response_rate_pct.',
      },
    },
    {
      day: 5,
      title: 'Day 5 — Self Joins',
      question: 'How do I compare rows of a table with other rows of the same table?',
      bullets: [
        '<strong>Mandatory aliases:</strong> A self join is any join of a table to itself using two distinct aliases (e.g. <code>employees e</code> and <code>employees m</code>).',
        '<strong>INNER vs LEFT:</strong> <code>INNER JOIN</code> naturally excludes the CEO (<code>manager_id IS NULL</code>). Use <code>LEFT JOIN</code> if you want to list everyone including the CEO.',
        '<strong>Pairs without duplicates:</strong> Match duplicate accounts or co-occurring items with <code>a.id &lt; b.id</code> to avoid self-pairs (A-A) and reversed duplicates (B-A).',
        '<strong>Arbitrary depth:</strong> 2 self joins handle skip-level managers; arbitrary org-chart depth requires a <strong>Recursive CTE</strong> (Day 27).',
      ],
      problem: {
        title: 'Interview Problem: Employees Earning More Than Their Manager',
        difficulty: 'Easy/Medium',
        prompt:
          'Return employee name & salary and manager name & salary for employees earning more than their direct manager. Exclude those without a manager. Sort by employee salary DESC.',
        setup: `CREATE TABLE employees (emp_id INT, emp_name VARCHAR(100), salary INT, manager_id INT);
INSERT INTO employees VALUES
(1,'Sarah Chen',200000,NULL), (2,'Marcus Williams',145000,1), (3,'Priya Sharma',98000,2),
(4,'James O''Brien',115000,2),(5,'Anika Osei',125000,1),      (6,'Ben Torres',160000,2),
(7,'Lena Kim',155000,1),      (8,'Omar Hassan',170000,2);`,
        solution: `SELECT e.emp_name AS employee_name, e.salary AS employee_salary,
       m.emp_name AS manager_name,  m.salary AS manager_salary
FROM   employees AS e
INNER JOIN employees AS m
       ON e.manager_id = m.emp_id
WHERE  e.salary > m.salary
ORDER  BY e.salary DESC;`,
        output: {
          headers: ['employee_name', 'employee_salary', 'manager_name', 'manager_salary'],
          rows: [
            ['Omar Hassan', '170000', 'Marcus Williams', '145000'],
            ['Ben Torres', '160000', 'Marcus Williams', '145000'],
          ],
        },
        reasoning:
          'Only Ben (160k) and Omar (170k) out-earn their manager Marcus (145k). Lena (155k) earns less than Sarah (200k). Sarah has manager_id NULL and is excluded.',
      },
    },
    {
      day: 6,
      title: 'Day 6 — Subqueries (Scalar, Derived, Correlated, IN vs EXISTS)',
      question: 'How do I use the result of one query inside another?',
      bullets: [
        '<strong>Locations:</strong> <code>WHERE</code>/<code>HAVING</code> (scalar or list), <code>FROM</code> (derived table — always alias), <code>SELECT</code> (scalar lookup — must return ≤ 1 row).',
        '<strong>Uncorrelated vs Correlated:</strong> Correlated subqueries reference an outer column (conceptually per row). On large tables, consider rewriting as a <code>JOIN</code> to a pre-aggregated CTE or a window function.',
        '<strong>IN vs EXISTS vs NOT IN:</strong> <code>IN</code> and <code>EXISTS</code> are NULL-safe. <strong><code>NOT IN</code> is dangerous:</strong> if the subquery returns even one <code>NULL</code>, the entire predicate is never TRUE and returns 0 rows. Always prefer <code>NOT EXISTS</code>.',
      ],
      problem: {
        title: 'Interview Problem: High-Value Customers',
        difficulty: 'Easy/Medium',
        prompt:
          'Return customer_name and total_spend for customers whose total spend exceeds the average total spend per customer. Sort highest first.',
        setup: `CREATE TABLE customers (customer_id INT, customer_name VARCHAR(100), city VARCHAR(100));
CREATE TABLE orders (order_id INT, customer_id INT, order_date DATE, amount DECIMAL(10,2));
INSERT INTO customers VALUES (1,'Priya Sharma','Mumbai'),(2,'James O''Brien','Dublin'),(3,'Ananya Iyer','Bangalore'),(4,'Carlos Mendez','Mexico City'),(5,'Fatima Al-Rashid','Dubai'),(6,'Ravi Kumar','Chennai');
INSERT INTO orders VALUES
(101,1,'2024-01-05',1200),(102,1,'2024-02-10',850),(103,2,'2024-01-12',400),(104,3,'2024-01-20',2100),
(105,3,'2024-03-01',950),(106,4,'2024-02-14',320),(107,5,'2024-01-08',1800),(108,5,'2024-03-15',760),
(109,6,'2024-02-22',510),(110,6,'2024-03-10',290);`,
        solution: `-- Cleaner CTE version (avoids repeating the derived table)
WITH customer_totals AS (
    SELECT customer_id, SUM(amount) AS total_spend
    FROM   orders
    GROUP  BY customer_id
)
SELECT c.customer_name, ct.total_spend
FROM   customers c
JOIN   customer_totals ct ON c.customer_id = ct.customer_id
WHERE  ct.total_spend > (SELECT AVG(total_spend) FROM customer_totals)
ORDER  BY ct.total_spend DESC;`,
        output: {
          headers: ['customer_name', 'total_spend'],
          rows: [
            ['Ananya Iyer', '3050.00'],
            ['Fatima Al-Rashid', '2560.00'],
            ['Priya Sharma', '2050.00'],
          ],
        },
        reasoning:
          'Trap: average total spend per customer = AVG of per-customer sums (9180 / 6 = 1530.00), NOT AVG(amount) over individual orders.',
      },
    },
  ],
  commonMistakes: [
    'Using = NULL instead of IS NULL.',
    'Putting an aggregate (COUNT(*) > 5) in WHERE instead of HAVING.',
    'Using a SELECT alias in WHERE or HAVING.',
    'Selecting a non-grouped, non-aggregated column with GROUP BY.',
    'Forgetting the secondary ORDER BY tie-breaker.',
    'Using INNER JOIN when unmatched rows must be kept, or filtering right table in WHERE.',
    'Ambiguous column names across joined tables — always alias and qualify.',
    'Masking join fan-out duplicates with DISTINCT instead of fixing the join.',
    'Using NOT IN against a nullable column instead of NOT EXISTS.',
    'Averaging individual order amounts instead of per-customer totals.',
    'Integer division (3/5 = 0) when computing percentages — multiply by 100.0.',
    'Using LIMIT without ORDER BY (non-deterministic output).',
  ],
  practice: [
    'Day 1: LeetCode #1757 Recyclable and Low Fat Products; HackerRank Revising the Select Query I',
    'Day 2: LeetCode #596 Classes More Than 5 Students',
    'Day 3: LeetCode #175 Combine Two Tables; #183 Customers Who Never Order',
    'Day 4: LeetCode #584 Find Customer Referee; DataLemur Page With No Likes',
    'Day 5: LeetCode #181 Employees Earning More Than Their Managers; #180 Consecutive Numbers',
    'Day 6: LeetCode #607 Sales Person (NOT EXISTS)',
  ],
};
