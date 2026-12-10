/**
 * 12-Week Data Engineering Roadmap — Week 3
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-3',
  num: 3,
  month: 1,
  shortTitle: 'Dimensional Data Modeling',
  title: 'Week 3 — Dimensional Data Modeling & Warehousing',
  guideTitle: 'Dimensional Modeling Playbook',
  tagline:
    'Design Kimball star schemas, define unambiguous fact grains, implement SCD Type 2, and master columnar MPP internals.',
  problem:
    'Normalized 3NF OLTP schemas are optimized for single-row writes, not analytics. Querying them for business KPIs requires 12-way joins, produces double-counted revenue when grains mix, and loses historical context whenever a customer changes tier or address.',
  underTheHood: [
    '<strong>Star vs. Snowflake Schema:</strong> Star schemas keep dimension tables denormalized (1 hop from Fact → Dim), maximizing BI readability and join speed in MPP warehouses. Snowflake normalizes dimensions into sub-tables, saving minor storage at the cost of extra joins.',
    '<strong>Fact Grain &amp; 3 Fact Types:</strong> Grain declares what <em>one row</em> represents (e.g., "one line item per order"). Never mix grains. (1) <strong>Transaction Fact</strong>: one row per discrete event (order line). (2) <strong>Periodic Snapshot</strong>: regular interval state (daily account balance). (3) <strong>Accumulating Snapshot</strong>: evolving workflow with milestone dates (order_placed → packed → shipped → delivered).',
    '<strong>Slowly Changing Dimensions (SCD 1–6):</strong> Type 1 overwrites (no history). <strong>Type 2</strong> inserts a new row with surrogate key, <code>valid_from</code>, <code>valid_to</code>, and <code>is_current</code> (full history). Type 3 adds a <code>prev_value</code> column. Type 4 uses a mini-dimension history table. Type 6 combines 1+2+3.',
    '<strong>Conformed Dimensions &amp; Late-Arriving Data:</strong> Shared dimensions (<code>dim_date</code>, <code>dim_customer</code>) ensure consistent drill-across KPIs. For late-arriving dimensions, insert an inferred placeholder member so the fact load never drops rows, then backfill attributes when the dimension arrives.',
    '<strong>Columnar Storage &amp; MPP:</strong> Analytical warehouses (Snowflake, Redshift, BigQuery) store each column contiguously, reading only queried columns, compressing heavily via RLE/dictionary encoding, and distributing execution across Massively Parallel Processing (MPP) nodes.',
  ],
  diagramSvg: `
          <svg viewBox="0 0 740 230" xmlns="http://www.w3.org/2000/svg">
            <rect x="260" y="62" width="220" height="106" rx="10" fill="#1e293b" stroke="#6366f1" stroke-width="2"/>
            <text x="370" y="84" fill="#818cf8" font-size="12" font-weight="700" text-anchor="middle">FACT_ORDER_ITEMS</text>
            <text x="370" y="102" fill="#e2e8f0" font-size="10" text-anchor="middle">Grain: 1 row per SKU per Order</text>
            <text x="370" y="122" fill="#94a3b8" font-size="9.5" text-anchor="middle">FK: date_sk, customer_sk, product_sk</text>
            <text x="370" y="140" fill="#34d399" font-size="9.5" text-anchor="middle">Measures: qty, unit_price, net_rev</text>
            <rect x="18" y="20" width="185" height="72" rx="8" fill="#151b2b" stroke="#22d3ee" stroke-width="1.5"/>
            <text x="110" y="42" fill="#22d3ee" font-size="11" font-weight="700" text-anchor="middle">DIM_CUSTOMER (SCD2)</text>
            <text x="110" y="60" fill="#94a3b8" font-size="9.5" text-anchor="middle">PK: customer_sk (surrogate)</text>
            <text x="110" y="75" fill="#94a3b8" font-size="9.5" text-anchor="middle">valid_from, valid_to, is_current</text>
            <rect x="18" y="136" width="185" height="68" rx="8" fill="#151b2b" stroke="#34d399" stroke-width="1.5"/>
            <text x="110" y="158" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">DIM_DATE (Conformed)</text>
            <text x="110" y="176" fill="#94a3b8" font-size="9.5" text-anchor="middle">PK: date_sk (YYYYMMDD)</text>
            <text x="110" y="191" fill="#94a3b8" font-size="9.5" text-anchor="middle">fiscal_qtr, is_holiday</text>
            <rect x="537" y="20" width="185" height="72" rx="8" fill="#151b2b" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="629" y="42" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="middle">DIM_PRODUCT</text>
            <text x="629" y="60" fill="#94a3b8" font-size="9.5" text-anchor="middle">PK: product_sk</text>
            <text x="629" y="75" fill="#94a3b8" font-size="9.5" text-anchor="middle">sku, category, brand (denorm)</text>
            <rect x="537" y="136" width="185" height="68" rx="8" fill="#151b2b" stroke="#fb7185" stroke-width="1.5"/>
            <text x="629" y="158" fill="#fb7185" font-size="11" font-weight="700" text-anchor="middle">DIM_STORE</text>
            <text x="629" y="176" fill="#94a3b8" font-size="9.5" text-anchor="middle">PK: store_sk</text>
            <text x="629" y="191" fill="#94a3b8" font-size="9.5" text-anchor="middle">region, country, channel</text>
            <line x1="203" y1="56" x2="260" y2="95" stroke="#64748b" stroke-width="1.5"/>
            <line x1="203" y1="170" x2="260" y2="140" stroke="#64748b" stroke-width="1.5"/>
            <line x1="537" y1="56" x2="480" y2="95" stroke="#64748b" stroke-width="1.5"/>
            <line x1="537" y1="170" x2="480" y2="140" stroke="#64748b" stroke-width="1.5"/>
          </svg>`,
  diagramCaption:
    'Kimball E-Commerce Star Schema with surrogate keys, SCD Type 2 customer dimension, and conformed date dimension.',
  codeTitle: 'sql/scd_type2_merge.sql',
  codeLang: 'sql',
  code: `-- Idempotent SCD Type 2 Upsert Pattern (Warehouse SQL)
-- Step 1: Close out active dimension rows whose tracked attributes changed
UPDATE dim_customer d
SET valid_to   = s.updated_at,
    is_current = FALSE
FROM stg_customer s
WHERE d.customer_id = s.customer_id
  AND d.is_current = TRUE
  AND (
      d.tier        IS DISTINCT FROM s.tier OR
      d.city        IS DISTINCT FROM s.city OR
      d.segment     IS DISTINCT FROM s.segment
  );

-- Step 2: Insert brand-new customers + new versions of changed customers
INSERT INTO dim_customer (
    customer_sk, customer_id, full_name, tier, city, segment,
    valid_from, valid_to, is_current
)
SELECT
    MD5(s.customer_id || '|' || s.updated_at::TEXT) AS customer_sk,
    s.customer_id,
    s.full_name,
    s.tier,
    s.city,
    s.segment,
    s.updated_at                                    AS valid_from,
    TIMESTAMP '9999-12-31 23:59:59'                 AS valid_to,
    TRUE                                            AS is_current
FROM stg_customer s
LEFT JOIN dim_customer d
  ON d.customer_id = s.customer_id AND d.is_current = TRUE
WHERE d.customer_id IS NULL;`,
  pitfalls: [
    {
      tag: 'Double Counting',
      text: 'Never store order-level shipping_fee on an order-line-item fact table unless allocated down to the line grain—otherwise SUM(shipping_fee) multiplies by line count.',
    },
    {
      tag: 'Natural Keys',
      text: 'Never use source-system natural keys as Fact FKs when tracking SCD2 history. Always join via surrogate keys (customer_sk) so historical facts point to the exact version active at order time.',
    },
    {
      tag: 'Semi-Additive Facts',
      text: 'Account balances or inventory counts in Periodic Snapshot facts can be summed across products/stores, NOT across time—use AVG or LAST_VALUE over time.',
    },
    {
      tag: 'NULL Comparisons',
      text: 'Use IS DISTINCT FROM (not !=) when detecting SCD2 attribute changes so NULL → value transitions are properly caught.',
    },
  ],
  qa: [
    {
      q: 'How do you choose between Transaction, Periodic Snapshot, and Accumulating Snapshot fact tables?',
      a: 'Use <strong>Transaction</strong> for discrete events (clicks, payments); <strong>Periodic Snapshot</strong> for regular point-in-time metrics (daily inventory, monthly MRR); and <strong>Accumulating Snapshot</strong> for processes with a fixed lifecycle and multiple milestone timestamps (loan application → underwritten → funded) where rows get updated as milestones complete.',
    },
    {
      q: 'How do you handle a late-arriving fact when using SCD Type 2 dimensions?',
      a: 'Instead of joining on <code>is_current = TRUE</code>, perform a point-in-time range join: <code>fact.event_ts &gt;= dim.valid_from AND fact.event_ts &lt; dim.valid_to</code> to attach the historical surrogate key that was active when the event actually occurred.',
    },
    {
      q: 'What is a Conformed Dimension and why does it matter?',
      a: 'A conformed dimension (like <code>dim_date</code> or <code>dim_product</code>) has identical keys, column names, and definitions across multiple fact tables (e.g., Sales and Support). It lets analysts safely combine metrics from separate business processes ("drill-across") without mismatched definitions.',
    },
    {
      q: 'Why do modern cloud warehouses still use Star Schemas even though storage is cheap?',
      a: 'Storage is cheap, but <strong>semantic clarity and BI query performance</strong> are priceless. Star schemas prevent fan-out join traps in BI tools (Tableau, Power BI, Looker), keep SQL simple for analysts, and maximize columnar scan efficiency.',
    },
  ],
  exercise:
    'Design an end-to-end FinTech or E-Commerce dimensional model (3 fact tables + 5 dimensions), draw the ER diagram, write the SCD2 SQL, and publish your <strong>Dimensional Modeling Playbook</strong>.',
  dod: [
    'Can declare a fact-table grain and defend Transaction vs. Periodic vs. Accumulating choices.',
    'Can implement and explain SCD Type 1, 2, 3, and late-arriving fact point-in-time joins.',
    'Published an end-to-end dimensional model with ER diagram on timbal.dev.',
  ],
  refs: [
    {
      label: 'Kimball Group — Dimensional Modeling Techniques',
      url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/',
    },
  ],
};
