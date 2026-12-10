/**
 * 12-Week Data Engineering Roadmap — Week 12
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-12',
  num: 12,
  month: 3,
  shortTitle: 'Capstone & System Design',
  title: 'Week 12 — Capstone, Launch & System Design Sprint',
  guideTitle: 'End-to-End Data Engineering Capstone',
  tagline:
    'Unify batch + streaming into one flagship architecture, master system design trade-offs (SLA, latency, cost, replay), and ace behavioral STAR interviews.',
  problem:
    "Knowing individual tools isn't enough for Senior/Lead DE interviews. Interviewers test whether you can gather ambiguous requirements, design a resilient hybrid Batch + Streaming architecture under SLA/budget constraints, handle backfills/governance, and communicate trade-offs clearly.",
  underTheHood: [
    '<strong>Hybrid Lakehouse (Kappa / Unified) Architecture:</strong> Stream real-time events (Kafka + Debezium CDC → Spark Structured Streaming) and batch sources (API/S3 → Airflow 3) into a single Open Table Format (Delta/Iceberg) Medallion Lakehouse, modeled with dbt Gold star schemas and served via Snowflake/Athena.',
    '<strong>System Design Interview Framework (45 min):</strong> (1) Clarify requirements (volume, latency SLA, schema, consumers, budget — 5 min); (2) Back-of-envelope sizing (GB/day, peak QPS, storage/yr — 5 min); (3) High-level architecture (Ingest → Store → Process → Serve — 15 min); (4) Deep dive on bottlenecks, skew, late data, backfills, observability, and cost (15 min); (5) Trade-offs summary (5 min).',
    '<strong>Data Observability (5 Pillars):</strong> Monitor <em>Freshness</em> (SLA met?), <em>Volume</em> (sudden row drop?), <em>Schema</em> (unexpected column change?), <em>Distribution</em> (null spikes/outliers?), and <em>Lineage</em> (upstream/downstream blast radius).',
    '<strong>Behavioral Interviews (STAR):</strong> Prepare 6 concrete stories (Situation, Task, Action, quantifiable Result): a production outage you fixed, a 10x performance optimization, a stakeholder conflict, a cost reduction win, a messy legacy migration, and a mentoring moment.',
  ],
  diagramSvg: `
          <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="arr12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="#818cf8"/></marker></defs>
            <!-- Sources -->
            <rect x="10" y="20" width="128" height="62" rx="8" fill="#1e293b" stroke="#22d3ee" stroke-width="1.5"/>
            <text x="74" y="45" fill="#22d3ee" font-size="10.5" font-weight="700" text-anchor="middle">Streaming Sources</text>
            <text x="74" y="64" fill="#94a3b8" font-size="9" text-anchor="middle">Kafka + Debezium CDC</text>
            <rect x="10" y="128" width="128" height="62" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="74" y="153" fill="#fbbf24" font-size="10.5" font-weight="700" text-anchor="middle">Batch Sources</text>
            <text x="74" y="172" fill="#94a3b8" font-size="9" text-anchor="middle">REST APIs / S3 Drops</text>
            <!-- Compute -->
            <line x1="138" y1="51" x2="178" y2="51" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr12)"/>
            <line x1="138" y1="159" x2="178" y2="159" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr12)"/>
            <rect x="182" y="20" width="144" height="62" rx="8" fill="#1e293b" stroke="#818cf8" stroke-width="1.5"/>
            <text x="254" y="45" fill="#818cf8" font-size="10.5" font-weight="700" text-anchor="middle">Structured Streaming</text>
            <text x="254" y="64" fill="#94a3b8" font-size="9" text-anchor="middle">Watermark + Dedup</text>
            <rect x="182" y="128" width="144" height="62" rx="8" fill="#1e293b" stroke="#818cf8" stroke-width="1.5"/>
            <text x="254" y="153" fill="#818cf8" font-size="10.5" font-weight="700" text-anchor="middle">Airflow 3 + PySpark</text>
            <text x="254" y="172" fill="#94a3b8" font-size="9" text-anchor="middle">Asset-Driven + Backfill</text>
            <!-- Unified Lakehouse -->
            <line x1="326" y1="51" x2="368" y2="90" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr12)"/>
            <line x1="326" y1="159" x2="368" y2="120" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr12)"/>
            <rect x="372" y="34" width="186" height="142" rx="10" fill="#151b2b" stroke="#34d399" stroke-width="2"/>
            <text x="465" y="58" fill="#34d399" font-size="11.5" font-weight="700" text-anchor="middle">Unified Lakehouse (S3)</text>
            <text x="465" y="80" fill="#fbbf24" font-size="9.5" text-anchor="middle">Bronze: Raw Delta / Iceberg</text>
            <text x="465" y="102" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Silver: Cleaned + SCD2</text>
            <text x="465" y="124" fill="#34d399" font-size="9.5" text-anchor="middle">Gold: dbt Star Schemas</text>
            <text x="465" y="150" fill="#94a3b8" font-size="9" text-anchor="middle">Unity Catalog + Observability</text>
            <!-- Serving -->
            <line x1="558" y1="105" x2="598" y2="105" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr12)"/>
            <rect x="602" y="42" width="146" height="126" rx="8" fill="#1e293b" stroke="#fb7185" stroke-width="1.6"/>
            <text x="675" y="68" fill="#fb7185" font-size="11" font-weight="700" text-anchor="middle">Serving &amp; Ops</text>
            <text x="675" y="90" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Snowflake / Athena BI</text>
            <text x="675" y="110" fill="#94a3b8" font-size="9.5" text-anchor="middle">Feature Store / APIs</text>
            <text x="675" y="132" fill="#34d399" font-size="9" text-anchor="middle">CI/CD: GitHub Actions</text>
            <text x="675" y="150" fill="#94a3b8" font-size="9" text-anchor="middle">Terraform + Alerts</text>
          </svg>`,
  diagramCaption: 'Flagship Hybrid Batch + Streaming Unified Lakehouse Capstone Architecture.',
  codeTitle: 'system-design/sla_and_star_template.md',
  codeLang: 'yaml',
  code: `# System Design Sizing & Trade-Off Checklist
sizing:
  daily_events: 500_000_000          # 500M events/day (~5.8K avg, 30K peak/sec)
  avg_event_bytes: 500               # ~250 GB/day raw JSON -> ~50 GB/day Parquet
  annual_storage: "~18 TB/year -> ~$415/mo on S3 Standard"

architecture_tradeoffs:
  latency_sla: "< 2 min for fraud alerts (Kafka + Structured Streaming); < 1 hr for BI (dbt)"
  replay_strategy: "Immutable Bronze S3 + Kafka 7d retention -> re-run Silver/Gold idempotently"
  governance: "PII tokenized in Silver; column masking & row policies via Unity Catalog"

star_story_example:
  situation: "Nightly Spark ETL took 4.5 hours, missing the 6 AM executive SLA."
  task: "Cut runtime under 60 min without increasing EMR budget."
  action: "Diagnosed 180 GB shuffle spill & key skew in Spark UI; enabled AQE, salted NULL keys, replaced Python UDF with native SQL, compacted 40k small files."
  result: "Reduced runtime from 270 min to 28 min (9.6x faster) and saved $3,800/mo in EMR Spot spend."`,
  pitfalls: [
    {
      tag: 'Jumping to Tools',
      text: 'Never start a system design interview by drawing Kafka + Spark. Ask about data volume, latency SLA, and query patterns first—maybe Postgres + dbt is enough!',
    },
    {
      tag: 'Ignoring Failure Modes',
      text: 'Always proactively address: What happens on duplicate events? Late data? Upstream schema break? Cluster outage during backfill?',
    },
    {
      tag: 'Vague STAR Metrics',
      text: 'Avoid "I improved pipeline performance." Always quantify: latency before/after, cost saved, data volume processed, and SLA achieved.',
    },
    {
      tag: 'Unreproducible Capstone',
      text: 'A great capstone has a 1-command local setup (Docker Compose), architecture diagram, automated CI badge, and a clear README linking to timbal.dev.',
    },
  ],
  qa: [
    {
      q: 'How do you decide between a Lambda Architecture and a Kappa/Unified Lakehouse Architecture?',
      a: '<strong>Lambda</strong> maintains separate batch and streaming codebases, causing metric drift and double maintenance. Modern <strong>Unified Lakehouse (Kappa-style)</strong> uses a single engine (Spark Structured Streaming / Flink) writing to Delta/Iceberg, supporting both real-time processing and historical replays from Bronze with one codebase.',
    },
    {
      q: 'An upstream microservice silently renames a column and breaks your Silver pipeline at 3 AM. How do you design for resilience?',
      a: '(1) Enforce <strong>Data Contracts</strong> via Schema Registry / Protobuf at the producer boundary; (2) Land raw payloads in schema-flexible Bronze with rescued-data columns; (3) Alert on schema drift via observability checks; and (4) Once fixed, replay affected partitions from Bronze idempotently.',
    },
    {
      q: 'How do you handle a 6-month historical backfill without breaking production SLAs or blowing the budget?',
      a: 'Isolate backfill compute (separate Snowflake warehouse or Airflow pool with capped concurrency), process in date-chunked batches (e.g., 7 days at a time), write to isolated staging partitions or Zero-Copy Clone first, validate row counts/checksums, then atomically swap or MERGE.',
    },
    {
      q: 'What are the 5 pillars of Data Observability?',
      a: '<strong>Freshness</strong> (is data on time?), <strong>Volume</strong> (are row counts within expected bounds?), <strong>Schema</strong> (did columns/types change?), <strong>Distribution</strong> (null rates, value ranges), and <strong>Lineage</strong> (what breaks downstream if this table fails?).',
    },
  ],
  exercise:
    'Integrate your batch + streaming modules into one flagship GitHub capstone with Docker setup, CI/CD, and architecture diagrams. Link it from <code>timbal.dev</code>, run 5 timed mock interviews, and publish <strong>End-to-End Data Engineering Capstone</strong>.',
  dod: [
    'Capstone repository is reproducible, tested in CI, and linked from timbal.dev & resume.',
    'Can lead a 45-minute batch + streaming system design interview covering SLAs, replay, and cost.',
    'Completed mock interviews and documented 6 quantified STAR behavioral stories.',
  ],
  refs: [
    { label: 'Designing Data-Intensive Applications (Reference)', url: 'https://dataintensive.net/' },
    {
      label: "Fundamentals of Data Engineering (O'Reilly)",
      url: 'https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/',
    },
  ],
};
