/**
 * 30-Day Python Mastery — Part 1
 * Content only: rendered by assets/js/views/python-part.js
 * Block types: p (k = tip|warn|clar|note), ul, ol, check, table, code, h4, note.
 */
export default {
  id: 'py-part-1',
  partNum: 1,
  shortTitle: 'Python Part 1: Foundations',
  rangeLabel: 'Days 1–7',
  title: 'Python Part 1 — Foundations (Days 1–7)',
  subtitle:
    'From “Hello, Data Engineering!” to reusable functions: variables and types, operators, if/elif/else, loops, and <code>*args</code> / <code>**kwargs</code>, with Data Engineering examples throughout.',
  overview: {
    t: 'table',
    head: ['Day', 'Topic', 'Core question it answers'],
    rows: [
      ['1', 'What is Python, <code>print()</code>', 'What is Python and why do Data Engineers use it?'],
      ['2', 'Variables, data types, mutability', 'How does Python store and organise data?'],
      ['3', 'Operators &amp; comparisons', 'How do I calculate, compare and validate?'],
      [
        '4',
        '<code>if</code> / <code>elif</code> / <code>else</code> / <code>pass</code>',
        'How does a program make decisions?',
      ],
      [
        '5',
        'Loops: <code>for</code>, <code>while</code>, <code>break</code>, <code>continue</code>, <code>pass</code>',
        'How do I repeat work (files, tables, retries, polling)?',
      ],
      [
        '6',
        'Functions, <code>*args</code>, <code>**kwargs</code>',
        'How do I write reusable, flexible code?',
      ],
      ['7', 'Review &amp; consolidation', 'Can I combine everything from memory?'],
    ],
  },
  notes: [
    '<strong>Legend used in these notes</strong> 💡 = tip · ⚠️ = common pitfall · ✅ <strong>Clarification</strong> = a point where the original lesson was simplified or slightly inaccurate and has been corrected/refined · ➕ = extra enrichment beyond the lesson',
  ],
  introExtra: [],
  days: [
    {
      day: 1,
      title: 'Day 1 — Introduction to Python',
      question: 'What is Python and why do Data Engineers use it?',
      sections: [
        {
          title: 'What is Python?',
          blocks: [
            {
              t: 'p',
              h: 'Python is a <strong>high-level, general-purpose, interpreted programming language</strong> known for readable, concise syntax. It was created by <strong>Guido van Rossum</strong> and first released in <strong>1991</strong>.',
            },
            {
              t: 'ul',
              items: [
                "➕ The name comes from the British comedy group <em>Monty Python's Flying Circus</em>, <strong>not</strong> the snake (the snake logo came later).",
                "➕ Today's Python is <strong>Python 3</strong>. Python 2 reached end-of-life on <strong>1 January 2020</strong> and should not be used.",
                '➕ Python is <strong>dynamically typed</strong> (you don\'t declare types) but also <strong>strongly typed</strong> (it won\'t silently mix incompatible types, e.g. <code>"5" + 5</code> raises a <code>TypeError</code>).',
                '➕ "Interpreted" in practice means your source is compiled to bytecode and run by the Python virtual machine — you simply don\'t have a separate compile step to run manually.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Areas where Python is used</strong>',
            },
            {
              t: 'table',
              head: ['Area', 'How Python is used'],
              rows: [
                [
                  'Data Engineering',
                  'Build ETL/ELT pipelines, orchestrate workflows (Airflow), run Spark jobs (PySpark), call cloud APIs (boto3)',
                ],
                ['Data Science / Analytics', 'Analyse and visualise data with pandas, NumPy, Matplotlib'],
                ['Machine Learning / AI', 'Train and serve models with scikit-learn, TensorFlow, PyTorch'],
                ['Automation / Scripting', 'Automate file handling, reports, server and cloud tasks'],
                ['Web Development', 'Backend services and APIs with Django, Flask, FastAPI'],
                ['Testing', 'Automated tests with pytest, unittest'],
                ['Cloud Computing', 'AWS Lambda functions, infrastructure automation, SDK scripts'],
              ],
            },
          ],
          num: '1.1',
        },
        {
          title: 'Why Python is popular',
          blocks: [
            {
              t: 'ul',
              items: [
                '<strong>Readable syntax</strong> — close to plain English, so it is easier to learn than Java or C++.',
                '<strong>Huge ecosystem</strong> — hundreds of thousands of third-party packages (on PyPI).',
                '<strong>Very large community</strong> and abundant documentation.',
                '<strong>Versatile</strong> — one language for scripting, data, web, ML and cloud.',
                '<strong>Free and open source</strong>, runs on Windows, macOS and Linux.',
              ],
            },
          ],
          num: '1.2',
        },
        {
          title: 'Why Data Engineers learn Python',
          blocks: [
            {
              t: 'table',
              head: ['Tool / Service', 'Python connection'],
              rows: [
                [
                  '<strong>AWS Glue</strong>',
                  'Spark jobs are most commonly written in <strong>PySpark</strong> (Python + Spark). ✅ <strong>Clarification:</strong> Glue also supports other job types (e.g. <strong>Python shell</strong> jobs for lighter tasks, and Scala for Spark), so "Glue = PySpark only" is too narrow.',
                ],
                [
                  '<strong>Apache Airflow</strong> (and Amazon MWAA, its managed AWS service)',
                  'DAGs (workflow definitions) are written in Python.',
                ],
                [
                  '<strong>boto3</strong>',
                  'The official <strong>AWS SDK for Python</strong> — lets code create, read and manage AWS resources (S3, Glue, Lambda, etc.).',
                ],
                ['<strong>AWS Lambda</strong>', 'Python is a supported runtime for serverless functions.'],
                [
                  '<strong>Automation</strong>',
                  'Scripts for file movement, validation, alerting, API calls.',
                ],
                [
                  '<strong>ETL frameworks</strong>',
                  'Many (pandas, PySpark, dbt-related tooling, etc.) are Python-based or Python-friendly.',
                ],
              ],
            },
            {
              t: 'p',
              h: '💡 Most Data Engineers use only a <strong>small subset</strong> of Python daily — that subset is what this course builds.',
              k: 'tip',
            },
          ],
          num: '1.3',
        },
        {
          title: 'Your first program and <code>print()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: '# This is a comment\nprint("Hello, Data Engineering!")\nprint("I am learning Python for AWS")\nprint("My current tool: Informatica")',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Hello, Data Engineering!\nI am learning Python for AWS\nMy current tool: Informatica',
            },
            {
              t: 'ul',
              items: [
                '<code>#</code> starts a <strong>comment</strong> — Python ignores everything after it on that line.',
                '<code>print()</code> displays values on screen. Each <code>print()</code> writes its output on a <strong>new line</strong>.',
                'You can print text (in quotes), numbers, and several values at once (separated by commas — Python puts a <strong>space</strong> between them):',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'print("Welcome")\nprint(100)\nprint("Rows Processed:", 5000)',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Welcome\n100\nRows Processed: 5000',
            },
            {
              t: 'p',
              h: '➕ <strong>Useful <code>print()</code> options</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'print("a", "b", sep="-")      # a-b        (separator between values)\nprint("Loading", end="...")   # no newline at end\nprint("done")                 # Loading...done',
            },
            {
              t: 'p',
              h: '➕ <strong>Strings</strong> can use single <code>\'...\'</code> or double <code>"..."</code> quotes — both are equivalent. <strong>f-strings</strong> (used heavily later) embed variables in text: <code>print(f"Rows: {row_count}")</code>.',
            },
          ],
          num: '1.4',
        },
        {
          title: 'The indentation rule (preview)',
          blocks: [
            {
              t: 'p',
              h: 'Python uses <strong>indentation</strong> (spaces at the start of a line) to define code blocks. Unlike many languages, it is part of the syntax, not just style. The standard (PEP 8) is <strong>4 spaces per level</strong>. Wrong indentation raises an <code>IndentationError</code>.',
            },
          ],
          num: '1.5',
        },
        {
          title: 'Where to practise',
          blocks: [
            {
              t: 'p',
              h: 'Free online editors (e.g. PyRun, Online Python) — no installation needed. Later you can install Python locally (from python.org) and use VS Code, PyCharm or Jupyter.',
            },
          ],
          num: '1.6',
        },
        {
          title: 'Assignment recap — what to practise',
          blocks: [
            {
              t: 'ul',
              items: [
                'Q1/Q2/Q6: concept and reflection answers (what Python is, 5 areas of use, code vs visual ETL).',
                'Q3–Q5: several <code>print()</code> statements, <strong>one per line</strong> (e.g. Q5 needs three separate <code>print()</code> calls):',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'print("Learning Python")\nprint("One Day At A Time")\nprint("Future AWS Data Engineer")',
            },
            {
              t: 'p',
              h: '<strong>Code vs visual ETL tools (for reflection)</strong> — code gives flexibility (loops, conditions, reusable functions, dynamic parameters), works naturally with <strong>Git version control</strong> (readable diffs, branches, code review, rollback), is easier to <strong>test and automate</strong> (CI/CD), and avoids vendor lock-in. Trade-off: you take on more responsibility for structure, testing and standards.',
            },
          ],
          num: '1.7',
          sol: true,
        },
      ],
      takeaways: [
        'Python is readable, versatile and central to cloud data engineering.',
        '<code>print()</code> shows output; <code>#</code> writes comments; indentation matters.',
        'You can write and run Python in an online editor.',
      ],
    },
    {
      day: 2,
      title: 'Day 2 — Variables, Data Types and Mutability',
      question: 'How does Python store and organise data?',
      sections: [
        {
          title: 'What is a variable?',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>variable</strong> is a <strong>name that refers to a value</strong> (think: a label on a container). You create one with <code>=</code> (assignment).',
            },
            {
              t: 'code',
              lang: 'python',
              code: "job_name = 'daily_customer_load'\nrow_count = 500000\nerror_rate = 0.002\nis_active = True\n\nprint(job_name)\nprint(row_count)\nprint(error_rate)\nprint(is_active)",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'daily_customer_load\n500000\n0.002\nTrue',
            },
            {
              t: 'p',
              h: '➕ <strong>Precisely:</strong> in Python a variable is a <em>name bound to an object</em>; the type belongs to the <strong>object</strong>, not the name. The same name can later be re-assigned to a value of a different type.',
            },
            {
              t: 'p',
              h: '➕ <strong>Naming rules:</strong> letters, digits and underscores only; cannot start with a digit; case-sensitive (<code>Row</code> ≠ <code>row</code>); cannot be a keyword (<code>for</code>, <code>if</code>, <code>class</code>, …). <strong>Convention (PEP 8):</strong> <code>snake_case</code>, e.g. <code>source_table</code>.',
            },
          ],
          num: '2.1',
        },
        {
          title: 'Python detects types automatically',
          blocks: [
            {
              t: 'p',
              h: 'No type declaration is needed. Use <code>type()</code> to inspect:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "job_name = 'daily_customer_load'\nrow_count = 500000\n\nprint(type(job_name))\nprint(type(row_count))",
            },
            {
              t: 'code',
              lang: 'text',
              code: "<class 'str'>\n<class 'int'>",
            },
            {
              t: 'p',
              h: '➕ <code>isinstance(x, int)</code> is the preferred way to <em>check</em> a type inside code; <code>type()</code> is ideal for quick inspection.',
            },
          ],
          num: '2.2',
        },
        {
          title: 'The 8 core data types for beginners',
          blocks: [
            {
              t: 'table',
              head: ['Type', 'Example', 'Meaning', 'Mutable?', 'Data Engineering use'],
              rows: [
                [
                  '<code>str</code>',
                  "<code>'customers'</code>",
                  'Text',
                  '❌ Immutable',
                  'Table names, file names, DB names',
                ],
                [
                  '<code>int</code>',
                  '<code>500000</code>',
                  'Whole number',
                  '❌ Immutable',
                  'Row counts, batch numbers, retry counts',
                ],
                [
                  '<code>float</code>',
                  '<code>0.002</code>',
                  'Decimal number',
                  '❌ Immutable',
                  'Error rates, percentages, metrics',
                ],
                [
                  '<code>bool</code>',
                  '<code>True</code>',
                  '<code>True</code>/<code>False</code>',
                  '❌ Immutable',
                  'Flags: job success/failure',
                ],
                [
                  '<code>list</code>',
                  "<code>['customers','orders']</code>",
                  'Ordered, changeable collection',
                  '✅ Mutable',
                  'Files, tables, records, pipeline steps',
                ],
                [
                  '<code>tuple</code>',
                  "<code>('prod', 5439)</code>",
                  'Ordered, fixed collection',
                  '❌ Immutable',
                  'Fixed config values, DB connection settings',
                ],
                [
                  '<code>dict</code>',
                  "<code>{'env': 'prod'}</code>",
                  'Key → value pairs',
                  '✅ Mutable',
                  'Job config, parameters, metadata',
                ],
                [
                  '<code>set</code>',
                  "<code>{'s3', 'rds'}</code>",
                  'Unique, unordered items',
                  '✅ Mutable',
                  'Removing duplicates, unique source systems',
                ],
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "name = 'Alice'\nage = 30\nsalary = 95000.50\nactive = True\n\nskills = ['Python', 'SQL']\ncoords = (40.7, -74.0)\nconfig = {'env': 'prod'}\ntags = {'DE', 'Python'}\n\nprint(type(name))    # <class 'str'>\nprint(type(age))     # <class 'int'>\nprint(type(salary))  # <class 'float'>\nprint(type(active))  # <class 'bool'>\nprint(type(skills))  # <class 'list'>\nprint(type(coords))  # <class 'tuple'>\nprint(type(config))  # <class 'dict'>\nprint(type(tags))    # <class 'set'>",
            },
            {
              t: 'h4',
              h: '➕ Extra facts about types',
            },
            {
              t: 'ul',
              items: [
                '<code>bool</code> is actually a <strong>subclass of <code>int</code></strong>: <code>True == 1</code> and <code>False == 0</code> are both <code>True</code>.',
                '<code>int</code> has <strong>unlimited precision</strong> (no overflow); <code>float</code> follows IEEE-754, so <code>0.1 + 0.2</code> gives <code>0.30000000000000004</code>, not exactly <code>0.3</code>. For exact money-like values use <code>decimal.Decimal</code>.',
                '<code>None</code> (type <code>NoneType</code>) represents "no value" — common for missing data.',
                '<strong>Lists</strong> keep insertion order and allow duplicates. <strong>Dicts</strong> keep insertion order (guaranteed since Python 3.7); keys must be unique and <strong>hashable</strong> (e.g. str, int, tuple of immutables). <strong>Sets</strong> are unordered, unique, and their elements must be hashable.',
                'Creating empty collections: <code>[]</code> list, <code>()</code> tuple, <code>{}</code> <strong>empty dict</strong> (not a set!), <code>set()</code> empty set.',
                'A <strong>one-element tuple</strong> needs a trailing comma: <code>(1,)</code>. <code>(1)</code> is just the integer <code>1</code>.',
                '➕ <code>frozenset</code> is the immutable version of <code>set</code>.',
              ],
            },
          ],
          num: '2.3',
        },
        {
          title: 'Mutable vs Immutable',
          blocks: [
            {
              t: 'ul',
              items: [
                '<strong>Mutable</strong> — can be changed <em>in place</em> after creation: <code>list</code>, <code>dict</code>, <code>set</code>.',
                '<strong>Immutable</strong> — cannot be changed after creation: <code>str</code>, <code>int</code>, <code>float</code>, <code>bool</code>, <code>tuple</code>.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Mutable example — list</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "pipeline_steps = ['extract', 'transform', 'load']\nprint(pipeline_steps)             # before\npipeline_steps[1] = 'clean_transform'\nprint(pipeline_steps)             # after",
            },
            {
              t: 'code',
              lang: 'text',
              code: "['extract', 'transform', 'load']\n['extract', 'clean_transform', 'load']",
            },
            {
              t: 'p',
              h: '<strong>Immutable example — tuple</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "db_config = ('prod-db.us-east.rds', 5432, 'mydb')\ndb_config[0] = 'dev-db'",
            },
            {
              t: 'code',
              lang: 'text',
              code: "TypeError: 'tuple' object does not support item assignment",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification — tuple immutability is "shallow".</strong> A tuple\'s <em>references</em> can\'t be changed, but if it <strong>contains a mutable object</strong>, that inner object can still change:',
              k: 'clar',
            },
            {
              t: 'code',
              lang: 'python',
              code: 't = (1, [2, 3])\nt[1].append(4)\nprint(t)        # (1, [2, 3, 4])\nt[0] = 5        # TypeError',
            },
            {
              t: 'p',
              h: "➕ <strong>Immutable doesn't mean \"can't reassign the variable.\"</strong> <code>x = 5; x = 6</code> works — the name is simply re-pointed to a new object. What you can't do is modify the integer/string/tuple <em>object</em> itself.",
            },
            {
              t: 'p',
              h: '<strong>Beginner rule:</strong> list → data that may grow/change · tuple → data that should stay fixed · dict → key-value configuration · set → unique values.',
            },
          ],
          num: '2.4',
        },
        {
          title: 'Data Engineering example',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "job_name = 'daily_orders_pipeline'\nsource_table = 'orders'\ntarget_table = 'orders_cleaned'\nrow_count = 250000\nis_successful = True\n\npipeline_steps = ['extract', 'validate', 'transform', 'load']\n\njob_config = {\n    'env': 'prod',\n    'region': 'us-east-1',\n    'database': 'sales_dw'\n}\n\nprint(job_name)\nprint(source_table)\nprint(target_table)\nprint(row_count)\nprint(is_successful)\nprint(pipeline_steps)\nprint(job_config)",
            },
            {
              t: 'code',
              lang: 'text',
              code: "daily_orders_pipeline\norders\norders_cleaned\n250000\nTrue\n['extract', 'validate', 'transform', 'load']\n{'env': 'prod', 'region': 'us-east-1', 'database': 'sales_dw'}",
            },
          ],
          num: '2.5',
        },
        {
          title: 'Assignment recap — key points',
          blocks: [
            {
              t: 'p',
              h: "<strong>Dictionary access</strong> — <code>job_config['region']</code> returns the value of key <code>region</code>. (<code>job_config.get('region')</code> returns <code>None</code> instead of an error if the key is missing.)",
            },
            {
              t: 'p',
              h: '<strong>Set removes duplicates</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "unique_sources = {'s3', 'rds', 's3', 'redshift', 'rds'}\nprint(unique_sources)",
            },
            {
              t: 'p',
              h: "The result contains only three values: <code>s3</code>, <code>rds</code>, <code>redshift</code>. ✅ <strong>Clarification:</strong> the <strong>order of a set's output is not guaranteed</strong> and can differ between runs (for strings), so don't rely on it. Use <code>sorted(unique_sources)</code> for a stable order.",
            },
            {
              t: 'p',
              h: '<strong>Choosing the right type (Q7 model answer)</strong>',
            },
            {
              t: 'table',
              head: ['Need', 'Type', 'Why'],
              rows: [
                [
                  'Source table names that grow as tables are onboarded',
                  '<code>list</code>',
                  'Ordered and mutable — easy to <code>append()</code>',
                ],
                [
                  'Connection parameters that must not change at runtime',
                  '<code>tuple</code>',
                  'Immutable — protects against accidental change',
                ],
                [
                  'Job config (env, region, database, batch size)',
                  '<code>dict</code>',
                  'Key-value pairs with named lookup',
                ],
                ['Unique source systems', '<code>set</code>', 'Automatically removes duplicates'],
              ],
            },
            {
              t: 'p',
              h: '➕ In real projects, secrets such as passwords should <strong>not</strong> live in code at all — use a service like <strong>AWS Secrets Manager</strong>.',
            },
          ],
          num: '2.6',
          sol: true,
        },
      ],
      takeaways: [
        'A variable is a name for an object; <code>type()</code> shows its type.',
        'Know the 8 core types and which are mutable.',
        'Lists/dicts/sets mutable; str/int/float/bool/tuple immutable.',
        'Choose the type by whether data should change, stay fixed, have keys, or stay unique.',
      ],
    },
    {
      day: 3,
      title: 'Day 3 — Operators and Comparisons',
      question: 'How do I calculate, compare and validate?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'An <strong>operator</strong> is a symbol or keyword that performs an operation on values (<strong>operands</strong>). Operators let programs calculate, compare and decide. In <code>total = 10 + 5</code>, <code>+</code> is the operator.',
            },
          ],
        },
        {
          title: 'Arithmetic operators',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'a = 17\nb = 5\n\nprint(a + b)    # 22\nprint(a - b)    # 12\nprint(a * b)    # 85\nprint(a / b)    # 3.4\nprint(a // b)   # 3\nprint(a % b)    # 2\nprint(a ** b)   # 1419857',
            },
            {
              t: 'table',
              head: ['Operator', 'Name', 'Meaning'],
              rows: [
                ['<code>+</code>', 'Addition', 'Adds'],
                ['<code>-</code>', 'Subtraction', 'Subtracts'],
                ['<code>*</code>', 'Multiplication', 'Multiplies'],
                ['<code>/</code>', 'Division', 'Always returns a <strong>float</strong>'],
                [
                  '<code>//</code>',
                  'Floor division',
                  'Divides and rounds <strong>down</strong> to the nearest whole number',
                ],
                ['<code>%</code>', 'Modulo', 'Remainder after division'],
                ['<code>**</code>', 'Power', 'Raises to a power'],
              ],
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                '<code>/</code> <strong>always</strong> returns a float, even when the result is whole: <code>10 / 5</code> → <code>2.0</code>.',
                '<code>//</code> is <strong>floor</strong> division — it rounds toward <em>negative infinity</em>. "Removing the decimal part" is only accurate for positive numbers: <code>7 // 2 = 3</code> but <code>-7 // 2 = -4</code>. Likewise <code>-7 % 2 = 1</code> (the result of <code>%</code> takes the sign of the right operand).',
                '<code>//</code> and <code>%</code> are linked: <code>a == (a // b) * b + (a % b)</code>.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Data Engineering example — pagination</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'total_rows = 1500\npage_size = 100\n\ntotal_pages = total_rows // page_size\nleftover_rows = total_rows % page_size\n\nprint(total_pages)     # 15\nprint(leftover_rows)   # 0',
            },
            {
              t: 'p',
              h: '➕ If <code>leftover_rows</code> is not 0 you need one extra page. A common idiom for "number of pages" is <code>-(-total_rows // page_size)</code> or <code>math.ceil(total_rows / page_size)</code>.',
            },
            {
              t: 'p',
              h: '<strong>Assignment Q2 — throughput (2,750,000 rows in 110 seconds)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'rows = 2750000\nseconds = 110\n\nrows_per_second = rows / seconds      # 25000.0\nminutes = seconds // 60               # 1\nremaining_seconds = seconds % 60      # 50\n\nprint(rows_per_second, minutes, remaining_seconds)',
            },
            {
              t: 'code',
              lang: 'text',
              code: '25000.0 1 50',
            },
            {
              t: 'p',
              h: '(110 seconds = 1 minute 50 seconds.)',
            },
            {
              t: 'p',
              h: '➕ <strong>Shorthand assignment operators:</strong> <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, <code>**=</code> (e.g. <code>count += 1</code>).',
            },
          ],
          num: '3.1',
        },
        {
          title: 'Comparison operators',
          blocks: [
            {
              t: 'p',
              h: 'They compare values and always return <code>True</code> or <code>False</code>.',
            },
            {
              t: 'table',
              head: ['Operator', 'Meaning'],
              rows: [
                ['<code>==</code>', 'Equal to'],
                ['<code>!=</code>', 'Not equal to'],
                ['<code>&gt;</code>', 'Greater than'],
                ['<code>&lt;</code>', 'Less than'],
                ['<code>&gt;=</code>', 'Greater than or equal to'],
                ['<code>&lt;=</code>', 'Less than or equal to'],
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'rows_read = 1000\nrows_written = 980\n\nprint(rows_read == rows_written)   # False\nprint(rows_read != rows_written)   # True\nprint(rows_read > rows_written)    # True\nprint(rows_written < rows_read)    # True\nprint(rows_read >= 1000)           # True\nprint(rows_written <= 1000)        # True',
            },
            {
              t: 'p',
              h: '⚠️ <code>=</code> assigns, <code>==</code> compares. Mixing them up (<code>if x = 5:</code>) is a <code>SyntaxError</code>.',
              k: 'warn',
            },
            {
              t: 'p',
              h: '➕ <strong>Chained comparisons</strong> are allowed: <code>15 &lt;= temperature &lt;= 30</code> means <code>15 &lt;= temperature and temperature &lt;= 30</code>.',
            },
          ],
          num: '3.2',
        },
        {
          title: '<code>==</code> vs <code>is</code>',
          blocks: [
            {
              t: 'ul',
              items: [
                '<code>==</code> checks whether two objects have <strong>equal values</strong>.',
                '<code>is</code> checks whether two names refer to the <strong>exact same object in memory</strong> (identity).',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'a = [1, 2, 3]\nb = [1, 2, 3]\n\nprint(a == b)   # True   (same contents)\nprint(a is b)   # False  (two separate list objects)\n\nc = a\nprint(a is c)   # True   (c is just another name for the same object)',
            },
            {
              t: 'ul',
              items: [
                'Why equal but not identical? Python created <strong>two different list objects</strong> that happen to contain the same values.',
                '<strong>Both True:</strong> <code>c = a</code> (same object), or <code>x = None; x is None</code>.',
                "<strong>Simple rule:</strong> use <code>==</code> to compare values; use <code>is</code> mainly for <code>None</code> checks (<code>if x is None:</code>), and in rare cases to test object identity. <code>id(obj)</code> shows an object's identity.",
              ],
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification — don't use <code>is</code> with numbers or strings.</strong> Whether two equal ints/strings happen to be the <em>same object</em> depends on CPython internals (small-integer caching, string interning). Code that depends on it is unreliable:",
              k: 'clar',
            },
            {
              t: 'code',
              lang: 'python',
              code: "s = ''.join(['SUCC', 'EEDED'])   # string built at runtime (like data from a file or API)\nprint(s == 'SUCCEEDED')          # True\nprint(s is 'SUCCEEDED')          # False  (and Python warns)",
            },
            {
              t: 'p',
              h: 'Since Python 3.8, <code>is</code> with a literal produces a <strong><code>SyntaxWarning</code></strong> ("is" with a literal. Did you mean "=="?).',
            },
            {
              t: 'p',
              h: "<strong>Assignment Q7:</strong> <code>if job_status is 'SUCCEEDED':</code> is <strong>not correct</strong>. It may appear to work for hard-coded strings but fails when the value comes from a file, API or computation, producing wrong \"not successful\" results. Use <code>if job_status == 'SUCCEEDED':</code> because we want to compare <strong>values</strong>, not object identity.",
            },
          ],
          num: '3.3',
        },
        {
          title: 'Logical operators',
          blocks: [
            {
              t: 'table',
              head: ['Operator', 'Meaning'],
              rows: [
                ['<code>and</code>', 'True only if <strong>both</strong> conditions are True'],
                ['<code>or</code>', 'True if <strong>at least one</strong> is True'],
                ['<code>not</code>', 'Reverses True/False'],
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "age = 25\nregion = 'IN'\nstatus = 'ACTIVE'\n\nprint(age >= 18 and region == 'IN')        # True\nprint(status == 'ACTIVE' or age > 30)      # True\nprint(not status == 'INACTIVE')            # True",
            },
            {
              t: 'p',
              h: "Assignment Q5 (<code>job_status = 'ACTIVE'</code>, <code>error_count = 10</code>) — all three expressions print <code>True</code>.",
            },
            {
              t: 'p',
              h: "➕ <strong>Precedence (high → low):</strong> <code>**</code> → <code>* / // %</code> → <code>+ -</code> → comparisons (<code>== != &gt; &lt; &gt;= &lt;= is in</code>) → <code>not</code> → <code>and</code> → <code>or</code>. That's why <code>not status == 'INACTIVE'</code> works as <code>not (status == 'INACTIVE')</code>. When unsure, use parentheses.",
            },
            {
              t: 'p',
              h: "➕ <strong>Short-circuiting:</strong> <code>and</code>/<code>or</code> stop evaluating as soon as the result is known, and they return one of their operands (not always a pure <code>True</code>/<code>False</code>): <code>0 or 'default'</code> → <code>'default'</code>.",
            },
          ],
          num: '3.4',
        },
        {
          title: 'Data Engineering example — validation',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "rows_read = 1000\nrows_written = 980\nerror_count = 20\njob_status = 'ACTIVE'\n\nprint(rows_written <= rows_read)                          # True\nprint(error_count == rows_read - rows_written)            # True\nprint(job_status == 'ACTIVE' and error_count < 50)        # True",
            },
            {
              t: 'p',
              h: '<strong>Assignment Q6</strong> (<code>100000</code> read, <code>99950</code> written, <code>50</code> errors): <code>99950 &lt;= 100000</code> → <code>True</code>; <code>50 == 100000 - 99950</code> → <code>True</code>; <code>50 &lt; 100</code> → <code>True</code>.',
            },
            {
              t: 'p',
              h: '<strong>Bonus health check</strong> (500000 read, 499800 written, 200 errors, status <code>ACTIVE</code>):',
            },
            {
              t: 'code',
              lang: 'python',
              code: "is_active = job_status == 'ACTIVE'\ncounts_valid = rows_written <= rows_read and error_count == rows_read - rows_written\nerrors_ok = error_count < 500\npipeline_healthy = is_active and counts_valid and errors_ok\nprint(is_active, counts_valid, errors_ok, pipeline_healthy)   # True True True True",
            },
          ],
          num: '3.5',
        },
      ],
      takeaways: [
        'Arithmetic: <code>+ - * / // % **</code>; <code>//</code> = floor division, <code>%</code> = remainder.',
        'Comparison operators return booleans; <code>==</code> compares values, <code>is</code> compares identity.',
        'Combine conditions with <code>and</code>, <code>or</code>, <code>not</code>.',
        'These operators power row-count checks, data-quality validation and pipeline conditions.',
      ],
    },
    {
      day: 4,
      title: 'Day 4 — Conditional Logic',
      question: 'How does a program make decisions?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'Pipelines constantly decide: <em>Should this file be processed? Should we retry? Should we alert?</em> Python decides using <code>if</code>, <code>elif</code> and <code>else</code>.',
            },
          ],
        },
        {
          title: '<code>if</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "row_count = 1000\n\nif row_count > 500:\n    print('Large dataset')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Large dataset',
            },
            {
              t: 'p',
              h: 'The indented block runs only when the condition is <code>True</code>.',
            },
          ],
          num: '4.1',
        },
        {
          title: '<code>if / else</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "job_status = 'FAILED'\n\nif job_status == 'SUCCEEDED':\n    print('Pipeline completed successfully')\nelse:\n    print('Pipeline failed')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Pipeline failed',
            },
          ],
          num: '4.2',
        },
        {
          title: '<code>if / elif / else</code>',
          blocks: [
            {
              t: 'p',
              h: 'Conditions are checked <strong>top to bottom</strong>; Python runs the <strong>first</strong> matching block and skips the rest.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "file_size_mb = 750\n\nif file_size_mb < 100:\n    print('Small — process directly in Python')\nelif file_size_mb < 500:\n    print('Medium — use pandas with chunking')\nelif file_size_mb < 2000:\n    print('Large — use PySpark on EMR')\nelse:\n    print('Very large — distribute across Spark cluster')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Large — use PySpark on EMR',
            },
            {
              t: 'p',
              h: '💡 Order matters: put the most specific/narrow conditions in a sensible sequence. You can have many <code>elif</code> blocks, but only <strong>one</strong> <code>if</code> and <strong>at most one</strong> <code>else</code>, and <code>else</code> has no condition.',
              k: 'tip',
            },
          ],
          num: '4.3',
        },
        {
          title: 'Indentation and syntax rules',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "if rows_read > 0:\n    print('Valid')        # correct: indented block",
            },
            {
              t: 'code',
              lang: 'python',
              code: "if rows_read > 0:\nprint('Valid')            # IndentationError: expected an indented block",
            },
            {
              t: 'table',
              head: ['Mistake', 'Result'],
              rows: [
                ['Missing indentation', '<code>IndentationError</code> (a kind of <code>SyntaxError</code>)'],
                [
                  'Using <code>=</code> instead of <code>==</code>',
                  '<code>SyntaxError</code> in an <code>if</code> condition (assignment ≠ comparison)',
                ],
                ['Forgetting the colon <code>:</code>', '<code>SyntaxError</code>'],
                ['Inconsistent indentation level', 'Error, or code runs differently than intended'],
              ],
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> the lesson says "most languages use <code>{ }</code>" — true of C, Java, JavaScript etc.; Python uses indentation (4 spaces is the convention; never mix tabs and spaces).',
              k: 'clar',
            },
          ],
          num: '4.4',
        },
        {
          title: '<code>pass</code> — a placeholder',
          blocks: [
            {
              t: 'p',
              h: 'Python requires every block to contain <strong>at least one statement</strong>. <code>pass</code> is a statement that does <strong>nothing</strong>, letting you create the structure now and fill in logic later.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "file_type = 'xml'\n\nif file_type == 'csv':\n    print('Processing CSV')\nelif file_type == 'parquet':\n    print('Processing Parquet')\nelif file_type == 'xml':\n    pass            # XML support will be added later\nelse:\n    print('Unsupported file type')",
            },
            {
              t: 'p',
              h: 'Output: <em>(none)</em> — the XML branch runs but does nothing.',
            },
            {
              t: 'p',
              h: '<strong>Assignment Q1 summary</strong>',
            },
            {
              t: 'ul',
              items: [
                '<em>What it does:</em> nothing; it is a no-op statement.',
                '<em>Why needed:</em> an empty block is a syntax error, so Python needs something to fill it.',
                '<em>When used:</em> stubbing functions/branches/classes while designing, intentionally ignoring a case.',
                '<em>DE example:</em> a pipeline that supports CSV and Parquet now, with the XML branch left as <code>pass</code> until an XML parser is built.',
              ],
            },
            {
              t: 'p',
              h: '➕ <code>pass</code> is also used in empty functions (<code>def todo(): pass</code>), empty classes, and <code>try/except</code> blocks (use with caution — silently ignoring errors hides bugs). <code>...</code> (Ellipsis) is sometimes used as a stylistic alternative.',
            },
          ],
          num: '4.5',
        },
        {
          title: 'Nested <code>if</code>',
          blocks: [
            {
              t: 'p',
              h: 'An <code>if</code> inside another <code>if</code> — used when one decision depends on another.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'age = 65\n\nif age >= 18:\n    if age >= 60:\n        print("Senior Citizen")\n    else:\n        print("Adult")\nelse:\n    print("Minor")',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Senior Citizen',
            },
            {
              t: 'p',
              h: '<strong>Practice answers (expected outputs)</strong>',
            },
            {
              t: 'table',
              head: ['Question', 'Result'],
              rows: [
                ['Age classification (<code>age = 65</code>)', 'Senior Citizen'],
                ['Login validation (<code>admin</code> / <code>python123</code>)', 'Login Successful'],
                ['Exam result (<code>score = 92</code>)', 'Excellent'],
                ['Weather (<code>temperature = 30</code>, <code>raining = True</code>)', 'Carry Umbrella'],
                ['Pipeline monitoring (5000 records, <code>SUCCESS</code>)', 'Pipeline Completed'],
                ['Data quality (100000 read, 99950 written)', 'Validation Passed'],
                ['Glue job check (<code>SUCCEEDED</code>, 0 errors)', 'Job Healthy'],
              ],
            },
            {
              t: 'p',
              h: '➕ Nested conditions can often be flattened with <code>and</code>: <code>if age &gt;= 18 and age &gt;= 60:</code> — but nesting is clearer when each level has its own <code>else</code> outcome.',
            },
          ],
          num: '4.6',
        },
        {
          title: 'Worked solutions to the main assignment',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: '# Q3 — AWS Bill Alert\nmonthly_bill = 350\nif monthly_bill < 100:\n    print("Low")\nelif monthly_bill <= 500:\n    print("Moderate")\nelse:\n    print("High")                      # → Moderate\n\n# Q4 — Experience level\nyears_experience = 6\nif years_experience < 2:\n    print("Junior")\nelif years_experience <= 5:\n    print("Mid-Level")\nelse:\n    print("Senior")                    # → Senior\n\n# Q6 — Pipeline size\nrecords_processed = 1200000\nif records_processed < 100000:\n    print("Small Pipeline")\nelif records_processed <= 1000000:\n    print("Medium Pipeline")\nelse:\n    print("Large Pipeline")            # → Large Pipeline\n\n# Q7 — Glue job status\nglue_job_status = "FAILED"\nif glue_job_status == "SUCCEEDED":\n    print("Send Success Message")\nelif glue_job_status == "FAILED":\n    print("Investigate Error")         # → Investigate Error\nelif glue_job_status == "RUNNING":\n    print("Wait for Completion")\nelse:\n    print("Unknown Status")\n\n# Q8 — File processing logic\nfile_type = "xml"\nif file_type == "csv":\n    print("Processing CSV")\nelif file_type == "parquet":\n    print("Processing Parquet")\nelif file_type == "xml":\n    pass  # XML support coming later\nelse:\n    print("Unsupported Format")        # (no output for xml)\n\n# Bonus — error classification (thresholds are your choice)\nerror_count = 125\nif error_count == 0:\n    print("No Errors")\nelif error_count <= 50:\n    print("Low Errors")\nelif error_count <= 100:\n    print("Medium Errors")\nelse:\n    print("Critical Errors")           # → Critical Errors',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification (Glue statuses):</strong> the lesson uses <code>SUCCEEDED</code>, <code>FAILED</code>, <code>RUNNING</code>. Real AWS Glue job run states include more: <code>STARTING</code>, <code>RUNNING</code>, <code>STOPPING</code>, <code>STOPPED</code>, <code>SUCCEEDED</code>, <code>FAILED</code>, <code>TIMEOUT</code>, <code>ERROR</code>, <code>WAITING</code>, <code>EXPIRED</code>. That is why the final <code>else</code> (unknown status) branch matters.',
              k: 'clar',
            },
          ],
          num: '4.7',
          sol: true,
        },
        {
          title: 'Extras',
          blocks: [
            {
              t: 'ul',
              items: [
                "➕ <strong>Truthiness:</strong> <code>if my_list:</code> is <code>True</code> when the list is non-empty. Falsy values: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, <code>''</code>, <code>[]</code>, <code>()</code>, <code>{}</code>, <code>set()</code>.",
                '➕ <strong>One-line conditional (ternary):</strong> <code>label = "Pass" if score &gt;= 60 else "Fail"</code>.',
                '➕ <strong><code>match</code>/<code>case</code></strong> (Python 3.10+) is an alternative for many-way branching, but <code>if/elif/else</code> covers nearly everything at this stage.',
                '➕ <strong>Why conditional logic matters (Q9):</strong> it lets pipelines choose processing engines by data size, route by file type, decide retry vs fail from job status, skip or quarantine bad data, and raise alerts by error severity — automating decisions humans would otherwise make.',
              ],
            },
          ],
          num: '4.8',
        },
      ],
      takeaways: [
        '<code>if</code> → run when True; <code>elif</code> → more checks; <code>else</code> → fallback; first match wins.',
        'Indentation defines blocks (4 spaces); colons are required.',
        '<code>pass</code> is a do-nothing placeholder.',
        'Nested <code>if</code> handles dependent decisions.',
      ],
    },
    {
      day: 5,
      title: 'Day 5 — Loops',
      question: 'How do I repeat work (files, tables, retries, polling)?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'Loops repeat actions automatically — the foundation of automation: processing files, tables, records, API pages, retries, job polling and partition paths.',
            },
          ],
        },
        {
          title: '<code>for</code> loop — iterate over a known sequence',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "tables = ['customers', 'orders', 'products', 'returns']\n\nfor table in tables:\n    print(f'Processing: {table}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Processing: customers\nProcessing: orders\nProcessing: products\nProcessing: returns',
            },
            {
              t: 'p',
              h: 'A <code>for</code> loop works on any <strong>iterable</strong>: list, tuple, string, dict, set, <code>range</code>, file objects.',
            },
          ],
          num: '5.1',
        },
        {
          title: '<code>range()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "for batch_num in range(1, 6):\n    print(f'Running batch {batch_num}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Running batch 1\nRunning batch 2\nRunning batch 3\nRunning batch 4\nRunning batch 5',
            },
            {
              t: 'p',
              h: '<code>range(start, stop)</code> includes <code>start</code> and <strong>excludes</strong> <code>stop</code>.',
            },
            {
              t: 'table',
              head: ['Call', 'Produces'],
              rows: [
                ['<code>range(5)</code>', '0, 1, 2, 3, 4'],
                ['<code>range(1, 6)</code>', '1, 2, 3, 4, 5'],
                ['<code>range(1, 10, 3)</code>', '1, 4, 7 (step = 3)'],
                ['<code>range(10, 0, -3)</code>', '10, 7, 4, 1 (counting down)'],
              ],
            },
            {
              t: 'p',
              h: "➕ <code>range</code> is lazy (doesn't build the whole list in memory). Handy companions: <code>enumerate(items)</code> (index + value), <code>zip(a, b)</code> (loop over two lists together).",
            },
          ],
          num: '5.2',
        },
        {
          title: '<code>while</code> loop — repeat while a condition is True',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "attempt = 0\nmax_attempts = 3\nsuccess = False\n\nwhile attempt < max_attempts and not success:\n    attempt += 1\n    print(f'Attempt {attempt}: connecting...')\n\n    if attempt == 2:\n        success = True\n        print('Connection successful!')\n\nif not success:\n    print('All retries failed — raising alert')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Attempt 1: connecting...\nAttempt 2: connecting...\nConnection successful!',
            },
            {
              t: 'p',
              h: '⚠️ <strong>Infinite loop risk:</strong> something inside a <code>while</code> must eventually make the condition <code>False</code> (or call <code>break</code>). Always update the counter/state.',
              k: 'warn',
            },
            {
              t: 'h4',
              h: '<code>for</code> vs <code>while</code>',
            },
            {
              t: 'table',
              head: ['Loop', 'Use when', 'DE example'],
              rows: [
                [
                  '<code>for</code>',
                  'You have a known collection or number of repetitions',
                  'Process a list of files, tables, batches',
                ],
                [
                  '<code>while</code>',
                  "You repeat <em>until a condition changes</em> and don't know how many times",
                  'Retry connections, poll job status, wait for a file',
                ],
              ],
            },
            {
              t: 'p',
              h: '➕ Real polling loops should also <strong>wait between checks</strong> (<code>time.sleep(seconds)</code>) and enforce a <strong>maximum attempts/timeout</strong> so they never run forever.',
            },
          ],
          num: '5.3',
        },
        {
          title: 'Loop control: <code>break</code>, <code>continue</code>, <code>pass</code>',
          blocks: [
            {
              t: 'table',
              head: ['Statement', 'Effect'],
              rows: [
                ['<code>break</code>', 'Exit the loop <strong>immediately</strong>'],
                [
                  '<code>continue</code>',
                  'Skip the rest of the <strong>current iteration</strong>, go to the next',
                ],
                ['<code>pass</code>', 'Do nothing (placeholder)'],
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "files = ['jan.csv', 'feb.csv', 'error.log', 'mar.csv', 'STOP.flag', 'apr.csv']\n\nfor file in files:\n    if 'STOP' in file:\n        print('Stop flag found — ending pipeline')\n        break\n\n    if not file.endswith('.csv'):\n        print(f'Skipping: {file}')\n        continue\n\n    print(f'Processing: {file}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Processing: jan.csv\nProcessing: feb.csv\nSkipping: error.log\nProcessing: mar.csv\nStop flag found — ending pipeline',
            },
            {
              t: 'ul',
              items: [
                '<strong><code>break</code> DE example:</strong> stop the batch when a STOP flag or a critical failure is found.',
                '<strong><code>continue</code> DE example:</strong> skip non-CSV or corrupt records and keep processing the rest.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "files = ['customers.csv', 'orders.json', 'products.csv']\n\nfor file in files:\n    if file.endswith('.csv'):\n        print(f'Processing CSV file: {file}')\n    elif file.endswith('.json'):\n        pass  # JSON support will be added later\n    else:\n        print(f'Unsupported file type: {file}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Processing CSV file: customers.csv\nProcessing CSV file: products.csv',
            },
            {
              t: 'p',
              h: '⚠️ <strong><code>continue</code> inside a <code>while</code> loop:</strong> update your counter <em>before</em> <code>continue</code>, otherwise you may create an infinite loop.',
              k: 'warn',
            },
            {
              t: 'p',
              h: '➕ <strong><code>for … else</code>:</strong> the <code>else</code> block runs only if the loop finishes <strong>without</strong> hitting <code>break</code> — useful for "search, and do something if not found."',
            },
          ],
          num: '5.4',
        },
        {
          title: 'Nested loops',
          blocks: [
            {
              t: 'p',
              h: 'A loop inside a loop. For each iteration of the outer loop, the inner loop runs fully.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'for i in range(1, 4):        # outer: rows\n    for j in range(1, 4):    # inner: columns\n        print(i, j)',
            },
            {
              t: 'p',
              h: '<strong>Patterns from the assignments</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: '# Multiplication tables 1–5\nfor table in range(1, 6):\n    for multiplier in range(1, 11):\n        print(f"{table} x {multiplier} = {table * multiplier}")\n\n# Triangle\nfor row in range(1, 6):\n    print("*" * row)\n\n# Number pattern 1, 12, 123 ...\nfor row in range(1, 6):\n    for n in range(1, row + 1):\n        print(n, end="")\n    print()\n\n# Every employee-department combination\nemployees = ["John", "Mary", "Steve"]\ndepartments = ["HR", "Finance", "IT"]\nfor emp in employees:\n    for dept in departments:\n        print(f"{emp} - {dept}")\n\n# Find matching IDs (reconciliation idea)\nlist1 = [101, 102, 103, 104]\nlist2 = [103, 104, 105, 106]\nfor x in list1:\n    for y in list2:\n        if x == y:\n            print(f"Match Found: {x}")      # 103, then 104\n\n# File names from two lists (partition-style generation)\nfiles = ["sales", "customers", "products"]\nyears = [2023, 2024, 2025]\nfor name in files:\n    for year in years:\n        print(f"{name}_{year}.csv")\n\n# S3 partition paths (bonus)\nfor name in files:\n    for year in years:\n        print(f"s3://company-data/{name}/{year}/data.csv")',
            },
            {
              t: 'p',
              h: '<strong>Breaking out of both loops (Assignment 18 "bonus thinking")</strong> — ✅ <code>break</code> only exits the <strong>innermost</strong> loop. To stop both, use a flag (or put the search inside a function and <code>return</code>):',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\ntarget = 5\nfound = False\n\nfor row in matrix:\n    for value in row:\n        if value == target:\n            print("Found")\n            found = True\n            break          # exits inner loop\n    if found:\n        break              # exits outer loop',
            },
            {
              t: 'p',
              h: '<strong>Skip with <code>continue</code> in a nested loop (Assignment 19)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'for number in range(1, 6):\n    for letter in "ABCDE":\n        if letter == "C":\n            continue\n        print(number, letter)',
            },
            {
              t: 'p',
              h: '➕ For data-quality checks over records (Assignment 16), a single loop suffices: <code>for name, age in records: print("Invalid Record" if name == "" else "Valid Record")</code>.',
            },
          ],
          num: '5.5',
        },
        {
          title: 'Worked solutions to the assignments',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q2 — S3 file paths</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "files = [\n    's3://bucket/jan.csv',\n    's3://bucket/feb.csv',\n    's3://logs/error.log',\n    's3://bucket/mar.csv',\n    's3://temp/staging.tmp'\n]\n\nfor file in files:\n    if 'temp' in file:\n        print(f'Temp path found — stopping: {file}')\n        break\n    if not file.endswith('.csv'):\n        print(f'Skipping non-CSV: {file}')\n        continue\n    print(file)",
            },
            {
              t: 'code',
              lang: 'text',
              code: 's3://bucket/jan.csv\ns3://bucket/feb.csv\nSkipping non-CSV: s3://logs/error.log\ns3://bucket/mar.csv\nTemp path found — stopping: s3://temp/staging.tmp',
            },
            {
              t: 'p',
              h: '⚠️ <strong>Why the <code>temp</code> check comes first:</strong> otherwise <code>staging.tmp</code> would be caught by the "not CSV" rule and skipped instead of stopping the loop. Also note that <code>\'temp\' in file</code> is a <em>substring</em> test and would also match something like <code>template.csv</code> — in real code use a more precise check (e.g. compare the bucket/prefix).',
              k: 'warn',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Polling a Glue job (simulation)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'status = "RUNNING"\ncounter = 0\n\nwhile status == "RUNNING":\n    counter += 1\n    print(f"Poll {counter}: status is {status}")\n    if counter == 3:\n        status = "SUCCEEDED"\n\nprint(f"Final status: {status}")',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Poll 1: status is RUNNING\nPoll 2: status is RUNNING\nPoll 3: status is RUNNING\nFinal status: SUCCEEDED',
            },
            {
              t: 'p',
              h: '<strong>Additional practice (core logic)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: '# Even or odd\nnumber = 15\nprint("Even" if number % 2 == 0 else "Odd")             # Odd\n\n# Grades\nscore = 85\nif score >= 90: print("A")\nelif score >= 80: print("B")\nelif score >= 70: print("C")\nelse: print("Fail")                                      # B\n\n# Numbers 1–20\nfor n in range(1, 21):\n    print(n)\n\n# Multiples of 5 (1–50)\nfor n in range(1, 51):\n    print("Multiple of 5" if n % 5 == 0 else n)\n\n# Sum 1–100\ntotal = 0\nfor n in range(1, 101):\n    total += n\nprint(total)                                             # 5050\n\n# Countdown\ncount = 10\nwhile count >= 1:\n    print(count)\n    count -= 1\nprint("Blast Off!")\n\n# Skip bad records\nfor record in ["valid", "valid", "bad", "valid", "bad", "valid"]:\n    if record == "bad":\n        continue\n    print("Processing valid")\n\n# Stop on failure\nfor job in ["SUCCESS", "SUCCESS", "FAILED", "SUCCESS"]:\n    if job == "FAILED":\n        print("Job Failed")\n        break\n\n# First large file\nfor size in [20, 50, 75, 120, 150]:\n    if size > 100:\n        print("Large file found")\n        break\n\n# Pipeline processing challenge\nfor file in ["data.csv", "empty.csv", "sales.csv", "skip.csv", "customers.csv"]:\n    if file == "skip.csv":\n        continue\n    elif file == "empty.csv":\n        print(f"Warning: {file} is empty")\n        pass\n    else:\n        print(f"Processing {file}")',
            },
            {
              t: 'p',
              h: '<strong>Bonus — realistic pipeline loop</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'files = ["customers.csv", "orders.csv", "error.log", "products.csv", "STOP.flag", "returns.csv"]\n\nfor file in files:\n    if file == "STOP.flag":\n        print("STOP.flag found — halting pipeline")\n        break\n    if not file.endswith(".csv"):\n        print(f"Skipping non-CSV file: {file}")\n        continue\n    print(f"Processing file: {file}")',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Processing file: customers.csv\nProcessing file: orders.csv\nSkipping non-CSV file: error.log\nProcessing file: products.csv\nSTOP.flag found — halting pipeline',
            },
            {
              t: 'p',
              h: '(<code>returns.csv</code> is never reached because of <code>break</code>.)',
            },
          ],
          num: '5.6',
          sol: true,
        },
      ],
      takeaways: [
        '<code>for</code> = known collection; <code>range()</code> = fixed counts (stop value excluded).',
        '<code>while</code> = repeat until a condition changes (retries, polling) — avoid infinite loops.',
        '<code>break</code> stops the loop, <code>continue</code> skips one iteration, <code>pass</code> does nothing.',
        'Nested loops generate combinations, compare datasets and build partition paths; <code>break</code> exits only the innermost loop.',
      ],
    },
    {
      day: 6,
      title: 'Day 6 — Functions',
      question: 'How do I write reusable, flexible code?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>function</strong> is a reusable block of code that performs one specific task. Pipelines are naturally split into functions: <code>extract()</code>, <code>validate()</code>, <code>transform()</code>, <code>load()</code>.',
            },
            {
              t: 'p',
              h: "<strong>Why functions?</strong> They remove repeated code (<strong>DRY</strong> — Don't Repeat Yourself), improve readability, allow reuse, make testing easy, and make maintenance simpler — fix the logic once and every caller benefits.",
            },
          ],
        },
        {
          title: 'Defining and calling',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def greet():\n    print("Hello World")\n\ngreet()',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Hello World',
            },
            {
              t: 'ul',
              items: [
                '<code>def</code> defines a function; <code>greet</code> is its name; the <strong>indented body</strong> runs only when the function is <strong>called</strong> with <code>greet()</code>.',
                '➕ Naming: <code>snake_case</code>, descriptive verbs (<code>calculate_success_rate</code>). A docstring (<code>"""..."""</code> as the first line) documents the function.',
              ],
            },
          ],
          num: '6.1',
        },
        {
          title: 'Parameters',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def greet(name):\n    print(f"Hello {name}")\n\ngreet("Sachin")      # Hello Sachin',
            },
            {
              t: 'p',
              h: '➕ <strong>Terminology:</strong> <em>parameters</em> are the names in the definition (<code>name</code>); <em>arguments</em> are the actual values passed when calling (<code>"Sachin"</code>).',
            },
          ],
          num: '6.2',
        },
        {
          title: 'Return values',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def add_numbers(a, b):\n    return a + b\n\nresult = add_numbers(10, 20)\nprint(result)        # 30',
            },
            {
              t: 'ul',
              items: [
                '<code>print()</code> <strong>displays</strong> a value; <code>return</code> <strong>sends it back</strong> so you can store/use it.',
                '➕ A function with no <code>return</code> returns <code>None</code>. <code>return</code> ends the function immediately. Returning several values (<code>return a, b</code>) actually returns a <strong>tuple</strong>.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Assignment Q4</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def calculate_total_records(read_count, write_count):\n    return read_count + write_count\n\ntotal = calculate_total_records(1000, 980)\nprint(total)         # 1980',
            },
          ],
          num: '6.3',
        },
        {
          title: 'Data Engineering example — success rate',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def calculate_success_rate(rows_read, rows_written):\n    if rows_read == 0:\n        return 0\n    rate = (rows_written / rows_read) * 100\n    return round(rate, 2)\n\nresult = calculate_success_rate(500000, 498750)\nprint(f"Success rate: {result}%")',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Success rate: 99.75%',
            },
            {
              t: 'p',
              h: 'The <code>rows_read == 0</code> guard prevents a <code>ZeroDivisionError</code>.',
            },
          ],
          num: '6.4',
        },
        {
          title: 'Default parameter values',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "def connect_to_db(host, port=5439, dbname='prod_dw'):\n    print(f'Connecting to {host}:{port}/{dbname}')\n\nconnect_to_db('prod-db.us-east.rds')\nconnect_to_db('dev-db.us-east.rds', 5432, 'dev')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Connecting to prod-db.us-east.rds:5439/prod_dw\nConnecting to dev-db.us-east.rds:5432/dev',
            },
            {
              t: 'ul',
              items: [
                'Parameters with defaults must come <strong>after</strong> parameters without defaults.',
                "➕ (Port numbers: 5439 is Amazon Redshift's default; 5432 is PostgreSQL's default.)",
                '⚠️ ➕ <strong>Never use a mutable default</strong> like <code>def f(items=[])</code> — the same list is shared across calls. Use <code>items=None</code> and create a new list inside.',
              ],
            },
            {
              t: 'p',
              h: "➕ <strong>Keyword arguments:</strong> you can call by name, in any order: <code>connect_to_db(host='h', dbname='x')</code>.",
            },
          ],
          num: '6.5',
        },
        {
          title: '<code>*args</code> — variable number of positional arguments',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "def log_tables(*args):\n    for table in args:\n        print(f'Processing: {table}')\n\nlog_tables('customers', 'orders', 'products')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Processing: customers\nProcessing: orders\nProcessing: products',
            },
            {
              t: 'p',
              h: 'Inside the function, <code>args</code> <strong>is a tuple</strong> of all extra positional arguments.',
            },
          ],
          num: '6.6',
        },
        {
          title: '<code>**kwargs</code> — variable number of keyword arguments',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "def configure_job(**kwargs):\n    for key, value in kwargs.items():\n        print(f'{key} = {value}')\n\nconfigure_job(env='prod', region='us-east-1', batch_size=10000)",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'env = prod\nregion = us-east-1\nbatch_size = 10000',
            },
            {
              t: 'p',
              h: 'Inside the function, <code>kwargs</code> <strong>is a dictionary</strong> of the named arguments.',
            },
            {
              t: 'p',
              h: '<strong>Q5 summary</strong>',
            },
            {
              t: 'table',
              head: ['Question', 'Answer'],
              rows: [
                ['What is <code>*args</code>?', 'Collects any number of positional arguments'],
                ['Its type inside the function', '<code>tuple</code>'],
                ['What is <code>**kwargs</code>?', 'Collects any number of keyword (name=value) arguments'],
                ['Its type inside the function', '<code>dict</code>'],
                [
                  '<code>*args</code> vs <code>**kwargs</code>',
                  '<code>*args</code> when order matters and items are similar (a list of tables); <code>**kwargs</code> when values need names (config settings)',
                ],
                ['Can both be used together?', 'Yes — <code>*args</code> first, then <code>**kwargs</code>'],
              ],
            },
            {
              t: 'p',
              h: '➕ The names <code>args</code> and <code>kwargs</code> are just <strong>conventions</strong>; the <code>*</code> and <code>**</code> are what matter (<code>*tables</code> and <code>**config</code> work identically).',
            },
            {
              t: 'p',
              h: '➕ <strong>Parameter order in a definition:</strong> regular parameters → defaults → <code>*args</code> → keyword-only parameters → <code>**kwargs</code>.',
            },
            {
              t: 'p',
              h: '➕ <strong>Unpacking at call time:</strong> <code>f(*my_list)</code> spreads a list into positional arguments; <code>f(**my_dict)</code> spreads a dict into keyword arguments.',
            },
          ],
          num: '6.7',
        },
        {
          title: 'Combining everything — Assignment Q8',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def run_pipeline(job_name, *steps, **config):\n    print(f"Job: {job_name}")\n    for step in steps:\n        print(f"Step: {step}")\n    for key, value in config.items():\n        print(f"{key} = {value}")\n\nrun_pipeline(\n    "daily_orders",\n    "extract", "transform", "load",\n    env="prod", region="us-east-1", batch_size=10000\n)',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Job: daily_orders\nStep: extract\nStep: transform\nStep: load\nenv = prod\nregion = us-east-1\nbatch_size = 10000',
            },
            {
              t: 'p',
              h: '(<code>"daily_orders"</code> → <code>job_name</code>; the next three strings → <code>steps</code> tuple; the named arguments → <code>config</code> dict.)',
            },
          ],
          num: '6.8',
          sol: true,
        },
        {
          title: '<code>**kwargs</code> and AWS Glue (Q9 / bonus)',
          blocks: [
            {
              t: 'p',
              h: 'Glue <strong>job parameters</strong> are runtime key-value settings passed to a job (e.g. <code>--input_path</code>, <code>--output_path</code>, <code>--env</code>). They are useful because the same script can run for different environments, clients, dates or tables <strong>without code changes</strong>.',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> Glue does not literally pass Python <code>**kwargs</code>. Job parameters arrive as <strong>command-line arguments</strong> (<code>--key value</code>) and are read in the script with <code>getResolvedOptions</code>:',
              k: 'clar',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import sys\nfrom awsglue.utils import getResolvedOptions\n\nargs = getResolvedOptions(sys.argv, ['JOB_NAME', 'input_path', 'output_path'])\nprint(args['input_path'])",
            },
            {
              t: 'p',
              h: 'The <em>concept</em> is analogous to <code>**kwargs</code> — a flexible set of named parameters controlling behaviour — which is why <code>**kwargs</code>-style functions fit config-driven pipelines well. Benefits: one codebase for many clients, less duplication, easier maintenance, and straightforward dynamic configuration in cloud pipelines.',
            },
          ],
          num: '6.9',
          sol: true,
        },
      ],
      takeaways: [
        '<code>def</code> defines; calling runs; <code>return</code> hands back a value (otherwise <code>None</code>).',
        'Parameters can have defaults; <code>*args</code> → tuple; <code>**kwargs</code> → dict.',
        'Functions make pipeline code reusable, testable and maintainable.',
      ],
    },
    {
      day: 7,
      title: 'Day 7 — Review and Consolidation',
      question: 'Can I combine everything from memory?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'No new concepts — this day checks recall of Days 1–6.',
            },
          ],
        },
        {
          title: 'Quick reference',
          blocks: [
            {
              t: 'table',
              head: ['Day', 'Concept', 'Remember'],
              rows: [
                ['1', '<code>print()</code>', 'Displays output; <code>#</code> comments'],
                [
                  '2',
                  'Types',
                  '<code>str, int, float, bool, list, tuple, dict, set</code>; mutable = list/dict/set',
                ],
                [
                  '3',
                  'Operators',
                  '<code>// </code> floor division, <code>%</code> remainder, <code>==</code> value equality, <code>is</code> identity',
                ],
                ['4', '<code>if/elif/else</code>', 'Decisions; <code>pass</code> placeholder'],
                [
                  '5',
                  'Loops',
                  '<code>for</code>, <code>while</code>, <code>break</code>, <code>continue</code>',
                ],
                [
                  '6',
                  'Functions',
                  '<code>def</code>, <code>return</code>, <code>*args</code> (tuple), <code>**kwargs</code> (dict)',
                ],
              ],
            },
          ],
          num: '7.1',
        },
        {
          title: 'Model answers to the review questions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Mutable vs immutable.</strong> Mutable objects can be changed in place after creation (e.g. <code>list</code>: <code>x = [1,2]; x[0] = 9</code>); immutable objects cannot (e.g. <code>tuple</code>: <code>t = (1,2); t[0] = 9</code> → <code>TypeError</code>).',
            },
            {
              t: 'p',
              h: '<strong>Q2 — <code>==</code> vs <code>is</code>.</strong> <code>==</code> checks equal <strong>values</strong>; <code>is</code> checks the <strong>same object</strong>. Two objects can be equal but not identical because Python created them separately:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'a = [1, 2]\nb = [1, 2]\nprint(a == b)    # True\nprint(a is b)    # False',
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification:</strong> the lesson's snippet <code>[1, 2] is [1, 2]</code> returns <code>False</code>, and Python 3.8+ emits a <code>SyntaxWarning</code> for <code>is</code> with a literal — use named variables as above when demonstrating.",
              k: 'clar',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Loops practice</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'numbers = list(range(1, 11))\nfor n in numbers:\n    if n < 5:\n        continue\n    print(n)          # prints 5 6 7 8 9 10',
            },
            {
              t: 'p',
              h: '<strong>Q4 — <code>break</code>, <code>continue</code>, <code>pass</code></strong>',
            },
            {
              t: 'ul',
              items: [
                '<code>break</code> — stop the loop completely (stop on a failed job or STOP flag).',
                '<code>continue</code> — skip the current item (ignore non-CSV files).',
                '<code>pass</code> — do nothing as a placeholder (a branch for a file type to be supported later).',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q5 — <code>**kwargs</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def show_config(**kwargs):\n    for key, value in kwargs.items():\n        print(f"Config: {key} = {value}")\n\nshow_config(environment="dev", region="us-east-1", batch_size=500)',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Config: environment = dev\nConfig: region = us-east-1\nConfig: batch_size = 500',
            },
            {
              t: 'p',
              h: '<strong>Q6 — Combined Week 1 script (example)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'pipeline_name = "week1_review"                       # variable\nfiles = ["customers.csv", "orders.csv",              # list\n         "error.log", "STOP.flag", "returns.csv"]\n\ndef show_config(**kwargs):                           # function + **kwargs\n    for key, value in kwargs.items():\n        print(f"Config: {key} = {value}")\n\nprint(f"Pipeline: {pipeline_name}")\n\nif len(files) > 0:                                   # if statement\n    print(f"Files to check: {len(files)}")\n\nfor file in files:                                   # for loop\n    if file == "STOP.flag":\n        print("Stop flag found — ending pipeline")\n        break                                        # break\n    if not file.endswith(".csv"):\n        print(f"Skipping: {file}")\n        continue                                     # continue\n    print(f"Processing: {file}")\n\nshow_config(environment="dev", region="us-east-1", batch_size=500)',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Pipeline: week1_review\nFiles to check: 5\nProcessing: customers.csv\nProcessing: orders.csv\nSkipping: error.log\nStop flag found — ending pipeline\nConfig: environment = dev\nConfig: region = us-east-1\nConfig: batch_size = 500',
            },
            {
              t: 'p',
              h: '<strong>Q7 — Reflection</strong> is personal: note your easiest/hardest topic, what helped, and how your confidence has changed since Day 1.',
            },
          ],
          num: '7.2',
          sol: true,
        },
        {
          title: 'Readiness check for Part 2',
          blocks: [
            {
              t: 'p',
              h: 'You are ready if you can do these <strong>without notes</strong>:',
            },
            {
              t: 'ol',
              items: [
                'Write a <code>for</code> loop.',
                'Create a function using <code>**kwargs</code>.',
                'Explain <code>==</code> vs <code>is</code>.',
              ],
            },
            {
              t: 'p',
              h: 'If not, spend another 20–30 minutes reviewing.',
            },
          ],
          num: '7.3',
        },
      ],
      takeaways: [],
    },
  ],
  extras: [
    {
      id: 'summary-1',
      kind: 'summary',
      title: 'Final Summary of Part 1',
      sections: [
        {
          title: 'A. What we learned, day by day',
          blocks: [
            {
              t: 'p',
              h: '<strong>Day 1 — Python &amp; <code>print()</code></strong><br>Python is a readable, versatile, high-level language (created by Guido van Rossum, 1991; Python 3 is current). Data Engineers use it for PySpark/Glue, Airflow DAGs, boto3, Lambda and automation. <code>print()</code> outputs values; <code>#</code> creates comments; indentation is part of the syntax.',
            },
            {
              t: 'p',
              h: '<strong>Day 2 — Variables, data types, mutability</strong><br>Variables are names bound to objects; Python infers types. The eight core types are <code>str</code>, <code>int</code>, <code>float</code>, <code>bool</code>, <code>list</code>, <code>tuple</code>, <code>dict</code>, <code>set</code>. Mutable: <code>list</code>, <code>dict</code>, <code>set</code>. Immutable: <code>str</code>, <code>int</code>, <code>float</code>, <code>bool</code>, <code>tuple</code> (tuple immutability is shallow). Use list for growing data, tuple for fixed data, dict for key-value config, set for unique values.',
            },
            {
              t: 'p',
              h: '<strong>Day 3 — Operators</strong><br>Arithmetic (<code>+ - * / // % **</code>; <code>/</code> always float; <code>//</code> floors; <code>%</code> remainder), comparison (<code>== != &gt; &lt; &gt;= &lt;=</code>, returning booleans), identity (<code>is</code>) vs equality (<code>==</code>), and logical operators (<code>and</code>, <code>or</code>, <code>not</code>) with precedence and short-circuiting. Used for row-count reconciliation and validation.',
            },
            {
              t: 'p',
              h: '<strong>Day 4 — Conditional logic</strong><br><code>if</code>, <code>elif</code>, <code>else</code> make decisions (first true branch wins); blocks are defined by 4-space indentation and a colon; <code>pass</code> is a placeholder; nested <code>if</code> handles dependent decisions.',
            },
            {
              t: 'p',
              h: '<strong>Day 5 — Loops</strong><br><code>for</code> iterates over sequences; <code>range(start, stop, step)</code> generates numbers (stop excluded); <code>while</code> repeats until a condition changes (retries, polling); <code>break</code> exits, <code>continue</code> skips, <code>pass</code> does nothing; nested loops generate combinations and partition paths; <code>break</code> only exits the innermost loop.',
            },
            {
              t: 'p',
              h: '<strong>Day 6 — Functions</strong><br><code>def</code> creates reusable code; parameters take input, <code>return</code> sends output (default <code>None</code>); default values; <code>*args</code> collects positional arguments into a tuple; <code>**kwargs</code> collects named arguments into a dict; they combine as <code>def f(a, *args, **kwargs)</code>. Concept links to Glue job parameters (read via <code>getResolvedOptions</code>).',
            },
            {
              t: 'p',
              h: '<strong>Day 7 — Consolidation</strong><br>Combined all concepts in a single script and self-tested the readiness checklist.',
            },
          ],
        },
        {
          title: 'B. Master cheat sheet',
          blocks: [
            {
              t: 'table',
              head: ['Topic', 'Syntax / Fact'],
              rows: [
                ['Output', '<code>print("text", value)</code> · <code>print(f"Rows: {n}")</code>'],
                ['Comment', '<code># comment</code>'],
                ['Variable', '<code>row_count = 500000</code>'],
                ['Check type', '<code>type(x)</code> / <code>isinstance(x, int)</code>'],
                ['List', '<code>[1, 2, 3]</code> — mutable, ordered'],
                ['Tuple', '<code>(1, 2, 3)</code> — immutable, ordered'],
                ['Dict', "<code>{'env': 'prod'}</code> — key→value, mutable"],
                ['Set', '<code>{1, 2, 3}</code> — unique, unordered, mutable'],
                ['Empty set / dict', '<code>set()</code> / <code>{}</code>'],
                ['Arithmetic', '<code>+ - * / // % **</code>'],
                ['Comparison', '<code>== != &gt; &lt; &gt;= &lt;=</code>'],
                ['Identity', '<code>is</code>, <code>is not</code> (mainly for <code>None</code>)'],
                ['Logical', '<code>and</code>, <code>or</code>, <code>not</code>'],
                ['Decision', '<code>if … elif … else</code>'],
                ['For loop', '<code>for item in items:</code>'],
                ['Range', '<code>range(start, stop, step)</code>'],
                ['While loop', '<code>while condition:</code>'],
                ['Loop control', '<code>break</code>, <code>continue</code>, <code>pass</code>'],
                ['Function', '<code>def name(params): … return value</code>'],
                ['Variable args', '<code>*args</code> → tuple · <code>**kwargs</code> → dict'],
              ],
            },
          ],
        },
        {
          title: 'C. Most important patterns for Data Engineering',
          blocks: [
            {
              t: 'ol',
              items: [
                '<strong>Validation:</strong> <code>rows_written &lt;= rows_read and error_count &lt; threshold</code>',
                '<strong>Routing by type/size/status:</strong> <code>if / elif / else</code>',
                '<strong>Process everything:</strong> <code>for table in tables:</code>',
                '<strong>Retry / poll:</strong> <code>while status == "RUNNING":</code> with a counter, sleep and max attempts',
                '<strong>Skip or stop:</strong> <code>continue</code> for bad items, <code>break</code> for fatal conditions',
                '<strong>Config-driven code:</strong> dicts, default parameters and <code>**kwargs</code>',
                '<strong>Generate paths/partitions:</strong> nested loops with f-strings',
              ],
            },
          ],
        },
        {
          title: 'D. Common errors and how to avoid them',
          blocks: [
            {
              t: 'table',
              head: ['Error / Mistake', 'Cause', 'Fix'],
              rows: [
                [
                  '<code>IndentationError</code>',
                  'Missing/inconsistent indentation',
                  'Use 4 spaces consistently',
                ],
                [
                  '<code>SyntaxError</code>',
                  'Missing <code>:</code>, or <code>=</code> used for comparison',
                  'Add colon; use <code>==</code>',
                ],
                [
                  "<code>TypeError: 'tuple' object does not support item assignment</code>",
                  'Trying to modify an immutable object',
                  'Use a list, or create a new tuple',
                ],
                [
                  '<code>KeyError</code>',
                  "Dictionary key doesn't exist",
                  'Check the key, or use <code>.get()</code>',
                ],
                [
                  '<code>is</code> giving unexpected <code>False</code>',
                  'Using identity instead of equality',
                  'Use <code>==</code> for values',
                ],
                [
                  'Infinite <code>while</code> loop',
                  'Condition never becomes False',
                  'Update state; add max attempts/<code>break</code>',
                ],
                [
                  'Off-by-one with <code>range</code>',
                  'Forgetting <code>stop</code> is excluded',
                  '<code>range(1, n + 1)</code> to include <code>n</code>',
                ],
                [
                  '<code>ZeroDivisionError</code>',
                  'Dividing by zero (e.g. <code>rows_read = 0</code>)',
                  'Guard with an <code>if</code>',
                ],
                [
                  'Function prints but returns <code>None</code>',
                  'Used <code>print</code> instead of <code>return</code>',
                  '<code>return</code> the value',
                ],
              ],
            },
          ],
        },
        {
          title: 'E. Self-check list (tick when comfortable)',
          blocks: [
            {
              t: 'check',
              items: [
                'Explain what Python is and why Data Engineers use it',
                'Use <code>print()</code> and f-strings',
                'Create variables and check their types',
                'Name the 8 core types and say which are mutable',
                'Use <code>// </code>, <code>%</code>, comparison and logical operators',
                'Explain <code>==</code> vs <code>is</code>',
                'Write <code>if / elif / else</code> and use <code>pass</code>',
                'Write <code>for</code>, <code>while</code> and nested loops with <code>range()</code>',
                'Use <code>break</code> and <code>continue</code> correctly',
                'Write functions with parameters, defaults and <code>return</code>',
                'Explain and use <code>*args</code> and <code>**kwargs</code>',
              ],
            },
          ],
        },
        {
          title: 'F. Summary of corrections / clarifications made to the source material',
          blocks: [
            {
              t: 'table',
              head: ['Source statement', 'Refinement'],
              rows: [
                [
                  '"AWS Glue jobs are written using PySpark"',
                  'Most Spark jobs are PySpark, but Glue also supports Python shell and Scala jobs',
                ],
                [
                  '<code>//</code> "removes the decimal part"',
                  'It <strong>floors</strong> (rounds toward negative infinity); differs from truncation for negatives',
                ],
                [
                  '<code>/</code> "returns a decimal result"',
                  'It always returns a <code>float</code> (even <code>10 / 5 = 2.0</code>)',
                ],
                [
                  'Tuples "cannot be changed"',
                  'Tuple <em>references</em> are fixed; mutable objects inside can still change',
                ],
                [
                  'Set printed output (Day 2 Q6)',
                  "Output order isn't guaranteed; use <code>sorted()</code> for stable order",
                ],
                [
                  '<code>is</code> with strings/numbers (Day 3 Q7, Day 7)',
                  'Unreliable and triggers <code>SyntaxWarning</code> (3.8+); use <code>==</code>; reserve <code>is</code> mainly for <code>None</code>',
                ],
                ['"Missing indentation raises an error"', 'Specifically an <code>IndentationError</code>'],
                [
                  'Glue job parameters ≈ <code>**kwargs</code>',
                  'Analogy only — Glue passes <code>--key value</code> arguments read via <code>getResolvedOptions</code>',
                ],
                [
                  'Glue status examples',
                  'Real Glue states also include <code>STARTING</code>, <code>STOPPING</code>, <code>STOPPED</code>, <code>TIMEOUT</code>, <code>ERROR</code>, <code>WAITING</code>, <code>EXPIRED</code>',
                ],
                [
                  "<code>'temp' in file</code> (Day 5 Q2)",
                  'Substring test — can over-match (e.g. <code>template.csv</code>)',
                ],
                [
                  '<code>break</code> in nested loops',
                  'Exits only the innermost loop; use a flag or function <code>return</code> to exit both',
                ],
              ],
            },
            {
              t: 'p',
              h: '<em>End of Part 1 — next up: Part 2. Keep going, one day at a time. 🚀</em>',
            },
          ],
        },
      ],
    },
  ],
  carryIdeas: [
    '<strong>Validation:</strong> <code>rows_written &lt;= rows_read and error_count &lt; threshold</code>',
    '<strong>Routing by type/size/status:</strong> <code>if / elif / else</code>',
    '<strong>Process everything:</strong> <code>for table in tables:</code>',
  ],
};
