/**
 * 12-Week Data Engineering Roadmap — Week 4
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-4',
  num: 4,
  month: 1,
  shortTitle: 'PySpark & Spark Internals',
  title: 'Week 4 — PySpark & Spark Internals',
  guideTitle: 'PySpark Performance Tuning Guide',
  tagline:
    'Understand DAGs, Catalyst, Tungsten, AQE, broadcast joins, data skew salting, shuffle spill, and small-file compaction.',
  problem:
    'PySpark jobs that pass unit tests on 10 MB of data frequently crawl for hours or crash with Executor OOM on 2 TB in production due to skewed join keys, unintended shuffles, Python UDF serialization overhead, or millions of tiny 50 KB files.',
  underTheHood: [
    '<strong>Architecture Hierarchy:</strong> The <strong>Driver</strong> builds the Logical Plan → Catalyst Optimizer → Physical Plan → DAG of <strong>Stages</strong> (split at shuffle boundaries) → <strong>Tasks</strong> (1 task per partition) scheduled across <strong>Executors</strong>.',
    '<strong>Catalyst &amp; Tungsten:</strong> Catalyst applies predicate pushdown, column pruning, and join reordering. Tungsten executes directly on off-heap binary memory with Whole-Stage Code Generation (JVM bytecode), bypassing Python/JVM GC overhead—which is why native Spark SQL functions crush row-by-row Python UDFs.',
    '<strong>Narrow vs. Wide Transformations:</strong> Narrow (<code>filter</code>, <code>map</code>, <code>select</code>) stay within one partition (no network I/O). Wide (<code>groupBy</code>, <code>join</code>, <code>repartition</code>) trigger a <strong>Shuffle</strong>—writing sort files to disk and transferring data across executors.',
    '<strong>Adaptive Query Execution (AQE):</strong> Enabled by default in Spark 3.x (<code>spark.sql.adaptive.enabled=true</code>). AQE dynamically coalesces post-shuffle partitions, converts Sort-Merge Joins to Broadcast Hash Joins at runtime, and automatically splits skewed join partitions.',
    '<strong>Memory &amp; Spill:</strong> Unified Executor memory is split between Execution (shuffles, joins, sorts) and Storage (caching). When Execution memory fills up, Spark <strong>spills</strong> data to local disk—visible in Spark UI as <em>Spill (Memory)</em> and <em>Spill (Disk)</em>.',
  ],
  diagramSvg: `
          <svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="#38bdf8"/></marker></defs>
            <rect x="12" y="28" width="170" height="118" rx="10" fill="#1e293b" stroke="#6366f1" stroke-width="2"/>
            <text x="97" y="52" fill="#818cf8" font-size="12" font-weight="700" text-anchor="middle">DRIVER</text>
            <text x="97" y="74" fill="#e2e8f0" font-size="10" text-anchor="middle">SparkSession</text>
            <text x="97" y="92" fill="#94a3b8" font-size="9.5" text-anchor="middle">Catalyst Optimizer</text>
            <text x="97" y="110" fill="#94a3b8" font-size="9.5" text-anchor="middle">DAG Scheduler (Stages)</text>
            <text x="97" y="128" fill="#34d399" font-size="9.5" text-anchor="middle">AQE Runtime Re-plan</text>
            <line x1="182" y1="87" x2="232" y2="87" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr4)"/>
            <rect x="236" y="45" width="132" height="84" rx="8" fill="#151b2b" stroke="#22d3ee" stroke-width="1.5"/>
            <text x="302" y="72" fill="#22d3ee" font-size="11" font-weight="700" text-anchor="middle">Cluster Manager</text>
            <text x="302" y="92" fill="#94a3b8" font-size="9.5" text-anchor="middle">YARN / K8s / EMR</text>
            <text x="302" y="108" fill="#94a3b8" font-size="9.5" text-anchor="middle">Allocates Executors</text>
            <line x1="368" y1="68" x2="430" y2="48" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#arr4)"/>
            <line x1="368" y1="106" x2="430" y2="126" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#arr4)"/>
            <rect x="434" y="14" width="310" height="66" rx="8" fill="#151b2b" stroke="#34d399" stroke-width="1.5"/>
            <text x="454" y="36" fill="#34d399" font-size="11" font-weight="700">Executor 1 (JVM + Tungsten Off-Heap)</text>
            <text x="454" y="54" fill="#94a3b8" font-size="9.5">Task 1 (Part 0) | Task 2 (Part 1) | Shuffle Spill Disk</text>
            <text x="454" y="69" fill="#fbbf24" font-size="9">Unified Memory: Execution + Storage Cache</text>
            <rect x="434" y="96" width="310" height="66" rx="8" fill="#151b2b" stroke="#34d399" stroke-width="1.5"/>
            <text x="454" y="118" fill="#34d399" font-size="11" font-weight="700">Executor 2 (JVM + Tungsten Off-Heap)</text>
            <text x="454" y="136" fill="#94a3b8" font-size="9.5">Task 3 (Part 2) | Task 4 (Part 3) | Shuffle Spill Disk</text>
            <text x="454" y="151" fill="#fbbf24" font-size="9">Broadcast Hash Table replicated in RAM</text>
          </svg>`,
  diagramCaption: 'Apache Spark Execution Architecture: Driver Catalyst/AQE planning to Executor Tasks.',
  codeTitle: 'pyspark/skew_salting_and_aqe.py',
  codeLang: 'python',
  code: `from pyspark.sql import SparkSession, functions as F

spark = (
    SparkSession.builder.appName("SkewAndBroadcastTuning")
    .config("spark.sql.adaptive.enabled", "true")
    .config("spark.sql.adaptive.skewJoin.enabled", "true")
    .config("spark.sql.adaptive.coalescePartitions.enabled", "true")
    .config("spark.sql.autoBroadcastJoinThreshold", 64 * 1024 * 1024)  # 64 MB
    .getOrCreate()
)

# 1. Broadcast Hash Join (eliminates shuffle on the large fact table)
enriched = fact_orders.join(F.broadcast(dim_products), on="product_id", how="left")

# 2. Manual Salting for extreme key skew (e.g., NULL or bot user_id = 0)
SALT_BUCKETS = 16
salted_fact = fact_events.withColumn(
    "salt", (F.rand() * SALT_BUCKETS).cast("int")
)
# Explode the smaller dimension table across all salt buckets
salted_dim = dim_users.withColumn(
    "salt", F.explode(F.array([F.lit(i) for i in range(SALT_BUCKETS)]))
)
balanced_join = salted_fact.join(
    salted_dim, on=["user_id", "salt"], how="inner"
).drop("salt")

# 3. Fix Small Files before writing to S3 (target ~128-256 MB per file)
(
    balanced_join
    .repartition(32, "event_date")  # full shuffle for even file sizes
    .write.mode("overwrite")
    .partitionBy("event_date")
    .parquet("s3a://timbal-lake/silver/events/")
)`,
  pitfalls: [
    {
      tag: 'Driver OOM',
      text: 'Calling .collect(), .toPandas(), or broadcasting a 2 GB table crashes the Driver. Always check df.count() / size before collecting or broadcasting.',
    },
    {
      tag: 'Coalesce vs Repartition',
      text: 'coalesce(n) avoids a shuffle by merging partitions locally, but can create uneven file sizes and reduce upstream parallelism. Use repartition(n) when writing balanced Parquet files.',
    },
    {
      tag: 'Python UDF Tax',
      text: 'Standard Python UDFs serialize every row between JVM and Python workers via Pickle. Use built-in pyspark.sql.functions or Arrow-backed Pandas UDFs.',
    },
    {
      tag: 'Data Skew',
      text: 'If 199 tasks finish in 5 seconds and 1 task takes 40 minutes in Spark UI, you have key skew. Enable AQE skewJoin, filter NULL join keys, or salt the skewed key.',
    },
  ],
  qa: [
    {
      q: 'Walk through what happens in Spark when you run a groupBy().agg() followed by a write().',
      a: 'Transformations are lazy—nothing runs until <code>write()</code> triggers an Action. Catalyst optimizes the logical plan, Tungsten generates physical stage code, and the DAG Scheduler splits the job at the <code>groupBy</code> shuffle boundary into Stage 1 (map-side partial aggregation + shuffle write) and Stage 2 (shuffle read + final aggregation + Parquet write).',
    },
    {
      q: 'How do you diagnose and fix a Spark job with heavy Shuffle Spill in Spark UI?',
      a: 'In the Stages tab, look for high <em>Spill (Memory)</em> and <em>Spill (Disk)</em>. Fixes: (1) increase <code>spark.sql.shuffle.partitions</code> (or let AQE tune it) so each task handles ~128–256 MB; (2) check for skewed keys; (3) increase executor memory / memory overhead; (4) filter and select only required columns before the shuffle.',
    },
    {
      q: 'When does Spark choose Broadcast Hash Join vs. Sort-Merge Join?',
      a: 'Spark picks <strong>Broadcast Hash Join</strong> when one side is below <code>autoBroadcastJoinThreshold</code> (default 10 MB) or explicitly wrapped in <code>F.broadcast()</code>—avoiding a shuffle of the large table. When both tables are large, Spark defaults to <strong>Sort-Merge Join</strong>, which shuffles and sorts both sides by the join key.',
    },
    {
      q: 'Why are millions of small files bad for Spark and how do you solve it?',
      a: 'Every file requires metadata listing (slow S3 ListObjects), driver memory for task scheduling, and tiny tasks dominated by startup overhead. Solve it with <code>repartition()</code> / <code>maxRecordsPerFile</code> on write, AQE coalescing, or Delta/Iceberg <code>OPTIMIZE</code> compaction jobs.',
    },
  ],
  exercise:
    'Take a deliberately slow PySpark script (skewed join + Python UDF + 500 tiny output files), benchmark Stage duration &amp; Spill in Spark UI, refactor with AQE/salting/native functions, and publish your <strong>PySpark Performance Tuning Guide</strong>.',
  dod: [
    'Can trace a PySpark job from Logical Plan → Catalyst → Stages → Tasks.',
    'Can diagnose data skew, shuffle spill, and OOM errors from Spark UI metrics.',
    'Resume & portfolio finalized — ready to begin technical screens in Week 5.',
  ],
  refs: [
    {
      label: 'Apache Spark SQL Performance Tuning Docs',
      url: 'https://spark.apache.org/docs/latest/sql-performance-tuning.html',
    },
  ],
};
