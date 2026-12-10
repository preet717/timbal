/**
 * 12-Week Data Engineering Roadmap — Week 7
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-7',
  num: 7,
  month: 2,
  shortTitle: 'Snowflake & dbt',
  title: 'Week 7 — Snowflake & dbt',
  guideTitle: 'Snowflake + dbt Field Guide',
  tagline:
    'Master Snowflake decoupled compute/storage, micro-partition pruning, Streams & Tasks, and production dbt incremental models & SCD2 snapshots.',
  problem:
    'Analytics teams struggle when transformation SQL lives in undocumented stored procedures with no version control, no automated data-quality tests, and runaway warehouse compute bills caused by full-table daily rebuilds.',
  underTheHood: [
    '<strong>Snowflake 3-Layer Architecture:</strong> (1) <em>Cloud Services</em> (auth, optimizer, metadata), (2) <em>Virtual Warehouses</em> (independent MPP compute clusters—isolate BI from ETL), and (3) <em>Centralized Storage</em> (compressed, immutable <strong>Micro-Partitions</strong> of 50–500 MB uncompressed).',
    "<strong>Pruning &amp; Clustering:</strong> Cloud Services tracks min/max values for every column in every micro-partition, skipping 99% of partitions automatically. For multi-TB tables whose natural ingestion order doesn't match query filters, define a <strong>Clustering Key</strong>.",
    '<strong>Zero-Copy Cloning &amp; Streams/Tasks:</strong> <code>CREATE TABLE dev_orders CLONE prod_orders</code> copies only metadata pointers (instant, $0 extra storage until mutated). <strong>Streams</strong> capture CDC deltas on a table; <strong>Tasks</strong> schedule SQL runs when a stream has data.',
    '<strong>dbt Core Materializations:</strong> <code>view</code> (zero storage, computed on read), <code>table</code> (fast read, full rebuild), <code>incremental</code> (processes only new rows via <code>is_incremental()</code> + <code>merge</code>), and <code>ephemeral</code> (inlined CTE). <strong>dbt Snapshots</strong> automate SCD Type 2 out of the box.',
  ],
  codeTitle: 'dbt/models/marts/fct_orders.sql',
  codeLang: 'sql',
  code: `{{
  config(
    materialized='incremental',
    unique_key='order_id',
    incremental_strategy='merge',
    cluster_by=['order_date'],
    on_schema_change='append_new_columns'
  )
}}

WITH src AS (
    SELECT
        order_id,
        customer_id,
        order_date,
        status,
        amount_usd,
        updated_at
    FROM {{ ref('stg_orders') }}
    {% if is_incremental() %}
      -- 3-day lookback handles late-arriving updates idempotently
      WHERE updated_at >= (
          SELECT DATEADD(day, -3, MAX(updated_at)) FROM {{ this }}
      )
    {% endif %}
)
SELECT * FROM src

/* --- schema.yml Tests (paired with this model) ---
models:
  - name: fct_orders
    columns:
      - name: order_id
        tests: [not_null, unique]
      - name: status
        tests:
          - accepted_values:
              values: ['pending', 'paid', 'shipped', 'refunded']
*/`,
  pitfalls: [
    {
      tag: 'Snowflake Cost',
      text: 'Set AUTO_SUSPEND = 60 seconds and Resource Monitors on every Virtual Warehouse. Scaling UP (XS → L) speeds up complex queries; scaling OUT (multi-cluster) solves concurrency queues.',
    },
    {
      tag: 'dbt Incremental Drift',
      text: 'Without a lookback window (e.g., -3 days), late-arriving records get missed permanently. Always pair incremental models with a unique_key merge strategy.',
    },
    {
      tag: 'Over-Clustering',
      text: 'Snowflake Automatic Clustering consumes background credits continuously. Only add clustering keys on multi-TB tables with high partition overlap.',
    },
    {
      tag: 'Testing Gaps',
      text: "Generic tests (unique, not_null) aren't enough—add singular SQL tests for business invariants (e.g., revenue_after_discount >= 0).",
    },
  ],
  qa: [
    {
      q: 'How does Snowflake separate storage and compute, and why is it powerful?',
      a: 'Data lives in centralized cloud object storage as immutable micro-partitions, while Virtual Warehouses are stateless MPP clusters that spin up/down in seconds. You can run an XL warehouse for nightly dbt ETL and an S multi-cluster warehouse for Tableau BI on the exact same data with zero resource contention.',
    },
    {
      q: 'When should you scale a Snowflake warehouse UP vs. OUT?',
      a: 'Scale <strong>UP</strong> (resize M → L → XL) when a single heavy query spills to remote disk or runs too slowly. Scale <strong>OUT</strong> (add clusters in a multi-cluster warehouse) when many concurrent BI users experience query queueing.',
    },
    {
      q: 'How do dbt Snapshots implement SCD Type 2?',
      a: 'You configure a snapshot with a <code>unique_key</code> and either a <code>timestamp</code> strategy (comparing <code>updated_at</code>) or <code>check</code> strategy (comparing column hashes). dbt automatically maintains <code>dbt_valid_from</code> and <code>dbt_valid_to</code> columns on every run.',
    },
    {
      q: 'Explain Snowflake Zero-Copy Cloning and a practical CI/CD use case for it.',
      a: 'Zero-Copy Cloning creates a new database/schema/table by copying only metadata references to existing micro-partitions—instantaneous and free until rows diverge. In CI/CD, you clone <code>PROD</code> into <code>PR_123_DB</code>, run <code>dbt build</code> on the PR branch against real production data, validate tests, and drop the clone.',
    },
  ],
  exercise:
    'Build a dbt Core project on Snowflake (free trial) with staging views, an incremental MERGE fact table, an SCD Type 2 snapshot, generic + singular data tests, and generated lineage docs. Publish <strong>Snowflake + dbt Field Guide</strong>.',
  dod: [
    'Can explain Snowflake micro-partitions, clustering keys, scale-up vs. scale-out, and zero-copy cloning.',
    'Implemented dbt incremental MERGE models, SCD2 snapshots, and automated quality tests.',
    'Published Snowflake + dbt Field Guide with lineage graph.',
  ],
  refs: [
    {
      label: 'Snowflake Micro-Partitions & Clustering Docs',
      url: 'https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions',
    },
    {
      label: 'dbt Core Incremental Models Guide',
      url: 'https://docs.getdbt.com/docs/build/incremental-models',
    },
  ],
};
