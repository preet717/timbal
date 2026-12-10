/**
 * 12-Week Data Engineering Roadmap — Week 8
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-8',
  num: 8,
  month: 2,
  shortTitle: 'Apache Airflow 3.x',
  title: 'Week 8 — Apache Airflow 3.x Orchestration',
  guideTitle: 'Airflow 3 Architecture & Patterns',
  tagline:
    'Master Airflow 3.x architecture (Task SDK, FastAPI API Server, DAG Bundles, Versioning, Asset-Driven Scheduling, and Scheduler-Managed Backfills).',
  problem:
    'In Airflow 2.x (which reached EOL in April 2026), task workers connected directly to the metadata database—creating security risks, DB connection exhaustion, and tight Python coupling. Teams also struggled with time-only cron schedules, manual CLI backfills, and unversioned DAG mutations.',
  underTheHood: [
    '<strong>Airflow 3 Client-Server Architecture:</strong> Workers no longer touch the metadata database directly! All task execution, XComs, Connections, and Variables flow through the <strong>Task Execution Interface (TEI)</strong> and <strong>Task SDK</strong> talking to a modern <strong>FastAPI-based API Server</strong>—unlocking multi-language workers and stronger isolation.',
    '<strong>Separate DAG Processor &amp; DAG Bundles:</strong> DAG parsing is fully decoupled from the Scheduler via a standalone DAG Processor reading versioned <strong>DAG Bundles</strong> (Git repos, S3, local). <strong>DAG Versioning</strong> preserves historical DAG structure per run in the React UI.',
    '<strong>Asset-Driven &amp; Event-Driven Scheduling:</strong> Datasets are promoted to first-class <strong>Assets</strong> (<code>@asset</code> decorator). Downstream DAGs trigger automatically when upstream data assets update or when external cloud events (e.g., S3/SQS messages) arrive.',
    '<strong>Scheduler-Managed Backfills:</strong> Backfills are now first-class API/UI citizens managed by the Scheduler (no more fragile long-running CLI commands) with configurable concurrency and reprocessing policies.',
  ],
  diagramSvg: `
          <svg viewBox="0 0 760 180" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="arr8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="#818cf8"/></marker></defs>
            <rect x="14" y="18" width="150" height="58" rx="8" fill="#1e293b" stroke="#22d3ee" stroke-width="1.5"/>
            <text x="89" y="42" fill="#22d3ee" font-size="11" font-weight="700" text-anchor="middle">DAG Bundles</text>
            <text x="89" y="60" fill="#94a3b8" font-size="9.5" text-anchor="middle">Git / S3 (Versioned)</text>
            <line x1="164" y1="47" x2="206" y2="47" stroke="#818cf8" stroke-width="1.5" marker-end="url(#arr8)"/>
            <rect x="210" y="18" width="158" height="58" rx="8" fill="#1e293b" stroke="#818cf8" stroke-width="1.5"/>
            <text x="289" y="42" fill="#818cf8" font-size="11" font-weight="700" text-anchor="middle">DAG Processor</text>
            <text x="289" y="60" fill="#94a3b8" font-size="9.5" text-anchor="middle">Standalone Parser</text>
            <rect x="210" y="102" width="158" height="58" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="1.5"/>
            <text x="289" y="126" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">Scheduler</text>
            <text x="289" y="144" fill="#94a3b8" font-size="9.5" text-anchor="middle">Assets + Backfills</text>
            <rect x="414" y="58" width="142" height="64" rx="8" fill="#151b2b" stroke="#fbbf24" stroke-width="1.8"/>
            <text x="485" y="84" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="middle">FastAPI Server</text>
            <text x="485" y="103" fill="#94a3b8" font-size="9.5" text-anchor="middle">React UI + TEI API</text>
            <rect x="596" y="18" width="150" height="58" rx="8" fill="#1e293b" stroke="#fb7185" stroke-width="1.5"/>
            <text x="671" y="42" fill="#fb7185" font-size="11" font-weight="700" text-anchor="middle">Task SDK Workers</text>
            <text x="671" y="60" fill="#94a3b8" font-size="9.5" text-anchor="middle">No direct DB access!</text>
            <rect x="596" y="102" width="150" height="58" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
            <text x="671" y="126" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">Metadata DB</text>
            <text x="671" y="144" fill="#94a3b8" font-size="9.5" text-anchor="middle">PostgreSQL</text>
            <line x1="368" y1="47" x2="412" y2="78" stroke="#818cf8" stroke-width="1.4" marker-end="url(#arr8)"/>
            <line x1="368" y1="131" x2="412" y2="102" stroke="#818cf8" stroke-width="1.4" marker-end="url(#arr8)"/>
            <line x1="596" y1="47" x2="558" y2="78" stroke="#fb7185" stroke-width="1.5" marker-end="url(#arr8)"/>
            <line x1="556" y1="102" x2="594" y2="128" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arr8)"/>
          </svg>`,
  diagramCaption:
    'Apache Airflow 3.x Client-Server Architecture: Task SDK Workers communicate via FastAPI TEI instead of directly hitting Postgres.',
  codeTitle: 'airflow/asset_driven_pipeline.py',
  codeLang: 'python',
  code: `from airflow.sdk import asset, Asset, dag, task
from datetime import datetime, timedelta

# 1. Producer Asset (Airflow 3 Task SDK @asset decorator)
@asset(
    uri="s3://timbal-lake/silver/orders",
    schedule="@hourly",
)
def silver_orders_asset():
    """Runs PySpark job to materialize cleaned Silver orders."""
    # Trigger EMR/Databricks/SparkSubmit via hook
    return {"status": "materialized"}

# 2. Consumer DAG triggered automatically when the Asset updates
@dag(
    dag_id="gold_dbt_marts_on_asset",
    start_date=datetime(2026, 1, 1),
    schedule=[Asset("s3://timbal-lake/silver/orders")],
    catchup=False,
    default_args={
        "retries": 3,
        "retry_delay": timedelta(minutes=5),
        "retry_exponential_backoff": True,
    },
    tags=["dbt", "gold", "airflow3"],
)
def gold_dbt_pipeline():
    @task.bash(pool="snowflake_etl_pool")
    def run_dbt_build():
        return "cd /opt/airflow/dbt && dbt build --select +fct_orders"

    run_dbt_build()

gold_dbt_pipeline()`,
  pitfalls: [
    {
      tag: 'Top-Level DAG Code',
      text: 'Never put DB queries, API calls, or heavy pandas imports at the top level of a DAG file—the DAG Processor parses files every 30s and will hammer your DB.',
    },
    {
      tag: 'Airflow as Compute',
      text: 'Airflow is an orchestrator, NOT a data processing engine. Never pass large DataFrames through XCom—store data in S3/Snowflake and pass only URIs/metadata.',
    },
    {
      tag: 'Idempotency',
      text: 'Tasks must produce identical results on retries and backfills. Use logical_date / data_interval_start instead of datetime.now().',
    },
    {
      tag: 'Concurrency Limits',
      text: 'Use Airflow Pools (e.g., snowflake_etl_pool) and max_active_runs to prevent backfills from overwhelming downstream databases.',
    },
  ],
  qa: [
    {
      q: 'What are the biggest architectural changes in Apache Airflow 3.x compared to 2.x?',
      a: '(1) <strong>Task Execution Interface (TEI) &amp; Task SDK</strong> eliminate direct metadata DB access from workers, routing via a FastAPI API Server; (2) <strong>DAG Versioning</strong> &amp; DAG Bundles track DAG code history; (3) First-class <strong>Asset-driven &amp; event-driven scheduling</strong>; and (4) <strong>Scheduler-managed Backfills</strong> directly from the UI/API.',
    },
    {
      q: 'When should you use Time-Based scheduling vs. Asset-Driven scheduling?',
      a: 'Use <strong>Time-Based</strong> (cron) for external ingestion jobs with no upstream Airflow producer. Use <strong>Asset-Driven</strong> scheduling for downstream transformation/ML DAGs so they run immediately when upstream data lands—eliminating brittle "wait 30 minutes and hope" sensors.',
    },
    {
      q: 'How do you make an Airflow DAG idempotent and safe for backfills?',
      a: 'Partition target outputs by <code>{{ ds }}</code> (logical date), use atomic overwrite-partition or <code>MERGE</code> writes instead of blind <code>INSERT</code>, never rely on <code>CURRENT_TIMESTAMP()</code> for data slicing, and cap concurrency with <code>max_active_runs</code>.',
    },
    {
      q: 'How should you orchestrate dbt with Airflow in production?',
      a: 'Either run <code>dbt build</code> inside a container (KubernetesPodOperator / ECSOperator) for dependency isolation, or use <strong>Astronomer Cosmos</strong> to render each dbt model and test as an individual Airflow task for granular retries and observability.',
    },
  ],
  exercise:
    'Run Airflow 3 locally (<code>airflow standalone</code> or Astro CLI), orchestrate your Week 7 dbt project and a Spark task using Asset-driven scheduling, trigger a Scheduler-managed backfill, and publish <strong>Airflow 3 Architecture &amp; Patterns</strong>.',
  dod: [
    'Can explain Airflow 3.x Task SDK, FastAPI API Server, DAG Bundles, and DAG Versioning.',
    'Built an idempotent, asset-aware DAG orchestrating dbt + Spark with pools and retries.',
    'Demonstrated Scheduler-managed backfills and documented failure recovery.',
  ],
  refs: [
    {
      label: 'Apache Airflow 3 Official Documentation',
      url: 'https://airflow.apache.org/docs/apache-airflow/stable/',
    },
  ],
};
