/**
 * Sidebar structure that is not derived from lesson files.
 * Lesson groups (SQL weeks, Python parts, DE weeks) are generated from /content automatically.
 */

export const overviewItems = [{ id: 'home', label: 'Home & Master Dashboard', badge: 'HUB' }];

/** `{count}` is replaced with the live number of interview questions. */
export const careerItems = [
  { id: 'timetable', label: 'Study Timetable & Cadence', badge: 'PLAN' },
  { id: 'job-os', label: 'Job Search OS & Tracker', badge: 'JOBS' },
  { id: 'interview-hub', label: 'All Interview Q&As ({count})', badge: 'PREP' },
];

export const monthGroupTitles = {
  1: '12-Week DE: Month 1 (Gatekeepers)',
  2: '12-Week DE: Month 2 (Cloud & Stack)',
  3: '12-Week DE: Month 3 (Streaming & Ops)',
};

export const groupTitles = {
  overview: 'Overview',
  sql: '30-Day SQL Mastery (PostgreSQL 14+)',
  python: '30-Day Python Mastery (Python 3)',
  career: 'Career & Tools',
};

/** Phases shown on the home page. */
export const roadmapPhases = [
  {
    phase: 'Interview Gatekeepers',
    weeks: 'Weeks 1–4',
    badge: 'indigo',
    outcome:
      'Strong SQL, Python, dimensional modeling, and PySpark internals; resume & portfolio ready for Week 5 screens.',
  },
  {
    phase: 'Cloud & Modern Data Stack',
    weeks: 'Weeks 5–8',
    badge: 'cyan',
    outcome:
      'Production AWS pipelines, Delta/Iceberg Lakehouse, Snowflake + dbt, and Apache Airflow 3.x orchestration.',
  },
  {
    phase: 'Streaming, DataOps & Delivery',
    weeks: 'Weeks 9–12',
    badge: 'green',
    outcome:
      'Kafka + Structured Streaming, CI/CD with Terraform & GitHub Actions, flagship capstone, and interview sprint.',
  },
];
