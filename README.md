# 12-Week Data Engineering Skill Acquisition & Job Roadmap

> **Core strategy:** Treat learning, structured note-taking, and
> publishing as one continuous pipeline:
>
> 1.  Learn a skill and understand its internals.
> 2.  Build something practical and document what you learn in Markdown.
> 3.  Commit the notes and code to Git, then publish the notes through a
>     static documentation site.
>
> This creates interview-ready knowledge, a public engineering
> portfolio, and reusable learning material. The sequence prioritizes
> SQL, Python, data modeling, and PySpark so technical interviews can
> begin by **Week 5**.

## Roadmap at a Glance

  ------------------------------------------------------------------------
  Phase                                        Weeks Primary outcome
  --------------------- ---------------------------- ---------------------
  Interview gatekeepers                         1--4 Strong SQL, Python,
                                                     modeling, and PySpark
                                                     fundamentals; resume
                                                     and portfolio ready

  Cloud and modern data                         5--8 Production-style
  stack                                              cloud, lakehouse,
                                                     warehouse, dbt, and
                                                     orchestration skills

  Streaming and                                9--12 Real-time pipelines,
  delivery                                           CI/CD, capstone,
                                                     published site, and
                                                     interview readiness
  ------------------------------------------------------------------------

------------------------------------------------------------------------

# Month 1 --- Interview Gatekeepers

**Goal:** Pass technical coding, SQL, and data-modeling screens, while
launching the documentation site.

## Week 1 --- SQL and Documentation Site Shell

### Topics to master

-   Window functions: `RANK`, `DENSE_RANK`, `ROW_NUMBER`, `LEAD`, `LAG`,
    and rolling frames.
-   Recursive CTEs.
-   Query execution plans: `EXPLAIN` / `EXPLAIN ANALYZE`.
-   Indexing and partitioning.
-   Anti-joins and semi-joins.
-   Query optimization and common performance bottlenecks.

### Hands-on work

-   Solve **40 medium-to-hard SQL problems**.
-   Create a Git-backed notes repository.
-   Set up the static documentation site shell.
-   Publish a guide: **SQL Interview Patterns**.

### Definition of done

-   Can explain and implement common window-function patterns without
    assistance.
-   Can reason about query plans, joins, indexes, and partition pruning.
-   Notes are committed and visible on the documentation site.

## Week 2 --- Python for Data Engineering

### Topics to master

-   Data-engineering-relevant DSA: arrays, strings, hash maps, two
    pointers, and sorting.
-   Iterators and generators.
-   Object-oriented programming and clean code.
-   REST API ingestion, retries, pagination, and rate limits.
-   Working with JSON, Parquet, and Avro.
-   Unit testing with `pytest`.

### Hands-on work

-   Build an API-to-Parquet ingestion script.
-   Add retries, pagination, logging, and error handling.
-   Write unit tests with `pytest`.
-   Publish **Python for Data Engineers** notes.

### Definition of done

-   Can solve common Python coding questions.
-   Can build a reliable API ingestion utility.
-   Can explain testing, error handling, and file-format trade-offs.

## Week 3 --- Dimensional Data Modeling and Data Warehousing

### Topics to master

-   Star schema versus snowflake schema.
-   Fact-table grain and fact types:
    -   Transaction fact tables.
    -   Periodic snapshot fact tables.
    -   Accumulating snapshot fact tables.
-   Slowly Changing Dimensions (SCD Types 1--6).
-   Conformed dimensions.
-   Late-arriving facts and dimensions.
-   OLTP versus OLAP.
-   Columnar storage and MPP fundamentals.

### Hands-on work

-   Design an end-to-end e-commerce or FinTech dimensional model.
-   Define fact-table grain and dimension relationships.
-   Create ER diagrams using Mermaid or Excalidraw.
-   Publish **Dimensional Modeling Playbook**.

### Definition of done

-   Can choose a fact-table grain and defend the decision.
-   Can implement and explain SCD Type 1 and Type 2.
-   Can discuss warehouse design and analytical query patterns.

## Week 4 --- PySpark and Spark Internals

### Topics to master

-   Spark architecture: Driver, Executors, DAG, Stages, and Tasks.
-   Catalyst Optimizer and Tungsten execution.
-   Narrow versus wide transformations.
-   Broadcast joins.
-   Data skew and salting.
-   Adaptive Query Execution (AQE).
-   Memory tuning, shuffle behavior, spill, and OOM debugging.
-   Small-file problems and partition sizing.

