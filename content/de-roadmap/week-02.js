/**
 * 12-Week Data Engineering Roadmap — Week 2
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-2',
  num: 2,
  month: 1,
  shortTitle: 'Python for Data Engineering',
  title: 'Week 2 — Python for Data Engineering',
  guideTitle: 'Python for Data Engineers',
  tagline:
    'Write memory-safe streaming ingestion utilities with generators, resilient retries, Parquet/Avro serialization, and pytest suites.',
  problem:
    'Production data ingestion scripts regularly pull millions of records from flaky third-party REST APIs with rate limits, pagination tokens, and schema drift. Loading entire payloads into RAM causes OOM crashes, while missing retries or unit tests lead to silent data loss.',
  underTheHood: [
    '<strong>Iterators &amp; Generators (<code>yield</code>):</strong> Unlike lists that materialize all items in memory, generators maintain a single stack frame and yield one record (or batch) at a time—enabling O(1) memory ingestion of multi-GB JSONL files or paginated APIs.',
    '<strong>DE-Relevant DSA:</strong> Focus on hash maps (O(1) deduplication and lookup joins), two pointers / sliding windows (log parsing, interval merging), and heaps (<code>heapq</code> for top-K streaming elements).',
    '<strong>Resilient HTTP Ingestion:</strong> Combine connection pooling (<code>requests.Session</code> or <code>httpx.Client</code>), explicit timeouts, exponential backoff with jitter on <code>429</code> / <code>5xx</code>, and cursor-based pagination (avoid offset pagination on mutating datasets).',
    '<strong>File Formats — JSON vs. Parquet vs. Avro:</strong> JSON is human-readable but verbose and untyped. <strong>Avro</strong> is row-oriented with a compact binary schema—ideal for Kafka streaming and write-heavy ingestion. <strong>Parquet</strong> is columnar with dictionary/RLE compression and min/max row-group statistics—ideal for analytical reads.',
  ],
  extraTable: {
    headers: ['Format', 'Orientation', 'Compression', 'Schema Evolution', 'Best Use Case'],
    rows: [
      [
        'JSON / JSONL',
        'Row (Text)',
        'Poor (needs gzip)',
        'Implicit / Fragile',
        'APIs, webhooks, raw landing logs',
      ],
      [
        'Apache Avro',
        'Row (Binary)',
        'Good',
        'Excellent (Schema Registry)',
        'Kafka topics, CDC streams, write-heavy',
      ],
      [
        'Apache Parquet',
        'Columnar (Binary)',
        'Excellent (Snappy/Zstd)',
        'Good (append columns)',
        'Data lakes, Spark, Athena, Snowflake',
      ],
    ],
  },
  codeTitle: 'python/api_to_parquet.py',
  codeLang: 'python',
  code: `import time, random, logging
from typing import Iterator, Dict, Any, List
import requests
import pyarrow as pa
import pyarrow.parquet as pq

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")

class ResilientAPIClient:
    """Cursor-paginated REST client with exponential backoff + jitter."""
    def __init__(self, base_url: str, token: str, timeout: int = 10):
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self.session = requests.Session()
        self.session.headers.update({"Authorization": f"Bearer {token}"})

    def _get_with_retry(self, url: str, params: Dict[str, Any], max_retries: int = 5) -> Dict[str, Any]:
        for attempt in range(max_retries):
            resp = self.session.get(url, params=params, timeout=self.timeout)
            if resp.status_code == 200:
                return resp.json()
            if resp.status_code in (429, 500, 502, 503, 504):
                retry_after = float(resp.headers.get("Retry-After", 0))
                sleep_s = max(retry_after, (2 ** attempt) + random.uniform(0, 0.5))
                logging.warning("HTTP %s; retrying in %.2fs", resp.status_code, sleep_s)
                time.sleep(sleep_s)
                continue
            resp.raise_for_status()
        raise RuntimeError(f"Exhausted {max_retries} retries for {url}")

    def stream_pages(self, endpoint: str) -> Iterator[List[Dict[str, Any]]]:
        cursor = None
        while True:
            payload = self._get_with_retry(f"{self.base_url}/{endpoint}", {"cursor": cursor, "limit": 500})
            records = payload.get("data", [])
            if records:
                yield records
            cursor = payload.get("next_cursor")
            if not cursor:
                break

def write_stream_to_parquet(pages: Iterator[List[Dict[str, Any]]], out_path: str) -> int:
    writer, total = None, 0
    try:
        for batch in pages:
            table = pa.Table.from_pylist(batch)
            if writer is None:
                writer = pq.ParquetWriter(out_path, table.schema, compression="zstd")
            writer.write_table(table)
            total += len(batch)
    finally:
        if writer:
            writer.close()
    return total`,
  pitfalls: [
    {
      tag: 'Memory (OOM)',
      text: 'Calling list(generator) defeats streaming. Always write in bounded row-group chunks (e.g., 50k–100k rows) directly to ParquetWriter.',
    },
    {
      tag: 'Thundering Herd',
      text: 'Fixed-delay retries hammer recovering APIs simultaneously. Always add random jitter to exponential backoff.',
    },
    {
      tag: 'Idempotency',
      text: 'Write to a temporary file (part.parquet.tmp) and atomically rename on completion so failed runs never leave corrupt half-written Parquet files.',
    },
    {
      tag: 'Testing',
      text: 'Never hit live APIs in unit tests. Use pytest fixtures with responses or unittest.mock to test 429 rate limits, empty pages, and malformed JSON.',
    },
  ],
  qa: [
    {
      q: 'Why are generators critical in Python data pipelines?',
      a: 'Generators evaluate lazily via <code>yield</code>, keeping memory usage constant O(1) regardless of dataset size. You can stream a 50 GB file line-by-line, transform records, and flush micro-batches to Parquet or S3 without ever exhausting container RAM.',
    },
    {
      q: 'Why is cursor-based pagination preferred over offset-based pagination for ingestion?',
      a: 'If new rows are inserted while you paginate with <code>OFFSET/LIMIT</code>, records shift and you either duplicate or skip rows. Cursor pagination (using a monotonic ID or timestamp token) guarantees stable, O(1) indexed reads even under concurrent writes.',
    },
    {
      q: 'When should you choose Parquet vs. Avro in a data platform?',
      a: 'Use <strong>Avro</strong> for row-oriented streaming (Kafka + Schema Registry) and fast append-only serialization with strong schema evolution. Use <strong>Parquet</strong> for analytical storage in S3/ADLS because columnar encoding, column pruning, and row-group min/max stats make OLAP scans 10–100x faster.',
    },
    {
      q: 'How do you structure pytest tests for an API ingestion script?',
      a: 'Separate HTTP transport from transformation logic. Use <code>pytest</code> fixtures for sample payloads, mock HTTP responses (testing 200 multi-page, 429 retry-after, 500 failure, and timeout), and use <code>tmp_path</code> to validate the generated Parquet schema and row count.',
    },
  ],
  exercise:
    'Build a CLI API-to-Parquet ingestion script with cursor pagination, exponential backoff retries, structured logging, atomic file output, and a <code>pytest</code> suite achieving >85% coverage.',
  dod: [
    'Can solve DE-focused Python DSA problems (hash maps, two pointers, sorting, generators).',
    'Built a tested API-to-Parquet utility with retries, pagination, logging, and pytest mocks.',
    'Can clearly explain JSON vs. Avro vs. Parquet trade-offs.',
  ],
  refs: [
    { label: 'PyArrow Parquet Documentation', url: 'https://arrow.apache.org/docs/python/parquet.html' },
    { label: 'pytest Official Documentation', url: 'https://docs.pytest.org/' },
  ],
};
