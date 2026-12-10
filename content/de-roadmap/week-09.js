/**
 * 12-Week Data Engineering Roadmap — Week 9
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-9',
  num: 9,
  month: 3,
  shortTitle: 'Apache Kafka',
  title: 'Week 9 — Apache Kafka & Event Streaming',
  guideTitle: 'Kafka Internals & Trade-offs',
  tagline:
    'Master Kafka brokers, partitions, ISR replication, producer idempotence, consumer group rebalancing, Schema Registry, CDC, and DLQs.',
  problem:
    'Batch nightly pipelines introduce 24-hour data latency. Point-to-point webhooks collapse under traffic spikes and lose events when consumers go offline. Kafka acts as a durable, horizontally scalable distributed commit log decoupling producers from consumers.',
  underTheHood: [
    '<strong>Topics, Partitions &amp; Ordering:</strong> A topic is split into <strong>Partitions</strong> (append-only logs) distributed across <strong>Brokers</strong>. Ordering is guaranteed <em>only within a single partition</em>—so pick your partition key carefully (e.g., <code>order_id</code> or <code>user_id</code>).',
    '<strong>Replication &amp; ISR:</strong> Each partition has 1 Leader and N-1 Followers. Followers caught up within <code>replica.lag.time.max.ms</code> form the <strong>In-Sync Replicas (ISR)</strong>. Pair producer <code>acks=all</code> with topic <code>min.insync.replicas=2</code> (on RF=3) for zero data loss on broker failure.',
    '<strong>Delivery Semantics:</strong> <em>At-most-once</em> (commit offset before processing), <em>At-least-once</em> (commit offset after processing—requires idempotent sinks), and <em>Exactly-once (EOS)</em> (<code>enable.idempotence=true</code> + transactional APIs).',
    '<strong>Consumer Groups &amp; Rebalancing:</strong> Each partition is consumed by at most 1 consumer in a group (max parallelism = partition count). Use <code>CooperativeStickyAssignor</code> to avoid stop-the-world rebalances.',
    '<strong>Schema Registry &amp; Debezium CDC:</strong> Enforce backward/forward compatibility with Avro/Protobuf schemas so producers never break downstream consumers. <strong>Debezium</strong> tails Postgres/MySQL WAL/binlogs to stream row changes directly into Kafka with zero polling load.',
  ],
  diagramSvg: `
          <svg viewBox="0 0 760 170" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="arr9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="#22d3ee"/></marker></defs>
            <rect x="12" y="34" width="150" height="96" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="1.6"/>
            <text x="87" y="58" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">Producers / CDC</text>
            <text x="87" y="78" fill="#e2e8f0" font-size="9.5" text-anchor="middle">acks=all, idempotent</text>
            <text x="87" y="96" fill="#94a3b8" font-size="9" text-anchor="middle">Key Hash → Partition</text>
            <text x="87" y="113" fill="#fbbf24" font-size="9" text-anchor="middle">Schema Registry (Avro)</text>
            <line x1="162" y1="82" x2="206" y2="82" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#arr9)"/>
            <rect x="210" y="16" width="318" height="134" rx="10" fill="#151b2b" stroke="#6366f1" stroke-width="1.8"/>
            <text x="369" y="36" fill="#818cf8" font-size="11.5" font-weight="700" text-anchor="middle">Kafka Cluster (RF=3, min.insync.replicas=2)</text>
            <rect x="226" y="48" width="286" height="26" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
            <text x="369" y="65" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Partition 0 [Leader: B1] → Offsets: 0, 1, 2, 3, 4 (ISR: B1,B2,B3)</text>
            <rect x="226" y="81" width="286" height="26" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
            <text x="369" y="98" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Partition 1 [Leader: B2] → Offsets: 0, 1, 2, 3 (ISR: B1,B2,B3)</text>
            <rect x="226" y="114" width="286" height="26" rx="5" fill="#1e293b" stroke="#fb7185" stroke-width="1"/>
            <text x="369" y="131" fill="#fb7185" font-size="9.5" text-anchor="middle">orders.dlq (Dead-Letter Topic for poison pills)</text>
            <line x1="528" y1="62" x2="572" y2="62" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#arr9)"/>
            <line x1="528" y1="95" x2="572" y2="95" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#arr9)"/>
            <rect x="576" y="34" width="170" height="96" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="661" y="58" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="middle">Consumer Group</text>
            <text x="661" y="78" fill="#e2e8f0" font-size="9.5" text-anchor="middle">C1 → P0 | C2 → P1</text>
            <text x="661" y="96" fill="#94a3b8" font-size="9" text-anchor="middle">Manual Offset Commit</text>
            <text x="661" y="113" fill="#34d399" font-size="9" text-anchor="middle">Spark / Lakehouse Sink</text>
          </svg>`,
  diagramCaption:
    'Kafka Partitioned Log, ISR Replication, Consumer Group Parallelism, and Dead-Letter Queue routing.',
  codeTitle: 'kafka/producer_consumer_dlq.py',
  codeLang: 'python',
  code: `import json, logging
from confluent_kafka import Producer, Consumer

# 1. Durable, Idempotent Producer
producer = Producer({
    "bootstrap.servers": "localhost:9092",
    "acks": "all",
    "enable.idempotence": True,
    "retries": 10,
    "compression.type": "lz4",
})

def emit_order(order: dict):
    producer.produce(
        topic="orders.events",
        key=str(order["order_id"]),  # guarantees per-order ordering
        value=json.dumps(order).encode("utf-8"),
    )
    producer.poll(0)

# 2. At-Least-Once Consumer with Dead-Letter Queue (DLQ)
consumer = Consumer({
    "bootstrap.servers": "localhost:9092",
    "group.id": "orders-lakehouse-sink",
    "auto.offset.reset": "earliest",
    "enable.auto.commit": False,  # manual commit after safe processing
    "partition.assignment.strategy": "cooperative-sticky",
})
consumer.subscribe(["orders.events"])

while True:
    msg = consumer.poll(1.0)
    if msg is None or msg.error():
        continue
    try:
        event = json.loads(msg.value().decode("utf-8"))
        process_idempotently(event)  # e.g., MERGE into DB/Lakehouse
    except Exception as exc:
        logging.error("Poison pill at offset %s: %s", msg.offset(), exc)
        producer.produce("orders.dlq", key=msg.key(), value=msg.value())
        producer.flush()
    finally:
        consumer.commit(message=msg, asynchronous=False)`,
  pitfalls: [
    {
      tag: 'Auto-Commit Data Loss',
      text: 'Leaving enable.auto.commit=true commits offsets on a timer even if your consumer crashes mid-batch, causing silent data loss.',
    },
    {
      tag: 'Hot Partitions',
      text: 'Choosing a skewed key (like country="US") sends 80% of traffic to one partition while other consumers sit idle. Use high-cardinality keys (user_id/order_id).',
    },
    {
      tag: 'Poison Pill Blocking',
      text: 'Retrying an unparseable message forever stalls the entire partition. Route non-transient failures to a retry topic or DLQ and commit the offset.',
    },
    {
      tag: 'Rebalance Storms',
      text: 'If processing takes longer than max.poll.interval.ms (default 5 min), Kafka thinks the consumer died and triggers a rebalance. Keep batches small and tune poll limits.',
    },
  ],
  qa: [
    {
      q: 'How do acks=all and min.insync.replicas work together to prevent data loss?',
      a: '<code>acks=all</code> tells the producer to wait until the Leader and all In-Sync Replicas acknowledge the write. Setting <code>min.insync.replicas=2</code> (with Replication Factor 3) ensures that if 2 brokers go down, Kafka rejects writes rather than accepting them on a single vulnerable broker.',
    },
    {
      q: 'If a topic has 6 partitions and you spin up 10 consumers in the same consumer group, what happens?',
      a: "6 consumers will each be assigned 1 partition, and <strong>4 consumers will sit completely idle</strong>. To scale beyond 6 consumers, you must increase the topic's partition count (noting that changing partition count alters key-hash routing for new messages).",
    },
    {
      q: 'How does Debezium CDC capture database changes without hurting OLTP performance?',
      a: "Debezium reads directly from the database's Write-Ahead Log (PostgreSQL logical replication / MySQL binlog) rather than running <code>SELECT ... WHERE updated_at &gt; ?</code> polling queries. It captures every INSERT, UPDATE, and hard DELETE in real time with minimal DB overhead.",
    },
    {
      q: 'What is the difference between At-Least-Once + Idempotent Sink vs. Kafka Exactly-Once Semantics (EOS)?',
      a: 'Kafka EOS guarantees atomic read-process-write <em>within Kafka</em> (Kafka → Kafka). When writing to external sinks (Snowflake, S3, Postgres), true end-to-end exactly-once is achieved by <strong>At-Least-Once consumption + Idempotent Sink writes</strong> (e.g., MERGE/deduplication by event_id).',
    },
  ],
  exercise:
    'Run Kafka locally via Docker Compose, build a Python producer + manual-commit consumer with a Dead-Letter Queue for malformed events, and publish <strong>Kafka Internals &amp; Trade-offs</strong>.',
  dod: [
    'Can explain partitions, ISR, acks=all, consumer groups, and cooperative rebalancing.',
    'Built a Dockerized Kafka producer/consumer with manual offset commits and DLQ handling.',
    'Can reason clearly about delivery semantics and Debezium CDC.',
  ],
  refs: [
    { label: 'Apache Kafka Documentation', url: 'https://kafka.apache.org/documentation/' },
    {
      label: 'Debezium Architecture Overview',
      url: 'https://debezium.io/documentation/reference/stable/architecture.html',
    },
  ],
};