### Hands-on work

-   Refactor a slow PySpark job.
-   Address skew, excessive shuffle/spill, and small-file issues.
-   Benchmark before and after using Spark UI metrics.
-   Publish **PySpark Performance Tuning Guide**.

### Job milestone

-   Finalize the resume and portfolio.
-   Begin applying and taking technical screens.
-   Continue daily SQL and Python practice.

### Definition of done

-   Can explain a Spark job from logical plan through execution.
-   Can diagnose common performance issues using Spark UI.
-   Can justify join strategy and partitioning decisions.

------------------------------------------------------------------------

# Month 2 --- Cloud, Lakehouse, Modern Stack, and Orchestration

**Goal:** Build production-grade cloud pipelines and handle
system-design interviews confidently.

## Week 5 --- AWS for Data Engineers

### Topics to master

-   IAM roles, policies, and least-privilege access.
-   S3 storage classes, partitioning, and lifecycle rules.
-   AWS Glue Data Catalog, Crawlers, and ETL.
-   Amazon EMR.
-   Amazon Athena.
-   Amazon Redshift.
-   AWS Lambda.
-   AWS Step Functions.
-   VPC endpoints and private connectivity.
-   CloudWatch logging, monitoring, and cost control.

### Hands-on work

-   Deploy an event-driven S3 → Lambda → Glue → Athena pipeline.
-   Add logging, retries, and failure handling.
-   Document the architecture and cost considerations.
-   Publish **AWS Data Architecture Cheat Sheet**.

### Definition of done

-   Can select appropriate AWS services for a data workload.
-   Can explain IAM, networking, monitoring, and cost trade-offs.
-   Can design a resilient event-driven ingestion pipeline.

## Week 6 --- Lakehouse Engineering and Databricks

### Topics to master

-   Open table formats: Delta Lake and Apache Iceberg.
-   ACID transactions and transaction metadata/logs.
-   Time travel.
-   Schema evolution and schema enforcement.
-   Compaction and file maintenance: `OPTIMIZE` and `VACUUM` where
    supported.
-   Z-Ordering and Liquid Clustering.
-   Medallion Architecture: Bronze, Silver, and Gold.
-   Databricks Unity Catalog.
-   Photon.
-   Databricks Workflows.

### Hands-on work

-   Build a Bronze → Silver → Gold lakehouse pipeline.
-   Use a Databricks Community/Free offering or trial where available.
-   Demonstrate schema evolution, incremental processing, and
    data-quality checks.
-   Publish **Lakehouse Internals**.

### Definition of done

-   Can compare Delta Lake and Iceberg.
-   Can explain the purpose and trade-offs of each medallion layer.
-   Can describe table maintenance, governance, and performance
    optimization.

## Week 7 --- Snowflake and dbt

### Topics to master

**Snowflake** - Architecture and separation of storage and compute. -
Micro-partitions and pruning. - Clustering keys. - Virtual warehouses
and workload isolation. - Streams and Tasks. - Zero-copy cloning.

**dbt** - dbt Core project structure. - Models and materializations:
view, table, incremental, and merge. - Snapshots for SCD Type 2. - Tests
and data-quality checks. - Macros and Jinja. - Documentation and
lineage.

### Hands-on work

-   Build a dbt project on Snowflake.
-   Implement incremental loads.
-   Implement an SCD Type 2 snapshot.
-   Add automated data-quality tests and model documentation.
-   Publish **Snowflake + dbt Field Guide**.

### Definition of done

-   Can explain Snowflake performance and cost controls.
-   Can choose appropriate dbt materializations.
-   Can implement incremental models, snapshots, tests, and lineage.

## Week 8 --- Apache Airflow 3.x

### Topics to master

-   Airflow 3 architecture and component responsibilities.
-   Task Execution Interface and Task SDK.
-   Separate DAG processor.
-   Asset-driven scheduling and data-aware orchestration.
-   DAG versioning.
-   Scheduler-managed backfills.
-   Retries, pools, concurrency, and task dependencies.
-   Orchestrating dbt and Spark workloads.
-   Operational monitoring and failure recovery.

> **Version note:** Study Airflow 3.x as the target version. Verify
> current lifecycle and migration guidance in the official Apache
> Airflow documentation before relying on version-specific claims or
> deprecated features.

### Hands-on work

-   Run Airflow 3 locally using the supported installation path,
    `airflow standalone`, or Astro CLI.
