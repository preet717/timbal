/**
 * 12-Week Data Engineering Roadmap — Week 6
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-6',
  num: 6,
  month: 2,
  shortTitle: 'Lakehouse & Databricks',
  title: 'Week 6 — Lakehouse Engineering & Databricks',
  guideTitle: 'Lakehouse Internals',
  tagline:
    'Master Delta Lake vs. Apache Iceberg, ACID transaction logs, Medallion architecture, Liquid Clustering, Unity Catalog, and Photon.',
  problem:
    'Plain Parquet data lakes on S3 lack ACID transactions: concurrent writers corrupt tables, failed jobs leave partial files, and GDPR row deletes require rewriting entire partitions. Open Table Formats solve this by adding a transactional metadata layer over object storage.',
  underTheHood: [
    '<strong>Delta Lake vs. Apache Iceberg Internals:</strong> Both provide Snapshot Isolation (MVCC) over immutable Parquet files. <strong>Delta Lake</strong> stores ordered JSON commits + Parquet checkpoints inside <code>_delta_log/</code>. <strong>Apache Iceberg</strong> uses a 3-tier metadata tree: <code>metadata.json</code> → <em>Manifest List</em> (snapshot) → <em>Manifest Files</em> (file-level column min/max bounds).',
    "<strong>Time Travel &amp; Schema Governance:</strong> Because old Parquet files aren't deleted immediately, you can query historical snapshots (<code>VERSION AS OF</code>). Schema Enforcement rejects bad types on write; Schema Evolution (<code>mergeSchema</code>) safely adds new columns.",
    '<strong>Compaction &amp; Clustering:</strong> <code>OPTIMIZE</code> compacts small files into ~1 GB targets. <code>VACUUM</code> permanently deletes unreferenced files older than the retention window (default 7 days). <strong>Liquid Clustering</strong> replaces rigid partitioning + Z-Ordering by incrementally clustering data on multiple keys without full table rewrites.',
    '<strong>Medallion Architecture:</strong> <strong>Bronze</strong> = raw append-only ingestion with audit metadata; <strong>Silver</strong> = deduplicated, typed, conformed entities; <strong>Gold</strong> = business-level star schemas and feature/KPI aggregates.',
    '<strong>Databricks Platform:</strong> <strong>Unity Catalog</strong> provides centralized 3-level namespace (<code>catalog.schema.table</code>), row/column security, and automated lineage. <strong>Photon</strong> is a vectorized C++ execution engine replacing JVM stages for 2–8x faster SQL/DataFrame queries.',
  ],
  extraTable: {
    headers: ['Capability', 'Delta Lake', 'Apache Iceberg'],
    rows: [
      [
        'Metadata Layer',
        '_delta_log/ JSON commits + Parquet checkpoints',
        'metadata.json → Manifest Lists → Manifest Files',
      ],
      [
        'Partition Evolution',
        'Liquid Clustering (no partition rewrite)',
        'Hidden Partitioning & in-place Partition Evolution',
      ],
      [
        'Deletion Vectors',
        'Deletion Vectors (MoR fast deletes)',
        'Position & Equality Delete files (CoW & MoR)',
      ],
      [
        'Engine Ecosystem',
        'Databricks native + Spark, Trino, DuckDB, UniForm',
        'Engine-agnostic (Snowflake, Athena, Spark, Trino, Flink)',
      ],
    ],
  },
  diagramSvg: `
          <svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="#34d399"/></marker></defs>
            <rect x="14" y="28" width="210" height="92" rx="10" fill="#1e293b" stroke="#d97706" stroke-width="2"/>
            <text x="119" y="52" fill="#fbbf24" font-size="12" font-weight="700" text-anchor="middle">BRONZE (Raw)</text>
            <text x="119" y="72" fill="#e2e8f0" font-size="10" text-anchor="middle">Append-only exact source copy</text>
            <text x="119" y="89" fill="#94a3b8" font-size="9.5" text-anchor="middle">Auto Loader / Kafka Landing</text>
            <text x="119" y="106" fill="#94a3b8" font-size="9" text-anchor="middle">+ _ingested_at, _source_file</text>
            <line x1="224" y1="74" x2="268" y2="74" stroke="#34d399" stroke-width="2" marker-end="url(#arr6)"/>
            <rect x="272" y="28" width="216" height="92" rx="10" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <text x="380" y="52" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">SILVER (Cleaned &amp; Conformed)</text>
            <text x="380" y="72" fill="#e2e8f0" font-size="10" text-anchor="middle">Deduplicated, Typed, Validated</text>
            <text x="380" y="89" fill="#94a3b8" font-size="9.5" text-anchor="middle">MERGE Upserts + DQ Expectations</text>
            <text x="380" y="106" fill="#94a3b8" font-size="9" text-anchor="middle">Liquid Clustering + Deletion Vectors</text>
            <line x1="488" y1="74" x2="532" y2="74" stroke="#34d399" stroke-width="2" marker-end="url(#arr6)"/>
            <rect x="536" y="28" width="210" height="92" rx="10" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
            <text x="641" y="52" fill="#34d399" font-size="12" font-weight="700" text-anchor="middle">GOLD (Business Curated)</text>
            <text x="641" y="72" fill="#e2e8f0" font-size="10" text-anchor="middle">Star Schemas &amp; KPI Marts</text>
            <text x="641" y="89" fill="#94a3b8" font-size="9.5" text-anchor="middle">BI Dashboards &amp; ML Features</text>
            <text x="641" y="106" fill="#94a3b8" font-size="9" text-anchor="middle">Governed via Unity Catalog</text>
          </svg>`,
  diagramCaption: 'Medallion Lakehouse Architecture governed by Unity Catalog and Open Table Formats.',
  codeTitle: 'lakehouse/delta_silver_merge.sql',
  codeLang: 'sql',
  code: `-- Create Silver Table with Liquid Clustering (replaces manual Z-ORDER)
CREATE TABLE IF NOT EXISTS prod.silver.orders (
    order_id       STRING NOT NULL,
    customer_id    STRING NOT NULL,
    order_status   STRING,
    amount_usd     DECIMAL(12,2),
    updated_at     TIMESTAMP
)
USING DELTA
CLUSTER BY (customer_id, updated_at)
TBLPROPERTIES (
    'delta.enableDeletionVectors' = 'true',
    'delta.autoOptimize.optimizeWrite' = 'true'
);

-- Incremental Idempotent MERGE from Bronze
MERGE INTO prod.silver.orders AS target
USING (
    SELECT * FROM prod.bronze.orders_raw
    WHERE _ingested_at >= CURRENT_TIMESTAMP() - INTERVAL 1 DAY
    QUALIFY ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) = 1
) AS src
ON target.order_id = src.order_id
WHEN MATCHED AND src.updated_at > target.updated_at THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;

-- Table Maintenance: Compact small files & purge stale files (> 7 days)
OPTIMIZE prod.silver.orders;
VACUUM prod.silver.orders RETAIN 168 HOURS;`,
  pitfalls: [
    {
      tag: 'VACUUM Danger',
      text: 'Running VACUUM RETAIN 0 HOURS while long-running readers are active causes FileNotFoundException and destroys Time Travel history. Keep default 168h (7 days).',
    },
    {
      tag: 'Over-Partitioning',
      text: "Partitioning a 50 GB table by (country, date, hour) creates tiny files that destroy read speed. Don't partition tables under 1 TB—use Liquid Clustering instead.",
    },
    {
      tag: 'Copy-on-Write vs MoR',
      text: 'Frequent small UPDATE/DELETEs on Copy-on-Write tables rewrite entire Parquet files. Enable Deletion Vectors (Delta) or Merge-on-Read (Iceberg).',
    },
    {
      tag: 'Bronze Mutability',
      text: 'Never overwrite Bronze data. Bronze is your replayable source of truth when a Silver transformation bug is discovered weeks later.',
    },
  ],
  qa: [
    {
      q: 'How does Delta Lake guarantee ACID transactions on S3, which is an object store?',
      a: 'Delta uses an ordered, append-only transaction log (<code>_delta_log/000001.json</code>) with optimistic concurrency control. Readers see a consistent snapshot by reading the latest committed log entry, while writers use atomic put-if-absent (or coordinator locks on S3) to ensure two concurrent commits never overwrite each other.',
    },
    {
      q: 'Why is Liquid Clustering an improvement over traditional Hive Partitioning + Z-Ordering?',
      a: 'Traditional partitioning locks you into a rigid folder layout and causes small-file skew if cardinality grows; Z-Ordering requires expensive full-partition rewrites. Liquid Clustering incrementally clusters newly added data on multiple columns and lets you change clustering keys without rewriting historical data.',
    },
    {
      q: 'What is the difference between Copy-on-Write (CoW) and Merge-on-Read (MoR)?',
      a: '<strong>CoW</strong> rewrites the entire Parquet file whenever even 1 row changes—fast reads, slower writes. <strong>MoR</strong> (or Delta Deletion Vectors) writes tiny delta/delete marker files on update—very fast writes/deletes, with slight read-time reconciliation until background compaction runs.',
    },
    {
      q: 'What problems does Databricks Unity Catalog solve?',
      a: 'Unity Catalog replaces fragmented Hive Metastores with a single multi-workspace governance layer: 3-level namespaces (<code>catalog.schema.table</code>), fine-grained RBAC + row/column masking, automated column-level lineage, and data discovery.',
    },
  ],
  exercise:
    'Build a Bronze → Silver → Gold pipeline in Databricks Free/Community Edition (or local PySpark + Delta Lake), demonstrate schema evolution, incremental MERGE, time travel, and publish <strong>Lakehouse Internals</strong>.',
  dod: [
    'Can compare Delta Lake and Apache Iceberg internals (transaction logs vs. manifest trees).',
    'Can justify Bronze/Silver/Gold responsibilities and CoW vs. MoR trade-offs.',
    'Built and documented a working Medallion pipeline with OPTIMIZE/VACUUM.',
  ],
  refs: [
    { label: 'Delta Lake Documentation', url: 'https://docs.delta.io/latest/index.html' },
    { label: 'Apache Iceberg Table Spec', url: 'https://iceberg.apache.org/spec/' },
  ],
};
