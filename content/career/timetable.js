/** Content for the Study Timetable page. */

export const dailyBlocks = {
  fulltime: [
    {
      block: '1. Concepts & Internals',
      duration: '90 min',
      activity: 'Study architecture, official docs, and underlying mechanics.',
      output: 'Rough notes on why a design exists, when it shines, and where it fails.',
    },
    {
      block: '2. Hands-on Labs & Coding',
      duration: '120 min',
      activity: 'Build the weekly lab + 30-minute timed SQL/Python/PySpark drills.',
      output: 'Working code and unit tests committed to GitHub.',
    },
    {
      block: '3. Notes to Website',
      duration: '60 min',
      activity: 'Convert rough notes into polished Markdown using the 7-part template.',
      output: 'One teachable sub-page published on timbal.dev every 1–2 days.',
    },
    {
      block: '4. Job Hunt & Interview Prep',
      duration: '45–60 min',
      activity: 'Resume tailoring, applications, outreach, and mock system design.',
      output: 'Updated application tracker and documented interview feedback.',
    },
  ],
  working: [
    {
      block: '1. Concepts & Internals',
      duration: '45 min',
      activity: 'Focused deep dive into one core internal mechanic or doc page.',
      output: 'Structured bullet notes with key trade-offs.',
    },
    {
      block: '2. Hands-on Labs & Coding',
      duration: '60 min',
      activity: 'Incremental lab build + 20-minute timed SQL/Python drill.',
      output: 'Daily meaningful Git commit.',
    },
    {
      block: '3. Notes to Website',
      duration: '30 min',
      activity: 'Polish 1 section of the weekly guide and push to GitHub Pages.',
      output: 'Weekly guide shipped by Saturday.',
    },
    {
      block: '4. Job Hunt & Interview Prep',
      duration: '25–30 min',
      activity: '2–3 targeted applications + explain 1 concept aloud.',
      output: 'Consistent weekly pipeline momentum.',
    },
  ],
};

/** [day, focus, expected result] — HTML allowed. */
export const weeklyCadence = [
  [
    'Mon – Thu',
    'Follow the four-block daily schedule',
    'Cover core concepts and build the weekly lab incrementally.',
  ],
  [
    'Friday',
    'Integration Day',
    "Connect the week's lab into a realistic mini-pipeline + architecture diagram.",
  ],
  [
    'Saturday',
    'Publish &amp; Mock Interview',
    'Ship completed module to timbal.dev, share LinkedIn breakdown, take 60-min mock.',
  ],
  [
    'Sunday',
    'Spaced Repetition &amp; Rest',
    'Light review of weak topics, update revision list, prevent burnout.',
  ],
];

/** [area, 12-week outcome target] — HTML allowed. */
export const successMetrics = [
  ['SQL &amp; Python', '40+ medium/hard SQL patterns + tested API-to-Parquet utility with pytest.'],
  [
    'Modeling &amp; PySpark',
    'Documented Star Schema with SCD2 + Before/After Spark UI performance case study.',
  ],
  [
    'Cloud, Lakehouse &amp; dbt',
    'Event-driven AWS pipeline, Bronze/Silver/Gold lakehouse, Snowflake + dbt incremental &amp; SCD2.',
  ],
  [
    'Airflow, Kafka &amp; Streaming',
    'Airflow 3 asset-driven DAGs, Kafka producer/consumer + DLQ, checkpointed Structured Streaming.',
  ],
  [
    'DataOps &amp; Portfolio',
    'Automated CI/CD (ruff, sqlfluff, pytest, Terraform), live timbal.dev site, and flagship capstone.',
  ],
];