-   Orchestrate the Week 7 dbt project and a Spark job.
-   Demonstrate asset-aware scheduling and backfills.
-   Publish **Airflow 3 Architecture & Patterns**.

### Definition of done

-   Can explain Airflow's architecture and scheduling model.
-   Can design reliable DAGs with retries, idempotency, and backfills.
-   Can explain when to use time-based versus asset-driven scheduling.

------------------------------------------------------------------------

# Month 3 --- Streaming, CI/CD, Capstone, and Interview Sprint

**Goal:** Master real-time architectures, productionize delivery, and
convert interviews into offers.

## Week 9 --- Apache Kafka

### Topics to master

-   Brokers, topics, partitions, and replication.
-   In-Sync Replicas (ISR).
-   Producer acknowledgements and idempotence.
-   Consumer groups and rebalancing.
-   Offset management and commits.
-   Delivery semantics: at-most-once, at-least-once, and exactly-once.
-   Schema Registry and schema evolution.
-   Debezium and Change Data Capture (CDC).
-   Retry topics and dead-letter queues.

### Hands-on work

-   Run Kafka locally using Docker.
-   Build a Python producer and consumer for transactional events.
-   Add retries, offset handling, and dead-letter queues.
-   Publish **Kafka Internals & Trade-offs**.

### Definition of done

-   Can explain partitioning, replication, and consumer-group behavior.
-   Can reason about delivery guarantees and duplicate processing.
-   Can design failure handling for event-driven systems.

## Week 10 --- Spark Structured Streaming

### Topics to master

-   Micro-batch versus continuous processing.
-   Triggers and processing-time behavior.
-   Event time and processing time.
-   Watermarking.
-   Stateful aggregations.
-   Late-arriving data.
-   Stream-static and stream-stream joins.
-   Checkpointing and fault tolerance.
-   Deduplication and output modes.

### Hands-on work

-   Read Kafka topics using Spark Structured Streaming.
-   Write to a Delta or Iceberg Bronze-to-Silver table.
-   Implement watermarking and deduplication.
-   Demonstrate restart and checkpoint recovery.
-   Publish **Real-Time Lakehouse Guide**.

### Definition of done

-   Can explain event-time processing and watermark behavior.
-   Can design stateful streaming jobs with recovery.
-   Can reason about duplicates, late data, and end-to-end guarantees.

## Week 11 --- CI/CD and DataOps

### Topics to master

-   Git branching and pull-request workflows.
-   Pre-commit hooks.
-   Python linting with `ruff`.
-   SQL linting with `sqlfluff`.
-   Automated PySpark and dbt tests.
-   Dockerizing data jobs.
-   GitHub Actions pipelines.
-   Terraform fundamentals for AWS and Snowflake.
-   Databricks Asset Bundles (DABs).

### Hands-on work

-   Add a GitHub Actions workflow to the capstone repository.
-   Implement a pipeline: lint → unit test → integration test (where
    practical) → deploy.
-   Add environment-specific configuration and secrets handling.
-   Publish **DataOps & CI/CD Blueprint**.

### Definition of done

-   Can explain the CI/CD lifecycle for a data platform.
-   Can test and deploy data workloads safely.
-   Can describe infrastructure-as-code and environment promotion.

## Week 12 --- Capstone, Documentation Site Launch, and Interview Sprint

### Topics to master

-   End-to-end system design for batch and streaming workloads.
-   Hybrid batch + streaming architectures.
-   SLA, latency, throughput, and cost trade-offs.
-   Backfills, replay, and recovery.
-   Data governance, lineage, quality, and observability.
-   Behavioral interviews using the STAR format.
-   Live coding and system-design mock interviews.

### Hands-on work

-   Integrate batch and streaming modules into one flagship GitHub
    capstone.
-   Add architecture diagrams, setup instructions, tests, and
    operational guidance.
-   Link the capstone from the live documentation site.
-   Run daily mock interviews and review weak areas.
-   Publish the final **End-to-End Data Engineering Capstone** guide.

### Definition of done

-   Capstone repository is reproducible and clearly documented.
-   Documentation site is live and linked from the resume and GitHub
    profile.
-   Can explain architecture decisions, failure modes, scaling, and
    cost.
-   Has completed mock interviews and a focused revision plan.

------------------------------------------------------------------------

# Daily and Weekly Study Timetable

