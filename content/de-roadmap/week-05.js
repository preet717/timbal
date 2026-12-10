/**
 * 12-Week Data Engineering Roadmap — Week 5
 * Content only: rendered by assets/js/views/de-week.js
 */
export default {
  id: 'week-5',
  num: 5,
  month: 2,
  shortTitle: 'AWS for Data Engineers',
  title: 'Week 5 — AWS for Data Engineers',
  guideTitle: 'AWS Data Architecture Cheat Sheet',
  tagline:
    'Design secure, cost-controlled, event-driven AWS data pipelines with S3, IAM, Lambda, Glue, EMR, Athena, Redshift, and Step Functions.',
  problem:
    'Moving from local scripts to AWS introduces IAM permission sprawl, surprise NAT Gateway/Athena scan bills, fragile cron jobs, and network security requirements. Senior DEs must pick the right managed service and wire them together reliably.',
  underTheHood: [
    '<strong>IAM Least Privilege:</strong> Never attach <code>AdministratorAccess</code> or embed static access keys. Use IAM Roles assumed by Lambda/Glue/EMR with resource-scoped policies (specific S3 bucket prefixes and KMS keys).',
    '<strong>S3 Storage &amp; Lifecycle:</strong> Partition prefixes in Hive style (<code>year=2026/month=11/day=28/</code>). Use S3 Intelligent-Tiering or Lifecycle rules to transition raw Bronze files to Glacier Instant Retrieval after 90 days.',
    '<strong>Compute Selection Matrix:</strong> Use <strong>Lambda</strong> for lightweight event triggers (&lt;15 min, &lt;10 GB RAM), <strong>AWS Glue</strong> for serverless Spark ETL + central Data Catalog, <strong>EMR</strong> for heavy/custom Spark clusters with Spot instances, <strong>Athena</strong> (Trino) for serverless SQL over S3 ($5/TB scanned), and <strong>Redshift</strong> for low-latency BI warehousing.',
    '<strong>Step Functions &amp; VPC Endpoints:</strong> Orchestrate multi-step retries and Dead-Letter fallback via Step Functions. Always configure an <strong>S3 Gateway VPC Endpoint</strong> (free!) so private-subnet Glue/EMR traffic to S3 bypasses expensive NAT Gateways.',
  ],
  diagramSvg: `
          <svg viewBox="0 0 760 165" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="#fbbf24"/></marker></defs>
            <rect x="10" y="34" width="122" height="72" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="1.6"/>
            <text x="71" y="60" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">S3 Raw (Bronze)</text>
            <text x="71" y="78" fill="#94a3b8" font-size="9.5" text-anchor="middle">EventBridge PutObj</text>
            <text x="71" y="93" fill="#94a3b8" font-size="9" text-anchor="middle">JSON / CSV drop</text>
            <line x1="132" y1="70" x2="162" y2="70" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr5)"/>
            <rect x="166" y="34" width="124" height="72" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.6"/>
            <text x="228" y="60" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="middle">AWS Lambda</text>
            <text x="228" y="78" fill="#94a3b8" font-size="9.5" text-anchor="middle">Validate schema</text>
            <text x="228" y="93" fill="#94a3b8" font-size="9" text-anchor="middle">Trigger StepFn</text>
            <line x1="290" y1="70" x2="320" y2="70" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr5)"/>
            <rect x="324" y="34" width="132" height="72" rx="8" fill="#1e293b" stroke="#818cf8" stroke-width="1.6"/>
            <text x="390" y="60" fill="#818cf8" font-size="11" font-weight="700" text-anchor="middle">AWS Glue ETL</text>
            <text x="390" y="78" fill="#94a3b8" font-size="9.5" text-anchor="middle">PySpark Transform</text>
            <text x="390" y="93" fill="#94a3b8" font-size="9" text-anchor="middle">Update Glue Catalog</text>
            <line x1="456" y1="70" x2="486" y2="70" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr5)"/>
            <rect x="490" y="34" width="120" height="72" rx="8" fill="#1e293b" stroke="#22d3ee" stroke-width="1.6"/>
            <text x="550" y="60" fill="#22d3ee" font-size="11" font-weight="700" text-anchor="middle">S3 Curated</text>
            <text x="550" y="78" fill="#94a3b8" font-size="9.5" text-anchor="middle">Partitioned Parquet</text>
            <text x="550" y="93" fill="#94a3b8" font-size="9" text-anchor="middle">Gateway VPC EP</text>
            <line x1="610" y1="70" x2="640" y2="70" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arr5)"/>
            <rect x="644" y="34" width="106" height="72" rx="8" fill="#1e293b" stroke="#fb7185" stroke-width="1.6"/>
            <text x="697" y="60" fill="#fb7185" font-size="11" font-weight="700" text-anchor="middle">Athena / BI</text>
            <text x="697" y="78" fill="#94a3b8" font-size="9.5" text-anchor="middle">Serverless SQL</text>
            <text x="697" y="93" fill="#94a3b8" font-size="9" text-anchor="middle">CloudWatch Logs</text>
            <text x="380" y="138" fill="#94a3b8" font-size="10.5" text-anchor="middle">Event-Driven Serverless AWS Data Pipeline with CloudWatch Alarms &amp; SNS DLQ Alerts</text>
          </svg>`,
  diagramCaption: 'Event-driven S3 → Lambda → Glue ETL → Curated Parquet → Athena architecture.',
  codeTitle: 'aws/iam_glue_least_privilege.json',
  codeLang: 'json',
  code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadRawBronzeOnly",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::timbal-data-lake",
        "arn:aws:s3:::timbal-data-lake/bronze/*"
      ]
    },
    {
      "Sid": "WriteCuratedSilverOnly",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::timbal-data-lake/silver/*"
    },
    {
      "Sid": "GlueCatalogAndCloudWatch",
      "Effect": "Allow",
      "Action": [
        "glue:GetTable", "glue:UpdateTable", "glue:BatchCreatePartition",
        "logs:CreateLogStream", "logs:PutLogEvents"
      ],
      "Resource": "*"
    }
  ]
}`,
  pitfalls: [
    {
      tag: 'Cost (NAT Gateway)',
      text: 'Forgetting an S3 Gateway VPC Endpoint routes all Glue/EMR S3 reads through a NAT Gateway at $0.045/GB—easily costing thousands per month.',
    },
    {
      tag: 'Athena Scan Bills',
      text: 'Querying raw uncompressed JSON in Athena scans the entire bucket. Convert to Snappy/Zstd Parquet + partition by date to cut scan costs by 90–98%.',
    },
    {
      tag: 'Glue Crawlers',
      text: 'Crawlers are slow and can infer wrong types on schema drift. In production, manage schemas via Iceberg/Delta catalog DDL or explicit Terraform/Glue API updates.',
    },
    {
      tag: 'Observability',
      text: 'Always attach CloudWatch Alarms on Glue job failures, Lambda errors, and Athena workgroup per-query data scan limits.',
    },
  ],
  qa: [
    {
      q: 'When would you choose AWS Glue vs. Amazon EMR?',
      a: 'Choose <strong>AWS Glue</strong> for serverless, short-to-medium Spark ETL jobs where you want zero cluster management and fast startup. Choose <strong>EMR (or EMR Serverless)</strong> for sustained high-throughput workloads, custom Spark/Hadoop libraries, or significant cost savings via EC2 Spot instances.',
    },
    {
      q: 'What is the difference between a Gateway VPC Endpoint and an Interface VPC Endpoint?',
      a: '<strong>Gateway Endpoints</strong> (only for S3 and DynamoDB) add a route-table entry and are <strong>completely free</strong>. <strong>Interface Endpoints</strong> (AWS PrivateLink) create an ENI with a private IP for services like Glue, Secrets Manager, and Redshift, incurring hourly + per-GB charges.',
    },
    {
      q: 'How do you optimize Amazon Athena for both speed and cost?',
      a: 'Store data in columnar <strong>Parquet/ORC</strong> compressed with Snappy/Zstd, target 128–512 MB file sizes, partition on low-cardinality filter columns (<code>dt</code>) with Partition Projection enabled, avoid <code>SELECT *</code>, and enforce per-query scan caps on Athena Workgroups.',
    },
    {
      q: 'How would you handle failures in an event-driven S3 → Lambda → Glue pipeline?',
      a: 'Route S3 events via EventBridge to Step Functions (or SQS + Lambda) with exponential retries, configure an SQS Dead-Letter Queue (DLQ) for poison events, ensure Glue jobs are idempotent (overwrite partition or MERGE), and send CloudWatch Alarms to Slack/SNS.',
    },
  ],
  exercise:
    'Deploy an event-driven S3 → Lambda → Glue → Athena pipeline (using AWS Free Tier / LocalStack), attach CloudWatch logging + least-privilege IAM, and publish your <strong>AWS Data Architecture Cheat Sheet</strong>.',
  dod: [
    'Can select the right AWS service (Glue vs. EMR vs. Athena vs. Redshift vs. Lambda) for any workload.',
    'Can explain IAM least privilege, VPC Gateway Endpoints, and Athena/S3 cost controls.',
    'Deployed and documented an event-driven pipeline with retries and failure alerts.',
  ],
  refs: [
    {
      label: 'AWS Glue Developer Guide',
      url: 'https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html',
    },
    {
      label: 'Amazon Athena Top 10 Performance Tuning Tips',
      url: 'https://aws.amazon.com/blogs/big-data/top-10-performance-tuning-tips-for-amazon-athena/',
    },
  ],
};
