/**
 * 12-Week Data Engineering Roadmap — Week 10
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-10',
  num: 10,
  month: 3,
  shortTitle: 'Spark Structured Streaming',
  title: 'Week 10 — Spark Structured Streaming',
  guideTitle: 'Real-Time Lakehouse Guide',
  tagline:
    'Build fault-tolerant Kafka-to-Delta streaming pipelines with event-time watermarks, stateful aggregations, deduplication, and checkpoint recovery.',
  problem:
    'Real-time event streams arrive out of order, contain duplicates from network retries, and crash mid-flight. Without watermarks, stateful streaming aggregations accumulate unbounded state in RAM until the cluster OOMs; without checkpoints, restarts reprocess or skip data.',
  underTheHood: [
    '<strong>Micro-Batch vs. Continuous Processing:</strong> Structured Streaming treats a stream as an unbounded append-only table. Default <strong>Micro-Batch</strong> executes small Spark jobs (~100ms–seconds latency) with full exactly-once guarantees. <strong>AvailableNow</strong> trigger processes all pending backlog as incremental micro-batches then shuts down—huge cost saver for near-real-time batch!',
    "<strong>Event Time vs. Processing Time:</strong> Always window by <strong>Event Time</strong> (when the user clicked), not Processing Time (when Spark received it), so network delays don't corrupt hourly metrics.",
    '<strong>Watermarking:</strong> <code>withWatermark("event_time", "10 minutes")</code> tells Spark: "Track the max observed event time; drop state older than <code>max_event_time - 10 min</code>." This bounds state-store memory while tolerating late data up to 10 minutes.',
    '<strong>Checkpointing &amp; Fault Tolerance:</strong> The checkpoint directory on S3 stores Kafka offsets (write-ahead log) and RocksDB state-store snapshots. On crash/restart, Spark resumes from the exact uncommitted offset—never losing data.',
    '<strong>Output Modes:</strong> <code>append</code> (only finalized rows past watermark), <code>update</code> (only changed aggregate rows), and <code>complete</code> (entire result table every batch).',
  ],
  codeTitle: 'streaming/kafka_to_delta_stream.py',
  codeLang: 'python',
  code: `from pyspark.sql import SparkSession, functions as F, types as T

spark = (
    SparkSession.builder.appName("KafkaToDeltaSilver")
    .config("spark.sql.streaming.stateStore.providerClass",
            "org.apache.spark.sql.execution.streaming.state.RocksDBStateStoreProvider")
    .getOrCreate()
)

schema = T.StructType([
    T.StructField("event_id", T.StringType()),
    T.StructField("user_id", T.StringType()),
    T.StructField("amount", T.DoubleType()),
    T.StructField("event_ts", T.TimestampType()),
])

raw_stream = (
    spark.readStream.format("kafka")
    .option("kafka.bootstrap.servers", "localhost:9092")
    .option("subscribe", "orders.events")
    .option("startingOffsets", "latest")
    .load()
)

silver_df = (
    raw_stream
    .select(F.from_json(F.col("value").cast("string"), schema).alias("d"))
    .select("d.*")
    .withWatermark("event_ts", "10 minutes")
    .dropDuplicatesWithinWatermark(["event_id"])  # bounded-state dedup
)

query = (
    silver_df.writeStream
    .format("delta")
    .outputMode("append")
    .option("checkpointLocation", "s3a://timbal-lake/checkpoints/silver_orders")
    .trigger(processingTime="30 seconds")  # or trigger(availableNow=True)
    .toTable("prod.silver.orders_stream")
)`,
  pitfalls: [
    {
      tag: 'Unbounded State OOM',
      text: 'Calling dropDuplicates() or groupBy() without withWatermark() stores every seen key forever until Executors crash. Always pair with withWatermark + RocksDB state store.',
    },
    {
      tag: 'Checkpoint Compatibility',
      text: 'Changing stateful operators or column schemas can break existing checkpoints. Version checkpoint paths when deploying breaking topology changes.',
    },
    {
      tag: 'Append Mode + Aggregations',
      text: "In Append mode, Spark waits until the watermark passes the window end before emitting rows—so you won't see output until newer events advance the watermark.",
    },
    {
      tag: 'Cost Optimization',
      text: "If stakeholders only need 15-minute freshness, don't pay for a 24/7 streaming cluster—use trigger(availableNow=True) orchestrated every 15 minutes via Airflow/Databricks Workflows.",
    },
  ],
  qa: [
    {
      q: 'Explain how Watermarking works in Spark Structured Streaming.',
      a: 'A watermark defines a threshold for how late data can arrive (e.g., <code>10 minutes</code>). Spark tracks the maximum <code>event_time</code> seen so far; any window whose end time falls behind <code>max_event_time - 10 min</code> is finalized and evicted from state memory, preventing unbounded state growth.',
    },
    {
      q: 'How does Structured Streaming achieve end-to-end fault tolerance?',
      a: 'It combines (1) a <strong>replayable source</strong> (Kafka offsets), (2) durable <strong>Checkpointing</strong> (offset log + state snapshots on S3), and (3) an <strong>idempotent sink</strong> (Delta Lake/Iceberg transactional commits that ignore duplicate micro-batch IDs on retry).',
    },
    {
      q: 'What is trigger(availableNow=True) and when should you use it?',
      a: '<code>availableNow=True</code> processes all currently available Kafka/S3 data in multiple bounded micro-batches (respecting <code>maxOffsetsPerTrigger</code>) and then cleanly stops the cluster. It gives you streaming state/checkpointing semantics at batch compute costs.',
    },
    {
      q: 'How do Stream-Static joins differ from Stream-Stream joins?',
      a: '<strong>Stream-Static joins</strong> (e.g., streaming clicks joined with <code>dim_users</code>) are stateless—no watermark required, and the static table is refreshed each micro-batch. <strong>Stream-Stream joins</strong> buffer both streams in state and require watermarks + event-time range predicates on both sides to evict old unmatched rows.',
    },
  ],
  exercise:
    'Read your Week 9 Kafka topic with Spark Structured Streaming, apply a 10-minute watermark + deduplication, write to a Delta/Iceberg Silver table, kill &amp; restart the job to verify checkpoint recovery, and publish <strong>Real-Time Lakehouse Guide</strong>.',
  dod: [
    'Can explain event time, watermarks, RocksDB state stores, and Append/Update/Complete modes.',
    'Built a Kafka → Spark Structured Streaming → Delta/Iceberg pipeline with checkpoint recovery.',
    'Can justify trigger(availableNow=True) vs. 24/7 streaming for SLA/cost trade-offs.',
  ],
  refs: [
    {
      label: 'Spark Structured Streaming Programming Guide',
      url: 'https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html',
    },
  ],
};