The baseline assumes **4.5--5.5 hours per day**. If working full-time,
reduce the blocks proportionally to target approximately 2.5--3 hours
per day. If full-time availability is possible, extend hands-on work and
interview practice.

  ----------------------------------------------------------------------------
  Block                         Duration Activity             Required output
  ---------------- --------------------- -------------------- ----------------
  1\. Concepts and                90 min Study architecture,  Rough notes
  internals                              official             explaining why a
                                         documentation, and   design exists,
                                         underlying           when it is
                                         mechanics.           useful, and
                                                              where it fails.

  2\. Hands-on                   120 min Build the weekly lab Working code
  labs and coding                        and complete daily   committed to
                                         30-minute            GitHub.
                                         SQL/Python/PySpark   
                                         timed drills.        

  3\. Notes to                    60 min Convert rough notes  One teachable
  website                                into polished        sub-page
                                         Markdown using the   published every
                                         standard template.   1--2 days.

  4\. Job hunt and            45--60 min Resume,              Updated
  interview prep                         applications,        application
                                         recruiter outreach,  tracker and
                                         mock interviews, and interview
                                         system design.       feedback.
  ----------------------------------------------------------------------------

## Weekly cadence

  -----------------------------------------------------------------------
  Day                     Focus                   Expected result
  ----------------------- ----------------------- -----------------------
  Monday--Thursday        Follow the four-block   Cover core concepts and
                          daily schedule.         build the weekly lab
                                                  incrementally.

  Friday                  Integration day.        Working integrated
                          Connect the week's lab  mini-pipeline and
                          into a realistic        architecture diagram.
                          mini-pipeline and       
                          document its            
                          architecture using      
                          Mermaid or Excalidraw.  

  Saturday                Publish the completed   Published module,
                          module, share a concise portfolio visibility,
                          LinkedIn breakdown, and and mock-interview
                          take a 60-minute timed  feedback.
                          mock interview.         

  Sunday                  Light spaced-repetition Updated revision list;
                          review of weak topics   avoid burnout.
                          and rest.               
  -----------------------------------------------------------------------

## Non-negotiable daily practice

From Week 1 through Week 12: - 30 minutes of timed SQL/Python/PySpark
practice. - Commit meaningful code or documentation changes to Git. -
Record mistakes and concepts that need revision. - Explain at least one
concept aloud as if answering an interviewer.

------------------------------------------------------------------------

# Notes-to-Website Workflow

## Recommended approach: Docs-as-Code

Avoid building a custom web application during the 12-week
job-preparation period. Use a Markdown-first static documentation
generator and let Git handle publishing.

  -----------------------------------------------------------------------
  Tool                    Best suited for         Key characteristics
  ----------------------- ----------------------- -----------------------
  **Astro Starlight**     Fast, polished          Markdown-first,
                          documentation site      lightweight, built-in
                                                  search, and
                                                  straightforward static
                                                  hosting.

  **Docusaurus**          Documentation needing   React-based, versioning
                          React extensibility     support, and a broad
                                                  plugin ecosystem.

  **MkDocs**              Python-oriented         Simple configuration,
                          workflow                Markdown content, and
                                                  straightforward
                                                  deployment.
  -----------------------------------------------------------------------

Possible free hosting options include Cloudflare Pages, Vercel, and
GitHub Pages, subject to each provider's current plan limits.

## Suggested repository structure

``` text
data-engineering-notes/
├── README.md
├── docs/
│   ├── index.md
│   ├── sql/
│   │   ├── window-functions.md
│   │   ├── joins-and-anti-joins.md
│   │   └── query-optimization.md
│   ├── python/
│   │   ├── dsa-patterns.md
│   │   ├── generators-and-iterators.md
│   │   └── api-ingestion.md
│   ├── data-modeling/
│   ├── pyspark/
│   ├── aws/
│   ├── lakehouse/
│   ├── snowflake-dbt/
│   ├── airflow/
│   ├── kafka/
│   ├── streaming/
│   ├── dataops/
│   └── system-design/
├── diagrams/
└── .github/
    └── workflows/
        └── deploy-docs.yml
```

## Standard note template

Use this structure for every topic.

