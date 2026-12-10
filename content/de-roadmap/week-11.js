/**
 * 12-Week Data Engineering Roadmap — Week 11
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-11',
  num: 11,
  month: 3,
  shortTitle: 'CI/CD & DataOps',
  title: 'Week 11 — CI/CD, IaC & DataOps',
  guideTitle: 'DataOps & CI/CD Blueprint',
  tagline:
    'Automate data quality and deployment with GitHub Actions, ruff, sqlfluff, pytest, Docker, Terraform, and Databricks Asset Bundles.',
  problem:
    'Manual console clicks ("ClickOps"), untested SQL changes pushed directly to production, and hardcoded credentials cause broken dashboards at 2 AM and make disaster recovery impossible.',
  underTheHood: [
    '<strong>PR-First DataOps Workflow:</strong> Feature branch → local <code>pre-commit</code> hooks (<code>ruff</code> for Python, <code>sqlfluff</code> for SQL) → Pull Request triggers GitHub Actions CI (lint → unit tests → dbt slim CI on dev clone) → Merge to <code>main</code> triggers CD deployment to Staging/Prod.',
    '<strong>Containerization (Docker):</strong> Package Python/Spark/dbt jobs with pinned dependencies so "works on my laptop" equals "works in Airflow/ECS/K8s."',
    '<strong>Infrastructure as Code (Terraform):</strong> Declaratively provision S3 buckets, IAM roles, Glue catalogs, and Snowflake warehouses with remote state (S3 + DynamoDB lock) and separate <code>dev</code> / <code>prod</code> workspaces.',
    '<strong>Databricks Asset Bundles (DABs):</strong> Define Databricks Jobs, Delta Live Tables, and permissions in YAML (<code>databricks.yml</code>) and deploy across environments via <code>databricks bundle deploy -t prod</code>.',
  ],
  codeTitle: '.github/workflows/dataops-ci.yml',
  codeLang: 'yaml',
  code: `name: DataOps CI/CD Pipeline

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.11" }

      - name: Install dev dependencies
        run: pip install ruff sqlfluff pytest pyspark

      - name: Lint Python (ruff) & SQL (sqlfluff)
        run: |
          ruff check src/ tests/
          sqlfluff lint dbt/models/ --dialect snowflake

      - name: Run PySpark & Utility Unit Tests
        run: pytest tests/ -v --tb=short

  terraform-plan:
    runs-on: ubuntu-latest
    needs: lint-and-test
    steps:
      - uses: actions/checkout@v4
      - uses: hashicorp/setup-terraform@v3
      - name: Terraform Validate & Plan
        working-directory: infra/
        run: |
          terraform init -backend=false
          terraform validate`,
  pitfalls: [
    {
      tag: 'Secrets Leakage',
      text: 'Never commit AWS keys or Snowflake passwords to Git. Use GitHub OIDC federation (aws-actions/configure-aws-credentials) to assume short-lived IAM roles.',
    },
    {
      tag: 'State File Conflicts',
      text: 'Running Terraform locally without remote state locking corrupts infrastructure state. Always store tfstate in S3 with locking enabled.',
    },
    {
      tag: 'Slow CI Runs',
      text: 'Running full dbt builds on every PR wastes credits. Use dbt Slim CI (dbt build --select state:modified+ --defer) to test only changed models and their downstream dependents.',
    },
    {
      tag: 'Missing Rollbacks',
      text: 'Tag Docker images with immutable Git SHAs (not :latest) so bad deployments can be rolled back instantaneously.',
    },
  ],
  qa: [
    {
      q: 'How does dbt Slim CI work in a Pull Request pipeline?',
      a: 'You persist the production <code>manifest.json</code> artifact, then in CI run <code>dbt build --select state:modified+ --defer --state prod_artifacts/</code>. dbt builds and tests <em>only</em> models modified in the PR (and their children), referencing untouched upstream tables directly from production.',
    },
    {
      q: 'Why should you use OIDC instead of static AWS access keys in GitHub Actions?',
      a: 'Static IAM access keys stored as secrets never expire and are a major breach vector. GitHub OIDC exchanges a short-lived signed JWT directly with AWS STS to assume a scoped IAM role for the duration of that single workflow run.',
    },
    {
      q: 'What problem do Databricks Asset Bundles (DABs) solve?',
      a: 'DABs bring software engineering CI/CD to Databricks—letting you version notebooks, Python wheels, Workflows, and target environments (dev/staging/prod) in Git YAML and deploy atomically via CLI/GitHub Actions.',
    },
    {
      q: 'How do you unit test PySpark transformations in CI without a cloud cluster?',
      a: 'Create a session-scoped local <code>SparkSession</code> fixture in <code>pytest</code> (<code>local[2]</code>, shuffle partitions = 2), construct small in-memory DataFrames, run your pure transformation functions, and assert output schema and rows using <code>chispa</code> or <code>assertDataFrameEqual</code>.',
    },
  ],
  exercise:
    'Add <code>pre-commit</code> (ruff + sqlfluff), a GitHub Actions CI workflow (lint → pytest → Terraform validate), and a Dockerfile to your repository. Publish <strong>DataOps &amp; CI/CD Blueprint</strong>.',
  dod: [
    'CI pipeline runs ruff, sqlfluff, and pytest automatically on every Pull Request.',
    'Infrastructure is defined declaratively (Terraform / DABs) with zero hardcoded secrets.',
    'Published DataOps & CI/CD Blueprint on timbal.dev.',
  ],
  refs: [
    { label: 'Astral Ruff Documentation', url: 'https://docs.astral.sh/ruff/' },
    {
      label: 'Databricks Asset Bundles Docs',
      url: 'https://docs.databricks.com/en/dev-tools/bundles/index.html',
    },
  ],
};