``` markdown
# Topic Name

## 1. The Problem It Solves
Explain the problem in simple language and give a short intuition.

## 2. Under the Hood
- Architecture and components
- Execution flow
- Important internals
- Mermaid diagram where useful

## 3. Production Code and Patterns
Include tested, reusable SQL/Python/PySpark/YAML examples.
Explain assumptions and configuration.

## 4. Common Pitfalls and Trade-offs
- Performance
- Cost
- Latency
- Scalability
- Reliability
- Security and idempotency

## 5. Interview Corner
Add 5–10 scenario-based questions with concise, technically accurate answers.

## 6. Hands-on Exercise
Describe the exercise, expected output, and validation steps.

## 7. References
Link to official documentation and trustworthy technical references.
```

## Git publishing loop

Repeat this workflow for each study session or completed topic:

``` bash
# 1. Create or switch to a topic branch
git checkout -b docs/sql-window-functions

# 2. Add notes, code, and diagrams
git add .

# 3. Commit a meaningful unit of work
git commit -m "docs: add SQL window function patterns"

# 4. Push the branch
git push -u origin docs/sql-window-functions

# 5. Open a pull request, review, and merge
# 6. Let the documentation deployment workflow publish the site
```

For solo work, direct commits to the main branch are possible, but pull
requests provide useful practice with a professional review workflow.

------------------------------------------------------------------------

# Job Search and Interview Operating System

Start preparing for interviews before the roadmap is complete.

## Weeks 1--3

-   Finalize a role-focused resume.
-   Create or improve GitHub and documentation-site profiles.
-   Build a target-company and role tracker.
-   Begin timed SQL and Python practice.
-   Prepare concise project explanations and impact metrics.

## Weeks 4--12

-   Apply consistently to relevant Data Engineer, Senior Data Engineer,
    and Lead Data Engineer roles.
-   Tailor the resume to each role's core requirements.
-   Practice SQL, Python, and PySpark coding.
-   Practice batch and streaming system design.
-   Conduct mock interviews and record feedback.
-   Revisit weak areas based on actual interview outcomes.

## Application tracker fields

  -----------------------------------------------------------------------
  Field                               What to record
  ----------------------------------- -----------------------------------
  Company and role                    Employer and exact job title

  Job link                            Original job description

  Date applied                        Submission date

  Referral/recruiter                  Contact and source

  Core skills                         Skills emphasized in the job
                                      description

  Interview stage                     Applied, screening, technical,
                                      managerial, offer, or rejected

  Feedback                            Questions asked and areas to
                                      improve

  Next action                         Follow-up or preparation task
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# Success Metrics

Track outcomes weekly rather than relying only on hours studied.

  -----------------------------------------------------------------------
  Area                                12-week target
  ----------------------------------- -----------------------------------
  SQL                                 40+ focused problems in Week 1,
                                      followed by regular timed revision

  Python                              Working API-to-Parquet project with
                                      tests

  Data modeling                       One documented dimensional model
                                      with clear grain and SCD strategy

  PySpark                             Before/after performance
                                      investigation with Spark UI
                                      evidence

  Cloud                               Event-driven AWS pipeline

  Lakehouse                           Bronze/Silver/Gold pipeline using
                                      an open table format

  Snowflake + dbt                     Incremental models, SCD2 snapshot,
                                      tests, and lineage

  Airflow                             Orchestrated pipeline with retries,
                                      backfills, and asset-aware
                                      scheduling

  Kafka                               Producer/consumer application with
                                      failure handling

  Structured Streaming                Checkpointed streaming pipeline
                                      with watermarking and deduplication

  CI/CD                               Automated lint, test, and
                                      deployment workflow

  Portfolio                           Live documentation site and one
                                      flagship capstone

  Interview readiness                 Regular mocks, reviewed feedback,
                                      and active applications
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# After Week 12 --- Extend the Portfolio

Once the job search is on track and the core guides are published,
extend the site without rebuilding it: - Structured learning roadmaps. -
Capstone walkthrough videos. - Downloadable cheat sheets. - Advanced
system-design case studies. - Mentorship or coaching information, if
desired.

The first priority remains securing the next role. Treat monetization as
a later extension, not a competing project during the 12-week sprint.

------------------------------------------------------------------------

# Personalization Checkpoint

Before starting, set realistic constraints so the plan can be adjusted
rather than followed mechanically:

1.  **Daily study time:** How many hours can you consistently dedicate?
2.  **Weakest areas:** Which topics need the most time?
3.  **Interview urgency:** Are you already interviewing, or are you
    preparing to start?
4.  **Publishing preference:** Which documentation stack will you
    use---Astro Starlight, Docusaurus, or MkDocs?

Review these answers every Sunday and rebalance the next week's effort
based on interview feedback and actual progress.
