/**
 * 30-Day Python Mastery — Part 4
 * Content only: rendered by assets/js/views/python-part.js
 * Block types: p (k = tip|warn|clar|note), ul, ol, check, table, code, h4, note.
 */
export default {
  id: 'py-part-4',
  partNum: 4,
  shortTitle: 'Python Part 4: Tooling, pandas & ETL',
  rangeLabel: 'Days 23–30',
  title: 'Python Part 4 — Lambda, OOP, JSON, pandas, Chunking & Your First ETL (Days 23–30)',
  subtitle:
    'Turn fundamentals into practical tooling: lambda, OOP basics, JSON, modules and pip, pandas, chunked processing, a first ETL pipeline, interview revision, plus an optional Go Deeper appendix.',
  overview: {
    t: 'table',
    head: ['Day', 'Topic', 'Core question it answers'],
    rows: [
      ['23', 'Lambda functions', 'How do I write tiny one-off functions, especially for sorting?'],
      [
        '24',
        'Basic OOP',
        'What are classes, objects, attributes, methods, <code>__init__</code> and <code>self</code>?',
      ],
      ['25', 'JSON handling', 'How do I read, write and navigate JSON (APIs, AWS responses, configs)?'],
      [
        '26',
        'Modules, packages &amp; <code>pip</code>',
        'How do I organise code into files/folders and install libraries?',
      ],
      [
        '27',
        'pandas basics (+ supplementary: filtering, grouping, counts)',
        'How do I load, inspect, filter, count and aggregate tabular data?',
      ],
      [
        '28',
        'Chunked processing (+ supplementary: missing data, sorting, joins)',
        'How do I process files bigger than memory, clean data, sort and join?',
      ],
      ['29', 'Your first ETL pipeline', 'How do Extract → Transform → Load fit together in pure Python?'],
      [
        '30',
        'Graduation &amp; interview revision',
        'What are the key patterns to know cold, and what comes next?',
      ],
    ],
  },
  notes: [
    '📌 Days 27 and 28 each come with a <strong>supplementary lesson</strong>; both are included below under their day.',
    '📌 The Day 30 files also contain a promotional section about a paid membership; that is marketing, not study content, so it is left out of these notes.',
    '<strong>Legend</strong> 💡 = tip · ⚠️ = common pitfall · ✅ <strong>Clarification</strong> = a place where the original lesson was simplified, incomplete or inaccurate and has been corrected/refined · ➕ = extra enrichment beyond the lesson',
    '<strong>Environment note:</strong> all pandas outputs below were produced with <strong>pandas 3.0.x</strong> on Python 3.12. Where older pandas versions print something different, it is noted.',
  ],
  introExtra: [
    'At the very end, an <strong>optional "Go Deeper" appendix</strong> adds topics for the curious (generators, decorators, scope, logging, regex, SQL with <code>sqlite3</code>, boto3, Parquet, PySpark preview, ETL best practices and more).',
  ],
  days: [
    {
      day: 23,
      title: 'Day 23 — Lambda Functions',
      question: 'How do I write tiny one-off functions, especially for sorting?',
      sections: [
        {
          title: 'What is a lambda?',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>lambda</strong> is a small, <strong>anonymous</strong> (nameless) function written as a single expression:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'lambda parameters: expression',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'square = lambda x: x * x\nprint(square(5))        # 25',
            },
            {
              t: 'p',
              h: 'It is equivalent to:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def square(x):\n    return x * x',
            },
            {
              t: 'ul',
              items: [
                'A lambda <strong>returns the value of its expression automatically</strong> (no <code>return</code> keyword).',
                "✅ <strong>Style note:</strong> assigning a lambda to a name (<code>square = lambda x: x * x</code>) is shown in the lesson only to explain the idea. PEP 8 recommends using <code>def</code> when you want a <em>named</em> function — lambdas shine when passed <strong>inline</strong> as an argument. A lambda's <code>__name__</code> is just <code>&lt;lambda&gt;</code>, which also makes tracebacks less informative.",
              ],
            },
          ],
          num: '23.1',
        },
        {
          title: 'Lambda with <code>sorted()</code> — the most common use',
          blocks: [
            {
              t: 'p',
              h: '<code>sorted(iterable, key=function, reverse=False)</code> calls <code>key</code> <strong>once per item</strong> to get a "sort value" and orders items by it. Lambda is the quickest way to supply that function.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "jobs = [\n    {'name': 'load',      'duration': 200},\n    {'name': 'extract',   'duration': 45},\n    {'name': 'transform', 'duration': 147}\n]\n\nsorted_jobs = sorted(jobs, key=lambda job: job['duration'])\n# [{'name': 'extract', 'duration': 45}, {'name': 'transform', 'duration': 147}, {'name': 'load', 'duration': 200}]",
            },
            {
              t: 'p',
              h: 'The same thing without a lambda:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def get_duration(job):\n    return job['duration']\n\nsorted_jobs = sorted(jobs, key=get_duration)",
            },
            {
              t: 'p',
              h: '<strong>Sorting files by size (largest first)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "files = [\n    {'file': 'jan.csv', 'size_mb': 150},\n    {'file': 'feb.csv', 'size_mb': 20},\n    {'file': 'mar.csv', 'size_mb': 75}\n]\nlargest_first = sorted(files, key=lambda f: f['size_mb'], reverse=True)\n# jan.csv (150), mar.csv (75), feb.csv (20)",
            },
            {
              t: 'p',
              h: '<strong>Sorting tuples</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "employees = [('Alice', 95000), ('Bob', 120000), ('Carol', 105000)]\nprint(sorted(employees, key=lambda emp: emp[1], reverse=True))\n# [('Bob', 120000), ('Carol', 105000), ('Alice', 95000)]",
            },
            {
              t: 'p',
              h: '➕ <strong>Sorting facts</strong>',
            },
            {
              t: 'ul',
              items: [
                '<code>sorted()</code> returns a <strong>new list</strong> and works on any iterable; <code>list.sort()</code> sorts <strong>in place</strong> and returns <code>None</code> (Day 8).',
                'Sorting is <strong>stable</strong>: items with equal keys keep their original relative order (also with <code>reverse=True</code>).',
                "<strong>Multiple criteria:</strong> return a tuple. <code>key=lambda r: (r['status'], -r['duration'])</code> sorts by status ascending, then duration descending (the minus works for numbers only).",
                "<code>key</code> is also accepted by <code>min()</code>, <code>max()</code>, <code>list.sort()</code>, <code>heapq.nlargest()</code> etc.: <code>max(runs, key=lambda r: r['duration'])</code>.",
                'Case-insensitive sort: <code>sorted(names, key=str.lower)</code> (no lambda needed).',
                "➕ <code>operator.itemgetter('duration')</code> is a ready-made alternative to <code>lambda r: r['duration']</code>.",
              ],
            },
          ],
          num: '23.2',
        },
        {
          title: 'Limitations of lambda',
          blocks: [
            {
              t: 'table',
              head: ['Limitation', 'Detail'],
              rows: [
                [
                  'Single <strong>expression</strong> only',
                  'No multiple statements, no <code>return</code>, no <code>if</code>/<code>for</code>/<code>while</code> <strong>statements</strong>',
                ],
                ['No assignment statements', '<code>lambda x: y = x</code> is a <code>SyntaxError</code>'],
                ['No docstring or type annotations on the body', 'Harder to document'],
                ['Hard to read when complex', 'Long lambdas hurt readability'],
                ['Harder to debug/reuse', "Anonymous in tracebacks, can't be unit-tested by name"],
              ],
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification:</strong> the lesson says lambdas \"cannot contain loops\". More precisely, they cannot contain <strong>statements</strong> (<code>for</code>/<code>while</code> loops, assignments, <code>try</code>, …). They <em>can</em> contain <strong>expressions</strong>, including a <strong>conditional expression</strong> (<code>lambda x: 'even' if x % 2 == 0 else 'odd'</code>) and a <strong>comprehension</strong> (<code>lambda xs: [x * 2 for x in xs]</code>).",
              k: 'clar',
            },
            {
              t: 'p',
              h: '⚠️ <strong>Late-binding gotcha</strong> — a lambda looks up variables when it is <em>called</em>, not when it is created:',
              k: 'warn',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'funcs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])                       # [2, 2, 2]   ← surprise\n\nfuncs = [lambda i=i: i for i in range(3)]         # bind the current value with a default argument\nprint([f() for f in funcs])                       # [0, 1, 2]',
            },
          ],
          num: '23.3',
        },
        {
          title: 'Lambda with <code>map</code>, <code>filter</code>, <code>reduce</code> ➕',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'from functools import reduce\nlist(map(lambda x: x * 2, [1, 2, 3]))        # [2, 4, 6]\nlist(filter(lambda x: x % 2, [1, 2, 3, 4]))  # [1, 3]\nreduce(lambda a, b: a + b, [1, 2, 3, 4])     # 10',
            },
            {
              t: 'p',
              h: 'In everyday Python, comprehensions (<code>[x * 2 for x in xs]</code>) are usually preferred over <code>map</code>/<code>filter</code> with lambda.',
            },
          ],
          num: '23.4',
        },
        {
          title: 'When to use which',
          blocks: [
            {
              t: 'ul',
              items: [
                '<strong>Lambda:</strong> short, one-time, inline (<code>key=</code> arguments, quick transformations).',
                '<strong><code>def</code>:</strong> reusable business logic, anything longer than one simple expression, anything needing a name, docstring, tests or debugging.',
                "<strong>Interview classic:</strong> <code>sorted(records, key=lambda x: x['salary'])</code> — be able to explain what the lambda does (extracts the salary from each record), why <code>key=</code> is used (tells <code>sorted</code> what to compare), and how <code>reverse=True</code> flips the order.",
              ],
            },
          ],
          num: '23.5',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong>',
            },
            {
              t: 'ul',
              items: [
                '<em>Syntax:</em> <code>lambda parameters: expression</code>.',
                '<em>Returns:</em> the value of the expression (a function object that returns it when called).',
                '<em>3 limitations vs <code>def</code>:</em> single expression only; no statements (assignments, loops, <code>return</code>); no docstring/annotations and harder to read/debug/reuse.',
                "<em>Lambda is better:</em> <code>sorted(jobs, key=lambda j: j['rows'])</code> — a tiny, one-time rule that doesn't deserve a named function.",
                '<em><code>def</code> is better:</em> a multi-step validation like "clean the amount, check it\'s positive and below the limit, raise a clear error" — needs several statements, a name, a docstring, error handling and tests.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Sorting jobs</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "jobs = [\n    {'job': 'ingest',    'rows': 500000},\n    {'job': 'transform', 'rows': 498750},\n    {'job': 'load',      'rows': 498000}\n]\n\nprint(sorted(jobs, key=lambda x: x['rows'], reverse=True))\n# [{'job': 'ingest', 'rows': 500000}, {'job': 'transform', 'rows': 498750}, {'job': 'load', 'rows': 498000}]\n\nprint(sorted(jobs, key=lambda x: x['job']))\n# [{'job': 'ingest', ...}, {'job': 'load', ...}, {'job': 'transform', ...}]\n\nprint(sorted(jobs, key=lambda x: x['rows']))\n# [{'job': 'load', 'rows': 498000}, {'job': 'transform', 'rows': 498750}, {'job': 'ingest', 'rows': 500000}]",
            },
            {
              t: 'p',
              h: '<strong>Q3 — Glue job runs</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "jobs = [\n    {'job': 'ingest',    'duration': 120, 'status': 'SUCCEEDED'},\n    {'job': 'transform', 'duration': 45,  'status': 'FAILED'},\n    {'job': 'load',      'duration': 200, 'status': 'SUCCEEDED'},\n    {'job': 'validate',  'duration': 15,  'status': 'FAILED'}\n]\n\nby_duration_asc  = sorted(jobs, key=lambda j: j['duration'])                 # validate, transform, ingest, load\nby_duration_desc = sorted(jobs, key=lambda j: j['duration'], reverse=True)   # load, ingest, transform, validate\nby_name          = sorted(jobs, key=lambda j: j['job'])                      # ingest, load, transform, validate\nby_status        = sorted(jobs, key=lambda j: j['status'])                   # transform, validate, ingest, load",
            },
            {
              t: 'p',
              h: "(Order of job names shown. <code>'FAILED' &lt; 'SUCCEEDED'</code> alphabetically, and because sorting is stable, <code>transform</code> stays before <code>validate</code>, and <code>ingest</code> before <code>load</code>.)",
            },
            {
              t: 'p',
              h: "<em>Why lambda with <code>sorted()</code> but not for bigger logic?</em> The sort key is usually a tiny one-time extraction (<code>j['duration']</code>), so an inline lambda is the clearest and shortest option. Larger business logic needs several steps, names, comments and tests; stuffing that into a one-line anonymous function hurts readability, makes debugging harder (anonymous in tracebacks), and prevents reuse.",
            },
          ],
          num: '23.6',
          sol: true,
        },
      ],
      takeaways: [
        '<code>lambda args: expression</code> — anonymous, single expression, implicit return.',
        '<code>sorted(..., key=lambda ...)</code>; <code>reverse=True</code> for descending; sorting is stable; tuple keys give multi-level sorts.',
        'Use <code>def</code> for anything reusable or multi-step.',
      ],
    },
    {
      day: 24,
      title: 'Day 24 — Basic Object-Oriented Programming',
      question:
        'What are classes, objects, attributes, methods, <code>__init__</code> and <code>self</code>?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: "Many Python libraries (pandas, boto3, PySpark) are built from classes and objects, so you need the vocabulary even if you don't write many classes yet.",
            },
          ],
        },
        {
          title: 'Class and object',
          blocks: [
            {
              t: 'ul',
              items: [
                '<strong>Class</strong> = a <strong>blueprint/template</strong> for creating objects.',
                '<strong>Object (instance)</strong> = a concrete thing created from the class.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'class Employee:\n    pass\n\nemp = Employee()       # create an object (instantiate the class)\nprint(emp)             # <__main__.Employee object at 0x...>   (the address varies)',
            },
          ],
          num: '24.1',
        },
        {
          title: 'Attributes and <code>__init__()</code>',
          blocks: [
            {
              t: 'p',
              h: '<strong>Attributes</strong> are values stored on an object. <code>__init__()</code> is a special method that Python calls <strong>automatically when an object is created</strong>, normally to set the starting attributes.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\nemp = Employee('Alice', 95000)\nprint(emp.name)       # Alice\nprint(emp.salary)     # 95000",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                'Strictly, <code>__init__</code> is the <strong>initializer</strong>: the object already exists when it runs (created by <code>__new__</code>). <code>__init__</code> must return <code>None</code> — returning anything else raises <code>TypeError: __init__() should return None, not \'int\'</code>. People often loosely call it the "constructor".',
                "Python <strong>passes <code>self</code> automatically</strong>: <code>Employee('Alice', 95000)</code> calls <code>__init__(new_object, 'Alice', 95000)</code>.",
              ],
            },
          ],
          num: '24.2',
        },
        {
          title: '<code>self</code>',
          blocks: [
            {
              t: 'p',
              h: '<code>self</code> refers to <strong>the current object</strong> — it lets each object keep its own data. It is just a <strong>naming convention</strong> (not a keyword): the first parameter of an instance method is the object, and everyone names it <code>self</code>.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "class Employee:\n    def __init__(self, name):\n        self.name = name\n\nemp1 = Employee('Alice')\nemp2 = Employee('Bob')\nprint(emp1.name)     # Alice\nprint(emp2.name)     # Bob",
            },
          ],
          num: '24.3',
        },
        {
          title: 'Methods',
          blocks: [
            {
              t: 'p',
              h: '<strong>Methods</strong> are functions defined inside a class; they describe behaviour.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "class Employee:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self):\n        print(f'Hello, {self.name}')\n\nEmployee('Alice').greet()       # Hello, Alice",
            },
          ],
          num: '24.4',
        },
        {
          title: 'Data Engineering example — a Glue job',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "class GlueJob:\n    def __init__(self, name, status, rows_processed):\n        self.name = name\n        self.status = status\n        self.rows_processed = rows_processed\n\n    def print_summary(self):\n        print(f'Job: {self.name}')\n        print(f'Status: {self.status}')\n        print(f'Rows Processed: {self.rows_processed:,}')\n\njob = GlueJob('customer_ingest', 'SUCCEEDED', 498750)\njob.print_summary()",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Job: customer_ingest\nStatus: SUCCEEDED\nRows Processed: 498,750',
            },
          ],
          num: '24.5',
        },
        {
          title: 'Summary table',
          blocks: [
            {
              t: 'table',
              head: ['Concept', 'Meaning'],
              rows: [
                ['Class', 'Blueprint/template'],
                ['Object (instance)', 'Actual thing created from the class'],
                ['Attribute', 'Data stored in an object (<code>self.name</code>)'],
                ['Method', 'Function inside a class (first parameter <code>self</code>)'],
                ['<code>__init__()</code>', 'Runs automatically at object creation to initialise attributes'],
                ['<code>self</code>', 'The current object'],
              ],
            },
          ],
          num: '24.6',
        },
        {
          title: '➕ A few more OOP facts (just enough to read library code)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "class A:\n    count = 0                      # CLASS attribute: shared by ALL objects\n    def __init__(self):\n        self.x = 1                 # INSTANCE attribute: separate for each object\n        A.count += 1\n\na1, a2 = A(), A()\nprint(A.count, a1.count)           # 2 2\nprint(a1.__dict__)                 # {'x': 1}   ← only instance attributes live here",
            },
            {
              t: 'ul',
              items: [
                '<strong><code>__repr__</code> / <code>__str__</code>:</strong> define how an object prints. <code>__str__</code> is for friendly output (<code>print</code>), <code>__repr__</code> for an unambiguous developer view (and for items inside lists):',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'class P:\n    def __init__(self, n): self.n = n\n    def __repr__(self): return f"P({self.n!r})"\n    def __str__(self):  return f"P named {self.n}"\n\np = P(\'a\')\nprint(p)        # P named a\nprint([p])      # [P(\'a\')]',
            },
            {
              t: 'ul',
              items: [
                "<strong>Inheritance:</strong> <code>class Child(Base):</code> reuses/overrides a parent's behaviour (<code>super().run()</code> calls the parent's version).",
                'Other class tools you will meet later: <code>@property</code>, <code>@classmethod</code>, <code>@staticmethod</code>, <code>@dataclass</code> (see the appendix).',
                'You can call methods through the class: <code>GlueJob.print_summary(job)</code> is equivalent to <code>job.print_summary()</code> — which shows what <code>self</code> really is.',
              ],
            },
          ],
          num: '24.7',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: "<strong>Q1 — Concepts (model points)</strong> A class is a blueprint; an object is something created from it; an attribute is data stored on an object; a method is a function defined in a class that works with the object's data; <code>__init__()</code> runs when an object is created and sets up its attributes; <code>self</code> refers to the object the method is working on.",
            },
            {
              t: 'p',
              h: "✅ <strong>Naming note:</strong> the lesson's <code>GlueJob</code> uses <code>name</code>; the assignment asks for <code>job_name</code>. Use the names in the assignment (attribute names are just your design choice, but be consistent).",
              k: 'clar',
            },
            {
              t: 'p',
              h: '<strong>Q2 — <code>GlueJob</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "class GlueJob:\n    def __init__(self, job_name, status, rows_processed, duration_seconds):\n        self.job_name = job_name\n        self.status = status\n        self.rows_processed = rows_processed\n        self.duration_seconds = duration_seconds\n\n    def print_summary(self):\n        print(f'Job name: {self.job_name}')\n        print(f'Status: {self.status}')\n        print(f'Rows processed: {self.rows_processed:,}')\n        print(f'Duration: {round(self.duration_seconds / 60, 1)} minutes')\n\nGlueJob('customer_ingest', 'SUCCEEDED', 498750, 147).print_summary()\nGlueJob('orders_load', 'FAILED', 120000, 320).print_summary()",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Job name: customer_ingest\nStatus: SUCCEEDED\nRows processed: 498,750\nDuration: 2.5 minutes\nJob name: orders_load\nStatus: FAILED\nRows processed: 120,000\nDuration: 5.3 minutes',
            },
            {
              t: 'p',
              h: '(<code>147 / 60 = 2.45 → 2.5</code>, <code>320 / 60 = 5.33 → 5.3</code>.)',
            },
            {
              t: 'p',
              h: '<strong>Q3 — <code>DataFile</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "class DataFile:\n    def __init__(self, file_name, file_type, size_mb):\n        self.file_name = file_name\n        self.file_type = file_type\n        self.size_mb = size_mb\n\n    def is_large(self):\n        return self.size_mb > 100            # strictly greater than 100 MB\n\n    def is_csv(self):\n        return self.file_type.lower() == 'csv'\n\n    def print_info(self):\n        print(f'File: {self.file_name} | Type: {self.file_type} | '\n              f'Size: {self.size_mb} MB | Large: {self.is_large()}')\n\nfor f in [DataFile('customers.csv', 'csv', 150),\n          DataFile('events.json', 'json', 20),\n          DataFile('orders.csv', 'csv', 100)]:\n    f.print_info()\n    print(f.is_csv())",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'File: customers.csv | Type: csv | Size: 150 MB | Large: True\nTrue\nFile: events.json | Type: json | Size: 20 MB | Large: False\nFalse\nFile: orders.csv | Type: csv | Size: 100 MB | Large: False\nTrue',
            },
            {
              t: 'p',
              h: '(A 100 MB file is <strong>not</strong> large — "greater than 100" is strict.)',
            },
            {
              t: 'p',
              h: '<em>Why classes help:</em> a class keeps related data (file name, type, size) and the behaviour that works on that data (<code>is_large</code>, <code>print_info</code>) in one place; every object has the same structure; and code that uses it reads naturally (<code>file.is_large()</code>), which makes larger programs easier to organise, reuse and extend.',
            },
          ],
          num: '24.8',
          sol: true,
        },
      ],
      takeaways: [
        'Class = blueprint; object = instance; attributes hold data; methods define behaviour.',
        '<code>__init__</code> initialises each new object; <code>self</code> is the current object (passed automatically).',
        'Instance attributes are per-object; class attributes are shared.',
      ],
    },
    {
      day: 25,
      title: 'Day 25 — JSON Handling',
      question: 'How do I read, write and navigate JSON (APIs, AWS responses, configs)?',
      sections: [
        {
          title: 'What is JSON?',
          blocks: [
            {
              t: 'p',
              h: '<strong>JSON</strong> = <em>JavaScript Object Notation</em>, a lightweight <strong>text</strong> format for exchanging data between systems (APIs, AWS/boto3 responses, Lambda events, configs, logs).',
            },
            {
              t: 'code',
              lang: 'json',
              code: '{\n    "job_name": "customer_ingest",\n    "status": "SUCCEEDED",\n    "rows_processed": 498750\n}',
            },
          ],
          num: '25.1',
        },
        {
          title: 'JSON vs a Python dictionary',
          blocks: [
            {
              t: 'table',
              head: ['Python dictionary', 'JSON'],
              rows: [
                ['An <strong>object in memory</strong>', 'A <strong>text</strong> format (a string/file)'],
                [
                  '<code>True</code>, <code>False</code>, <code>None</code>',
                  '<code>true</code>, <code>false</code>, <code>null</code>',
                ],
                ['Used directly in code', 'Must be <strong>parsed</strong> first'],
              ],
            },
            {
              t: 'p',
              h: '➕ <strong>More differences</strong>',
            },
            {
              t: 'ul',
              items: [
                'JSON keys must be <strong>strings in double quotes</strong> — single quotes are invalid (<code>json.loads("{\'a\': 1}")</code> → <code>JSONDecodeError</code>). Python dict keys can be any hashable type (<code>json.dumps({1: \'x\'})</code> turns the key into <code>"1"</code>).',
                'JSON has <strong>no comments and no trailing commas</strong>.',
                'JSON has only these types: object, array, string, number, <code>true</code>/<code>false</code>, <code>null</code>.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Python ↔ JSON type mapping</strong>',
            },
            {
              t: 'table',
              head: ['Python → JSON', 'JSON → Python'],
              rows: [
                ['<code>dict</code> → object', 'object → <code>dict</code>'],
                [
                  '<code>list</code>, <code>tuple</code> → array',
                  'array → <code>list</code> (tuples become lists)',
                ],
                ['<code>str</code> → string', 'string → <code>str</code>'],
                [
                  '<code>int</code>, <code>float</code> → number',
                  'number → <code>int</code> / <code>float</code>',
                ],
                [
                  '<code>True</code>/<code>False</code> → <code>true</code>/<code>false</code>',
                  '<code>true</code>/<code>false</code> → <code>True</code>/<code>False</code>',
                ],
                ['<code>None</code> → <code>null</code>', '<code>null</code> → <code>None</code>'],
              ],
            },
          ],
          num: '25.2',
        },
        {
          title: 'The four core functions',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'import json',
            },
            {
              t: 'table',
              head: ['Function', 'Direction', 'Works with'],
              rows: [
                ['<code>json.dumps(obj)</code>', 'Python → JSON', 'returns a <strong>string</strong>'],
                ['<code>json.loads(text)</code>', 'JSON → Python', 'takes a <strong>string</strong>'],
                [
                  '<code>json.dump(obj, file)</code>',
                  'Python → JSON',
                  'writes to a <strong>file object</strong>',
                ],
                [
                  '<code>json.load(file)</code>',
                  'JSON → Python',
                  'reads from a <strong>file object</strong>',
                ],
              ],
            },
            {
              t: 'p',
              h: '💡 Memory trick: the <strong><code>s</code></strong> in <code>dumps</code>/<code>loads</code> stands for <strong>string</strong>.',
              k: 'tip',
            },
            {
              t: 'p',
              h: '<strong><code>dumps()</code> and <code>indent</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'job = {"job_name": "customer_ingest", "status": "SUCCEEDED", "rows_processed": 498750}\n\njson_text = json.dumps(job)\nprint(json_text)           # {"job_name": "customer_ingest", "status": "SUCCEEDED", "rows_processed": 498750}\nprint(type(json_text))     # <class \'str\'>\n\nprint(json.dumps(job, indent=4))',
            },
            {
              t: 'code',
              lang: 'text',
              code: '{\n    "job_name": "customer_ingest",\n    "status": "SUCCEEDED",\n    "rows_processed": 498750\n}',
            },
            {
              t: 'p',
              h: '<strong><code>loads()</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'text = \'{"job_name": "customer_ingest", "status": "SUCCEEDED", "rows_processed": 498750}\'\njob = json.loads(text)\nprint(job["job_name"])       # customer_ingest\nprint(job["rows_processed"]) # 498750\nprint(type(job))             # <class \'dict\'>',
            },
            {
              t: 'p',
              h: '<strong>Files — <code>load()</code> / <code>dump()</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'with open("config.json", "r") as file:\n    config = json.load(file)\n\nconfig = {"env": "prod", "region": "us-east-1", "job_name": "customer_ingest"}\nwith open("config.json", "w") as file:\n    json.dump(config, file, indent=4)',
            },
          ],
          num: '25.3',
        },
        {
          title: '➕ Useful <code>dumps</code>/<code>dump</code> options and pitfalls',
          blocks: [
            {
              t: 'table',
              head: ['Option / issue', 'Detail'],
              rows: [
                ['<code>sort_keys=True</code>', 'Keys in alphabetical order (stable output for diffs/tests)'],
                ["<code>separators=(',', ':')</code>", 'Compact output with no spaces'],
                [
                  '<code>ensure_ascii=False</code>',
                  'Keep non-English characters as-is (default escapes them: <code>"\\u00e9"</code>)',
                ],
                ['<code>default=str</code>', "Fallback converter for objects JSON can't handle"],
                [
                  'Not serializable',
                  '<code>datetime</code>, <code>set</code>, <code>Decimal</code>, custom objects → <code>TypeError: Object of type datetime is not JSON serializable</code>',
                ],
                [
                  '<code>NaN</code>',
                  'Python writes/reads <code>NaN</code> by default, but it is <strong>not valid standard JSON</strong>',
                ],
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import datetime\njson.dumps({\'d\': datetime.date(2026, 6, 1), \'s\': {1, 2}}, default=str)\n# \'{"d": "2026-06-01", "s": "{1, 2}"}\'      ← converts via str(); fine for logging, but sets are better converted to lists first',
            },
            {
              t: 'ul',
              items: [
                '<strong>Invalid JSON</strong> raises <code>json.JSONDecodeError</code> (a subclass of <code>ValueError</code>, Day 20) — wrap <code>json.load(s)</code> in <code>try/except</code>.',
                'If a key appears twice in the JSON text, the <strong>last</strong> value wins.',
                '➕ <strong>JSON Lines (NDJSON):</strong> log/event files often store <strong>one JSON object per line</strong>. They are not a single valid JSON document, so read them line by line (memory-friendly, Day 22):',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "with open('events.jsonl') as f:\n    for line in f:\n        event = json.loads(line)",
            },
            {
              t: 'ul',
              items: [
                '<code>json.load()</code> reads the <strong>whole</strong> document into memory — for huge files prefer JSON Lines or a streaming parser.',
              ],
            },
          ],
          num: '25.4',
        },
        {
          title: 'Nested JSON',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'response = {\n    "job": {\n        "name": "customer_ingest",\n        "status": "SUCCEEDED",\n        "stats": {"rows_read": 500000, "rows_written": 498750}\n    }\n}\nprint(response["job"]["name"])                    # customer_ingest\nprint(response["job"]["stats"]["rows_written"])   # 498750',
            },
            {
              t: 'p',
              h: '(Safe access with <code>.get()</code> — Day 13.)',
            },
          ],
          num: '25.5',
        },
        {
          title: 'Glue job metadata example',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'glue_response = {\n    "JobRun": {\n        "JobName": "customer_ingest",\n        "JobRunState": "SUCCEEDED",\n        "StartedOn": "2026-06-01",\n        "ExecutionTime": 147\n    }\n}\n\njob_name = glue_response["JobRun"]["JobName"]\nstatus   = glue_response["JobRun"]["JobRunState"]\nduration = glue_response["JobRun"]["ExecutionTime"]\nprint(f"Job: {job_name}")\nprint(f"Status: {status}")\nprint(f"Duration: {duration} seconds")',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                "This is a <strong>simplified</strong> version of a real <code>boto3</code> Glue response (see the Day 13 note): in the real <code>get_job_run</code> response <code>StartedOn</code> is a Python <code>datetime</code> (not a string), and <code>ExecutionTime</code> is in seconds. Because <code>datetime</code> isn't JSON-serializable, calling <code>json.dumps()</code> directly on a boto3 response needs <code>default=str</code>.",
                "Glue's job-run response does <strong>not</strong> include row counts like the assignment's <code>Statistics → RowsRead/RowsWritten</code>; row metrics normally come from your own job code, job metrics or logs. Treat that structure as an <strong>exercise</strong>.",
                'The lesson calls <code>json</code> a "built-in module" — it is part of the <strong>standard library</strong> (no installation needed).',
              ],
            },
          ],
          num: '25.6',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong>',
            },
            {
              t: 'ul',
              items: [
                '<em>JSON:</em> a lightweight, language-independent text format of key–value objects and arrays.',
                '<em>vs a dict:</em> JSON is text (needs parsing, double-quoted string keys, <code>true/false/null</code>); a dict is a live Python object (any hashable keys, <code>True/False/None</code>).',
                '<em><code>load</code> vs <code>loads</code>:</em> <code>load(file)</code> reads from a file object; <code>loads(string)</code> parses a string.',
                '<em><code>dump</code> vs <code>dumps</code>:</em> <code>dump(obj, file)</code> writes to a file; <code>dumps(obj)</code> returns a string.',
                '<em>DE scenarios:</em> API responses; AWS (boto3/Lambda event) payloads; configuration files (job configs, Airflow variables); application/event logs.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — dumps / loads</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import json\n\njob = {\n    "job_name": "customer_ingest",\n    "status": "SUCCEEDED",\n    "rows_processed": 498750,\n    "duration_seconds": 147\n}\n\njson_text = json.dumps(job)                 # 1. dict → JSON string\nprint(json_text)\nprint(json.dumps(job, indent=4))            # 2. pretty format\n\nback = json.loads(json_text)                # 3. JSON string → dict\nprint(back["job_name"])                     # 4. customer_ingest\nprint(back["rows_processed"])               #    498750',
            },
            {
              t: 'code',
              lang: 'text',
              code: '{"job_name": "customer_ingest", "status": "SUCCEEDED", "rows_processed": 498750, "duration_seconds": 147}\n{\n    "job_name": "customer_ingest",\n    "status": "SUCCEEDED",\n    "rows_processed": 498750,\n    "duration_seconds": 147\n}\ncustomer_ingest\n498750',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Extract values from nested JSON</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import json\n\ntext = \'\'\'\n{\n    "JobRun": {\n        "JobName": "customer_ingest",\n        "JobRunState": "SUCCEEDED",\n        "ExecutionTime": 147,\n        "Statistics": {"RowsRead": 500000, "RowsWritten": 498750}\n    }\n}\n\'\'\'\nrun = json.loads(text)["JobRun"]\nstats = run["Statistics"]\nrejected = stats["RowsRead"] - stats["RowsWritten"]\n\nprint(f"Job: {run[\'JobName\']}")\nprint(f"Status: {run[\'JobRunState\']}")\nprint(f"Execution Time: {run[\'ExecutionTime\']} seconds")\nprint(f"Rows Read: {stats[\'RowsRead\']}")\nprint(f"Rows Written: {stats[\'RowsWritten\']}")\nprint(f"Rows Rejected: {rejected}")',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Job: customer_ingest\nStatus: SUCCEEDED\nExecution Time: 147 seconds\nRows Read: 500000\nRows Written: 498750\nRows Rejected: 1250',
            },
          ],
          num: '25.7',
          sol: true,
        },
      ],
      takeaways: [
        'JSON is text; Python dicts are in-memory objects (<code>true/false/null</code> ↔ <code>True/False/None</code>).',
        '<code>dumps</code>/<code>loads</code> ↔ strings; <code>dump</code>/<code>load</code> ↔ files; <code>indent=4</code> for readability.',
        'Navigate nesting with multiple keys; use <code>.get()</code>/<code>try-except</code> for safety; handle <code>JSONDecodeError</code> and non-serializable types.',
      ],
    },
    {
      day: 26,
      title: 'Day 26 — Modules, Packages and <code>pip</code>',
      question: 'How do I organise code into files/folders and install libraries?',
      sections: [
        {
          title: 'Modules',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>module</strong> is a single Python file (<code>.py</code>) containing reusable code (variables, functions, classes).',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import math\nprint(math.sqrt(16))        # 4.0\n\nfrom math import sqrt       # import a name directly\nprint(sqrt(25))             # 5.0\n\nimport math as m            # alias\nprint(m.sqrt(25))           # 5.0',
            },
            {
              t: 'table',
              head: ['Import style', 'Use <code>name</code> as', 'Note'],
              rows: [
                ['<code>import math</code>', '<code>math.sqrt()</code>', 'Clear where each name comes from'],
                [
                  '<code>from math import sqrt</code>',
                  '<code>sqrt()</code>',
                  'Short, but can clash with other names',
                ],
                [
                  '<code>import math as m</code>',
                  '<code>m.sqrt()</code>',
                  'Common for long names (<code>import pandas as pd</code>)',
                ],
                ['<code>from math import *</code>', 'everything', '⚠️ Avoid — pollutes the namespace'],
              ],
            },
            {
              t: 'p',
              h: '<strong>Common standard-library modules for Data Engineers:</strong> <code>json</code>, <code>csv</code>, <code>os</code>, <code>datetime</code>, <code>collections</code> (plus ➕ <code>pathlib</code>, <code>logging</code>, <code>re</code>, <code>sys</code>, <code>itertools</code>).',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> the lesson says "built-in modules"; the precise term is the <strong>standard library</strong> — installed with Python, no <code>pip</code> needed.',
              k: 'clar',
            },
          ],
          num: '26.1',
        },
        {
          title: 'Creating your own module',
          blocks: [
            {
              t: 'p',
              h: '<code>pipeline_utils.py</code>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "DEFAULT_BATCH_SIZE = 10000\n\ndef validate_s3_path(path):\n    return path.startswith('s3://')\n\ndef format_log(level, message):\n    return f'[{level}] {message}'",
            },
            {
              t: 'p',
              h: '<code>main.py</code> (same folder)',
            },
            {
              t: 'code',
              lang: 'python',
              code: "from pipeline_utils import validate_s3_path, format_log, DEFAULT_BATCH_SIZE\n\nprint(validate_s3_path('s3://bucket/data'))     # True\nprint(format_log('INFO', 'Pipeline started'))   # [INFO] Pipeline started\nprint(DEFAULT_BATCH_SIZE)                       # 10000",
            },
            {
              t: 'p',
              h: '➕ <strong>How imports really work</strong>',
            },
            {
              t: 'ul',
              items: [
                'Python searches the folders in <code>sys.path</code> (starting with the folder of the script you run), then the standard library and installed packages.',
                "A module's top-level code runs <strong>once</strong>, on first import; the module object is then cached in <code>sys.modules</code>. Importing it again does not re-run it.",
                '<strong><code>if __name__ == "__main__":</code> guard:</strong> code under it runs only when the file is executed directly (<code>python pipeline_utils.py</code>), not when imported:',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'if __name__ == "__main__":\n    print("running directly")      # not printed when another file imports pipeline_utils',
            },
            {
              t: 'ul',
              items: [
                "⚠️ <strong>Don't name your own file like a library</strong> (<code>json.py</code>, <code>math.py</code>, <code>pandas.py</code>) — it shadows the real module and causes confusing errors.",
              ],
            },
          ],
          num: '26.2',
        },
        {
          title: 'Packages',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>package</strong> is a <strong>folder of modules</strong>, traditionally containing an <code>__init__.py</code> file:',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'data_pipeline/\n    __init__.py\n    extract.py      # reading from the source\n    transform.py    # cleaning / transformation logic\n    load.py         # writing / loading to the destination',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'from data_pipeline import extract           # import a module from the package\nfrom data_pipeline.transform import clean_name',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> <code>__init__.py</code> marks a <strong>regular package</strong> and runs when the package is imported (it can be empty, or re-export names). Since Python 3.3, folders <em>without</em> <code>__init__.py</code> can also be imported as "namespace packages", but including <code>__init__.py</code> is still the standard practice for your own packages.',
              k: 'clar',
            },
            {
              t: 'p',
              h: '➕ <strong>Relative imports</strong> inside a package: <code>from . import extract</code> (same package) or <code>from .extract import read_customers</code>.',
            },
          ],
          num: '26.3',
        },
        {
          title: "<code>pip</code> — Python's package installer",
          blocks: [
            {
              t: 'p',
              h: '<code>pip</code> installs <strong>external libraries</strong> (from PyPI, the Python Package Index) that are not part of the standard library.',
            },
            {
              t: 'code',
              lang: 'bash',
              code: 'pip install requests\npip install pandas\npip install boto3',
            },
            {
              t: 'table',
              head: ['Library', 'Use case'],
              rows: [
                ['<code>pandas</code>', 'Tabular data'],
                ['<code>boto3</code>', 'AWS SDK'],
                ['<code>requests</code>', 'Calling HTTP APIs'],
                ['<code>pyspark</code>', 'Distributed processing'],
              ],
            },
            {
              t: 'p',
              h: '➕ <strong>Good habits</strong>',
            },
            {
              t: 'ul',
              items: [
                'Use <code>python -m pip install ...</code> so that <code>pip</code> is tied to the exact Python interpreter you are running.',
                "Use a <strong>virtual environment</strong> per project: <code>python -m venv .venv</code>, then activate it (<code>source .venv/bin/activate</code> on macOS/Linux, <code>.venv\\Scripts\\activate</code> on Windows) so project dependencies don't collide.",
                'Record dependencies: <code>pip freeze &gt; requirements.txt</code>; reinstall with <code>pip install -r requirements.txt</code>. Pin versions (<code>pandas==X.Y.Z</code>) for reproducible pipelines.',
                'Other handy commands: <code>pip list</code>, <code>pip show pandas</code>, <code>pip uninstall pandas</code>.',
              ],
            },
          ],
          num: '26.4',
        },
        {
          title: 'Why modules matter in Data Engineering',
          blocks: [
            {
              t: 'p',
              h: 'Separate validation, file handling, transformations, logging and configuration into modules so the code is easier to <strong>test, reuse, read and debug</strong> than one giant script.',
            },
          ],
          num: '26.5',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong>',
            },
            {
              t: 'ul',
              items: [
                '<em>Module:</em> a single <code>.py</code> file of reusable code. <em>Package:</em> a folder of modules (usually with <code>__init__.py</code>).',
                '<em>Standard-library vs external:</em> standard-library modules ship with Python; external libraries are installed separately with <code>pip</code>.',
                '<em><code>pip</code>:</em> the package installer that downloads and installs libraries from PyPI — essential because most data tooling (pandas, boto3, PySpark) is external.',
                '<em>Five libraries:</em> <code>json</code> (parse/write JSON), <code>csv</code> (read/write CSV), <code>requests</code> (call REST APIs), <code>boto3</code> (use AWS services such as S3/Glue), <code>pandas</code> (tabular data), <code>pyspark</code> (distributed processing).',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — <code>pipeline_utils.py</code> and <code>main.py</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "# pipeline_utils.py\nDEFAULT_BATCH_SIZE = 10000\n\ndef validate_s3_path(path):\n    \"\"\"Return True only for s3://bucket[/key] style paths.\"\"\"\n    if not isinstance(path, str) or not path.startswith('s3://'):\n        return False\n    bucket = path[len('s3://'):].partition('/')[0]\n    return bool(bucket)\n\ndef format_log(level, message):\n    return f'[{level}] {message}'",
            },
            {
              t: 'code',
              lang: 'python',
              code: "# main.py\nfrom pipeline_utils import validate_s3_path, format_log, DEFAULT_BATCH_SIZE\n\nfor p in ['s3://my-bucket/raw/customers.csv', 'https://example.com/data.csv', 's3://']:\n    print(p, validate_s3_path(p))\n\nprint(format_log('INFO', 'Pipeline started'))\nprint(format_log('WARNING', '3 rows rejected'))\nprint(format_log('ERROR', 'Load failed'))\nprint(DEFAULT_BATCH_SIZE)",
            },
            {
              t: 'code',
              lang: 'text',
              code: 's3://my-bucket/raw/customers.csv True\nhttps://example.com/data.csv False\ns3:// False\n[INFO] Pipeline started\n[WARNING] 3 rows rejected\n[ERROR] Load failed\n10000',
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification:</strong> the lesson's one-line version (<code>return path.startswith('s3://')</code>) is a good starting point but is <strong>too lenient</strong> — it returns <code>True</code> for <code>'s3://'</code> (no bucket). The version above also checks that a bucket name exists. (Real bucket-name rules are stricter still; a regex or the AWS SDK can validate more.)",
              k: 'clar',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Package design for a customer pipeline</strong>',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'customer_pipeline/\n    __init__.py\n    extract.py\n    validate.py\n    transform.py\n    load.py',
            },
            {
              t: 'table',
              head: ['File', 'Responsibility', 'Example functions'],
              rows: [
                [
                  '<code>__init__.py</code>',
                  'Marks the package; may expose a simple public interface; package-level constants',
                  '<code>from .extract import read_customers</code>',
                ],
                [
                  '<code>extract.py</code>',
                  'Read customer data from files/APIs/databases',
                  '<code>read_customers_csv(path)</code>, <code>fetch_customers_from_api(url)</code>',
                ],
                [
                  '<code>validate.py</code>',
                  'Data-quality rules; separate valid from rejected records',
                  '<code>validate_record(record)</code>, <code>split_valid_invalid(records)</code>',
                ],
                [
                  '<code>transform.py</code>',
                  'Cleaning and enrichment',
                  '<code>clean_name(name)</code>, <code>normalize_email(email)</code>, <code>add_processed_at(record)</code>',
                ],
                [
                  '<code>load.py</code>',
                  'Write to the destination (file, database, S3)',
                  '<code>write_to_csv(records, path)</code>, <code>load_to_database(records)</code>',
                ],
              ],
            },
            {
              t: 'p',
              h: '➕ Typically a top-level <code>main.py</code>/<code>run_pipeline.py</code> imports the package and calls the stages in order.',
            },
            {
              t: 'p',
              h: '<em>Why packages help:</em> each file has a single, clear purpose, so code is easier to find, read and reuse; bugs are easier to isolate and test in small modules; several people can work on different parts without conflicts; and the same module (for example <code>validate.py</code>) can be reused across pipelines — unlike one giant file that is hard to navigate and debug.',
            },
          ],
          num: '26.6',
          sol: true,
        },
      ],
      takeaways: [
        'Module = <code>.py</code> file; package = folder of modules; <code>pip</code> installs external libraries.',
        'Know <code>import x</code>, <code>from x import y</code>, <code>import x as z</code>; use <code>if __name__ == "__main__":</code>.',
        'Organise pipeline code by responsibility: extract / validate / transform / load.',
      ],
    },
    {
      day: 27,
      title: 'Day 27 — pandas Basics, Filtering, Grouping and Counts',
      question: 'How do I load, inspect, filter, count and aggregate tabular data?',
      sections: [
        {
          title: 'What is pandas?',
          blocks: [
            {
              t: 'p',
              h: '<strong>pandas</strong> is the standard Python library for <strong>tabular data</strong> (rows and columns). Its main object, the <strong>DataFrame</strong>, is like a table or spreadsheet; a single column is a <strong>Series</strong>. It is widely used for small-to-medium datasets, CSV files, validation, quick analysis and prototyping.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import pandas as pd        # standard alias; install with: pip install pandas',
            },
          ],
          num: '27.1',
        },
        {
          title: 'Reading and inspecting a CSV',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "df = pd.read_csv('customers.csv')\n\nprint(df)             # the DataFrame (long outputs are abbreviated)\nprint(df.head())      # first 5 rows (df.head(3) → first 3;  df.tail() → last rows)\nprint(df.shape)       # (rows, columns), e.g. (1000, 5)\nprint(df.columns)     # column names\nprint(df['name'])     # ONE column (a Series)",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                "The lesson's examples show <code>(1000, 5)</code> for the shape but then print a <code>columns</code> list with only 4 names — they are independent illustrations, so don't try to match them.",
                "Output of <code>df.columns</code> depends on your pandas version: older versions print <code>dtype='object'</code>; <strong>pandas 3.x</strong> prints <code>dtype='str'</code> (text columns now use a dedicated string type by default).",
                "<code>df[['name', 'amount']]</code> (a <strong>list</strong> inside the brackets) returns a <strong>DataFrame</strong> with those columns; <code>df['name']</code> returns a <strong>Series</strong>.",
              ],
            },
            {
              t: 'p',
              h: '➕ <strong>More inspection tools</strong>',
            },
            {
              t: 'table',
              head: ['Tool', 'Purpose'],
              rows: [
                ['<code>df.info()</code>', 'Columns, dtypes, non-null counts, memory use'],
                ['<code>df.dtypes</code>', 'Data type of each column'],
                ['<code>df.describe()</code>', 'Summary statistics for numeric columns'],
                ['<code>len(df)</code>', 'Number of rows'],
                ['<code>df.isna().sum()</code>', 'Missing values per column'],
              ],
            },
            {
              t: 'p',
              h: "➕ <strong>Useful <code>read_csv</code> options:</strong> <code>usecols=[...]</code> (only some columns), <code>dtype={...}</code>, <code>nrows=100</code> (sample), <code>sep=';'</code>, <code>parse_dates=[...]</code>, <code>na_values=[...]</code>, <code>chunksize=N</code> (Day 28).",
            },
          ],
          num: '27.2',
        },
        {
          title: 'Filtering rows — boolean masks',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "active_customers = df[df['status'] == 'ACTIVE']\nhigh_value       = df[df['amount'] > 1000]",
            },
            {
              t: 'ul',
              items: [
                "<code>df['status'] == 'ACTIVE'</code> produces a <strong>boolean mask</strong> — a Series of <code>True</code>/<code>False</code>, one per row.",
                '<code>df[mask]</code> keeps only the rows where the mask is <code>True</code>.',
                'This is the pandas equivalent of SQL <code>WHERE</code>.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Multiple conditions</strong> use <code>&amp;</code> (and), <code>|</code> (or), <code>~</code> (not), each condition in <strong>parentheses</strong>:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "active_de = df[(df['status'] == 'ACTIVE') & (df['dept'] == 'DE')]",
            },
            {
              t: 'p',
              h: "✅ <strong>Why <code>&amp;</code> and not <code>and</code>?</strong> <code>and</code>/<code>or</code> need a <em>single</em> True/False, but a mask has one value per row, so pandas raises <code>ValueError: The truth value of a Series is ambiguous...</code>. The operators <code>&amp;</code>, <code>|</code>, <code>~</code> work <strong>element by element</strong>. Parentheses are required because <code>&amp;</code> binds tighter than <code>==</code>, so <code>df['a'] == 1 &amp; df['b'] == 2</code> is parsed wrongly and fails.",
              k: 'clar',
            },
            {
              t: 'p',
              h: '<strong><code>isin()</code></strong> — match any value from a list:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "selected = df[df['dept'].isin(['DE', 'DS'])]",
            },
            {
              t: 'p',
              h: '<strong>Counting results:</strong> <code>len(active_de)</code> or <code>active_de.shape[0]</code>.',
            },
          ],
          num: '27.3',
        },
        {
          title: 'Writing a CSV',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "active_customers.to_csv('active_customers.csv', index=False)",
            },
            {
              t: 'p',
              h: '<code>index=False</code> stops pandas writing its row index as an extra unnamed column.',
            },
            {
              t: 'p',
              h: '<strong>Mini ETL:</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "df = pd.read_csv('customers.csv')\nactive_customers = df[df['status'] == 'ACTIVE']\nactive_customers.to_csv('active_customers.csv', index=False)\nprint('Active customers file created')",
            },
          ],
          num: '27.4',
        },
        {
          title: 'Supplementary lesson — creating DataFrames, counting and grouping',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "import pandas as pd\n\ndata = [\n    {'id': 1, 'name': 'Alice', 'dept': 'DE', 'salary': 95000,  'status': 'ACTIVE'},\n    {'id': 2, 'name': 'Bob',   'dept': 'DS', 'salary': 88000,  'status': 'ACTIVE'},\n    {'id': 3, 'name': 'Carol', 'dept': 'DE', 'salary': 102000, 'status': 'ACTIVE'},\n    {'id': 4, 'name': 'Dave',  'dept': 'DS', 'salary': 91000,  'status': 'INACTIVE'},\n    {'id': 5, 'name': 'Eve',   'dept': 'DE', 'salary': 97000,  'status': 'ACTIVE'}\n]\ndf = pd.DataFrame(data)          # from a list of dictionaries\nprint(df.shape)                  # (5, 5)",
            },
            {
              t: 'p',
              h: '<strong>Filters (results verified)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "df[df['dept'] == 'DE']                                          # Alice, Carol, Eve\nactive_de = df[(df['dept'] == 'DE') & (df['status'] == 'ACTIVE')]\nprint(f'Active DE staff: {len(active_de)}')                     # Active DE staff: 3\ndf[df['salary'] > 95000]                                        # Carol (102000), Eve (97000)\ndf[df['dept'].isin(['DE', 'DS'])]                               # all 5 rows",
            },
            {
              t: 'p',
              h: '<strong><code>value_counts()</code></strong> — how many times each distinct value appears (sorted by count, highest first):',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(df['dept'].value_counts())",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'dept\nDE    3\nDS    2\nName: count, dtype: int64',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(df['status'].value_counts())",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'status\nACTIVE      4\nINACTIVE    1\nName: count, dtype: int64',
            },
            {
              t: 'p',
              h: '(The lesson shows only the first two lines of each result; pandas also prints the <code>Name:</code>/<code>dtype:</code> footer.)',
            },
            {
              t: 'p',
              h: '<strong><code>groupby()</code></strong> — split rows into groups, apply an aggregation, combine the results:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(df.groupby('dept')['id'].count())",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'dept\nDE    3\nDS    2\nName: id, dtype: int64',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(df.groupby('dept')['salary'].mean())",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'dept\nDE    98000.0\nDS    89500.0\nName: salary, dtype: float64',
            },
            {
              t: 'p',
              h: '➕ <strong>More <code>groupby</code> forms</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "df.groupby('dept')['salary'].agg(['count', 'mean', 'max'])        # several aggregations at once\ndf.groupby('dept').agg(avg_salary=('salary', 'mean'), n=('id', 'count')).reset_index()   # named outputs",
            },
            {
              t: 'ul',
              items: [
                '<code>count()</code> counts <strong>non-null</strong> values; <code>size()</code> counts <strong>all rows</strong> in each group (including rows with missing values).',
                'Aggregates: <code>sum</code>, <code>mean</code>, <code>min</code>, <code>max</code>, <code>count</code>, <code>nunique</code>, <code>median</code>, <code>std</code>.',
                '<code>reset_index()</code> turns the group labels back into a normal column.',
              ],
            },
          ],
          num: '27.5',
        },
        {
          title: 'SQL ↔ pandas mapping',
          blocks: [
            {
              t: 'table',
              head: ['SQL', 'pandas'],
              rows: [
                ["<code>WHERE status = 'ACTIVE'</code>", "<code>df[df['status'] == 'ACTIVE']</code>"],
                ['<code>WHERE a AND b</code>', '<code>df[(cond_a) &amp; (cond_b)]</code>'],
                ["<code>WHERE dept IN ('DE','DS')</code>", "<code>df[df['dept'].isin([...])]</code>"],
                [
                  '<code>SELECT dept, COUNT(*) ... GROUP BY dept</code>',
                  "<code>df['dept'].value_counts()</code> / <code>df.groupby('dept').size()</code>",
                ],
                [
                  '<code>GROUP BY dept</code> with <code>AVG(salary)</code>',
                  "<code>df.groupby('dept')['salary'].mean()</code>",
                ],
                [
                  '<code>ORDER BY</code> / <code>LIMIT</code>',
                  '<code>sort_values()</code> / <code>head()</code> (Day 28)',
                ],
                ['<code>JOIN</code>', '<code>pd.merge()</code> (Day 28)'],
                ['<code>COALESCE(col, x)</code>', '<code>fillna(x)</code> (Day 28)'],
              ],
            },
          ],
          num: '27.6',
        },
        {
          title: 'Memory note',
          blocks: [
            {
              t: 'p',
              h: 'pandas loads the whole DataFrame into memory — fine for small/medium data. For very large files use pandas <strong>chunking</strong> (Day 28), PySpark, AWS Glue, or push the work into a database/warehouse.',
            },
          ],
          num: '27.7',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong>',
            },
            {
              t: 'ul',
              items: [
                "<code>df[df['col'] == 'value']</code> builds a boolean mask and keeps only the rows where it is <code>True</code>.",
                'A <strong>boolean mask</strong> is a True/False Series (same length as the DataFrame) used to select rows.',
                '<code>&amp;</code>/<code>|</code>/<code>~</code> work element-wise on Series; <code>and</code>/<code>or</code>/<code>not</code> need one truth value and raise an error.',
                '<code>value_counts()</code> counts how often each distinct value of <strong>one column</strong> appears; <code>groupby()</code> is the general split–apply–combine tool that can compute <strong>any aggregate</strong> (sum, mean, count, …) on other columns per group.',
                '<em><code>groupby</code> example:</em> total rows processed per Glue job, error count per source system, daily revenue per region.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Employees</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import pandas as pd\n\ndf = pd.DataFrame([\n    {'id': 1, 'name': 'Alice', 'dept': 'DE', 'salary': 95000,  'status': 'ACTIVE'},\n    {'id': 2, 'name': 'Bob',   'dept': 'DS', 'salary': 88000,  'status': 'ACTIVE'},\n    {'id': 3, 'name': 'Carol', 'dept': 'ML', 'salary': 102000, 'status': 'ACTIVE'},\n    {'id': 4, 'name': 'Dave',  'dept': 'DS', 'salary': 91000,  'status': 'INACTIVE'},\n    {'id': 5, 'name': 'Eve',   'dept': 'DE', 'salary': 97000,  'status': 'ACTIVE'}\n])\n\nprint(\"Full DataFrame:\");                 print(df)\nprint(\"\\nACTIVE employees:\");              print(df[df['status'] == 'ACTIVE'])\nprint(\"\\nAverage salary by dept:\");        print(df.groupby('dept')['salary'].mean())\nprint(\"\\nEmployees per dept:\");            print(df['dept'].value_counts())\nprint(\"\\nSalary > 90000 AND ACTIVE:\");     print(df[(df['salary'] > 90000) & (df['status'] == 'ACTIVE')])",
            },
            {
              t: 'p',
              h: 'Outputs:',
            },
            {
              t: 'code',
              lang: 'text',
              code: '   id   name dept  salary    status\n0   1  Alice   DE   95000    ACTIVE\n1   2    Bob   DS   88000    ACTIVE\n2   3  Carol   ML  102000    ACTIVE\n3   4   Dave   DS   91000  INACTIVE\n4   5    Eve   DE   97000    ACTIVE\n\nACTIVE employees: Alice, Bob, Carol, Eve (rows 0, 1, 2, 4)\n\ndept\nDE     96000.0\nDS     89500.0\nML    102000.0\nName: salary, dtype: float64\n\ndept\nDE    2\nDS    2\nML    1\nName: count, dtype: int64\n\nSalary > 90000 AND ACTIVE:\n   id   name dept  salary  status\n0   1  Alice   DE   95000  ACTIVE\n2   3  Carol   ML  102000  ACTIVE\n4   5    Eve   DE   97000  ACTIVE',
            },
            {
              t: 'p',
              h: '(Dave earns 91000 but is INACTIVE; Bob is ACTIVE but earns 88000 — neither passes both conditions.)',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Orders (sample data and results)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "orders = pd.DataFrame([\n    (1, 101, 'North', 'Laptop',  1200.0, 'COMPLETED'),\n    (2, 102, 'South', 'Phone',    800.0, 'COMPLETED'),\n    (3, 103, 'North', 'Tablet',   450.0, 'CANCELLED'),\n    (4, 104, 'East',  'Laptop',  1500.0, 'COMPLETED'),\n    (5, 105, 'South', 'Monitor',  300.0, 'COMPLETED'),\n    (6, 106, 'East',  'Phone',    700.0, 'PENDING'),\n    (7, 107, 'North', 'Monitor',  350.0, 'COMPLETED'),\n    (8, 108, 'East',  'Tablet',   500.0, 'COMPLETED'),\n    (9, 109, 'South', 'Laptop',  1100.0, 'COMPLETED'),\n    (10, 110, 'North', 'Phone',   650.0, 'COMPLETED'),\n], columns=['order_id', 'customer_id', 'region', 'product', 'amount', 'status'])\n\nprint(orders['region'].value_counts())                        # 1. orders per region\n\ndone = orders[orders['status'] == 'COMPLETED']                # filter FIRST\nprint(done.groupby('region')['amount'].sum())                 # 2. revenue per region\navg = done.groupby('region')['amount'].mean()\nprint(avg)                                                    # 3. average order value\nprint(avg.idxmax(), avg.max())                                # 4. best region",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'region                      region                      region\nNorth    4                  East     2000.0             East     1000.000000\nSouth    3                  North    2200.0             North     733.333333\nEast     3                  South    2200.0             South     733.333333\n(orders per region)         (revenue, COMPLETED)        (average order value)\n\nEast 1000.0                 ← region with the highest average order value',
            },
            {
              t: 'p',
              h: "<em>groupby vs SQL GROUP BY:</em> both split rows into groups by a column and compute an aggregate per group — <code>df.groupby('region')['amount'].sum()</code> is <code>SELECT region, SUM(amount) FROM orders GROUP BY region</code>. Filtering before grouping mirrors <code>WHERE</code>, count/sum/mean mirror <code>COUNT/SUM/AVG</code>, and you can group by several columns just like <code>GROUP BY region, product</code>. Anyone who knows SQL can transfer that thinking directly to pandas.",
            },
            {
              t: 'p',
              h: "⚠️ <strong>pandas 3 note ➕:</strong> In pandas 3.0, <strong>Copy-on-Write</strong> is the default. A filtered DataFrame behaves as an independent copy, and <em>chained assignment</em> like <code>df[df['x'] &gt; 1]['y'] = 0</code> <strong>does not modify <code>df</code></strong> (pandas emits a <code>ChainedAssignmentError</code> warning). To update rows in place use <code>.loc</code>: <code>df.loc[df['x'] &gt; 1, 'y'] = 0</code>.",
              k: 'warn',
            },
          ],
          num: '27.8',
          sol: true,
        },
      ],
      takeaways: [
        'DataFrame = table; Series = column. <code>read_csv</code>, <code>head</code>, <code>shape</code>, <code>columns</code>, <code>info</code>.',
        'Filter with boolean masks; use <code>&amp;</code>, <code>|</code>, <code>~</code> with parentheses; <code>isin()</code> for lists.',
        "<code>value_counts()</code> counts one column's values; <code>groupby()</code> aggregates; <code>to_csv(index=False)</code> writes output.",
        'pandas holds everything in memory.',
      ],
    },
    {
      day: 28,
      title: 'Day 28 — Chunked Processing, Missing Data, Sorting and Joins',
      question: 'How do I process files bigger than memory, clean data, sort and join?',
      sections: [
        {
          title: 'Part A — Memory-efficient processing with chunks',
          blocks: [],
          divider: true,
        },
        {
          title: 'The problem',
          blocks: [
            {
              t: 'p',
              h: "<code>pd.read_csv('large_file.csv')</code> loads the <strong>entire</strong> file into memory. If the file is bigger than available RAM (large CSVs, database exports, logs, flat files, data in Glue <strong>Python shell</strong> jobs), the process can crash with <code>MemoryError</code>.",
            },
          ],
          num: '28.1',
        },
        {
          title: 'The solution — <code>chunksize</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "import pandas as pd\n\ntotal_active = 0\n\nfor chunk in pd.read_csv('large_file.csv', chunksize=10000):\n    active_rows = chunk[chunk['status'] == 'ACTIVE']\n    total_active += len(active_rows)\n    print(f'Chunk processed: {len(chunk)} rows, {len(active_rows)} active')\n\nprint(f'Total active rows: {total_active}')",
            },
            {
              t: 'ul',
              items: [
                'With <code>chunksize=N</code>, <code>read_csv</code> returns a <strong>reader (iterator)</strong> (<code>TextFileReader</code>) that yields DataFrames of up to <strong>N rows</strong> each. Only one chunk (plus your running results) needs to be in memory at a time.',
                '➕ Chunks keep their position in the original numbering: for chunks of 4 rows from 10 rows, the indexes are <code>[0..3]</code>, <code>[4..7]</code>, <code>[8, 9]</code>; the last chunk is smaller.',
                '➕ Related memory savers: <code>usecols=[...]</code> (read only needed columns), <code>dtype={...}</code> (smaller types like <code>int32</code>, <code>category</code>), filtering early, and columnar formats such as Parquet.',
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
                '"Memory holds only one chunk" is true for the <em>input</em>; your <strong>accumulators/results</strong> still use memory.',
                "Some results can't be computed from chunk results naively: the <strong>average of chunk averages is not the overall average</strong> unless chunks are equal-sized. Carry <strong>sum and count</strong> instead and divide at the end. Group-wise results can be combined (<code>sum</code> of per-chunk sums by key). <strong>Global</strong> operations such as full-file de-duplication, sorting or joins need more care (extra state, a database, or Spark).",
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "tot, cnt = 0, 0\nfor chunk in pd.read_csv('test.csv', chunksize=7):\n    tot += chunk['amount'].sum()\n    cnt += len(chunk)\noverall_mean = tot / cnt",
            },
          ],
          num: '28.2',
        },
        {
          title: 'Chunk → transform → write pattern',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "import pandas as pd\n\nreader = pd.read_csv('source.csv', chunksize=50000)\nfirst_chunk = True\n\nfor i, chunk in enumerate(reader, start=1):\n    chunk['amount'] = chunk['amount'].round(2)\n    chunk = chunk[chunk['status'] != 'DELETED']\n\n    mode = 'w' if first_chunk else 'a'\n    chunk.to_csv('output.csv', mode=mode, header=first_chunk, index=False)\n    first_chunk = False\n\n    print(f'Chunk {i} written: {len(chunk)} rows')",
            },
            {
              t: 'ul',
              items: [
                "<strong>First chunk:</strong> mode <code>'w'</code> (create/overwrite) <strong>with the header</strong>. <strong>Later chunks:</strong> mode <code>'a'</code> (append) <strong>without</strong> the header — otherwise the column names would be repeated in the middle of the file.",
                "➕ Because the first write uses <code>'w'</code> even if the filtered chunk is empty, the <strong>header is still written</strong> and any old <code>output.csv</code> from a previous run is replaced.",
              ],
            },
          ],
          num: '28.3',
        },
        {
          title: 'Choosing a chunk size',
          blocks: [
            {
              t: 'p',
              h: "The lesson's rules of thumb (10,000 rows for small machines, 50,000 for moderate files, 100,000 with plenty of memory) are <strong>starting points only</strong> — the right size depends on the number and width of columns, data types and available memory. If memory is high → reduce the chunk size; if processing is slow and memory is fine → increase it.",
            },
          ],
          num: '28.4',
        },
        {
          title: 'pandas chunks vs Spark partitions',
          blocks: [
            {
              t: 'table',
              head: ['pandas <code>chunksize</code>', 'Spark partitions'],
              rows: [
                [
                  'Processed <strong>sequentially</strong> on one machine',
                  'Processed <strong>in parallel</strong> across workers/executors',
                ],
                ['Memory holds one chunk at a time', 'Each worker holds the partitions it is processing'],
                ['Good for medium-large local files', 'Good for large distributed datasets'],
              ],
            },
            {
              t: 'p',
              h: 'Same core idea — <strong>break big data into manageable pieces</strong> — but Spark adds parallelism, distribution and fault tolerance (and lazy evaluation).',
            },
          ],
          num: '28.5',
        },
        {
          title: 'Interview answer: "How do you process a file too large for memory?"',
          blocks: [
            {
              t: 'p',
              h: "Don't read it all at once → use <code>chunksize</code> (or read line by line) → process one chunk at a time → write results incrementally → for very large data use Spark/Glue distributed processing.",
            },
          ],
          num: '28.6',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong> Chunked reading solves out-of-memory failures on files larger than RAM. Memory use drops from "the whole file" to roughly "one chunk plus results", so it stays small and fairly constant. It resembles Spark partitions because both split a big dataset into smaller pieces processed one piece at a time. The key difference: pandas chunks are processed one after another on a single machine, whereas Spark partitions are spread across many workers and processed in parallel.',
            },
            {
              t: 'p',
              h: '<strong>Q2 — <code>process_in_chunks</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def process_in_chunks(data, chunk_size):\n    for n, i in enumerate(range(0, len(data), chunk_size), start=1):\n        chunk = data[i:i + chunk_size]\n        count = len(chunk)\n        total = sum(chunk)\n        print(f'Chunk {n}: count={count}, sum={total}, avg={total / count:.2f}')\n\nprocess_in_chunks(list(range(1, 21)), 5)",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Chunk 1: count=5, sum=15, avg=3.00\nChunk 2: count=5, sum=40, avg=8.00\nChunk 3: count=5, sum=65, avg=13.00\nChunk 4: count=5, sum=90, avg=18.00',
            },
            {
              t: 'p',
              h: '(Slicing handles a smaller last chunk automatically: <code>list(range(1, 8))</code> with size 3 gives chunks of 3, 3 and 1.)',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Chunked read–transform–write pipeline</strong>',
            },
            {
              t: 'p',
              h: 'Create <code>test.csv</code> (20 rows, columns <code>id,name,amount,status</code>), e.g.:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import pandas as pd\n\nrows = [(i, f'cust{i}', round(i * 12.3456, 4), 'ACTIVE' if i % 3 else 'DELETED')\n        for i in range(1, 21)]\npd.DataFrame(rows, columns=['id', 'name', 'amount', 'status']).to_csv('test.csv', index=False)",
            },
            {
              t: 'p',
              h: 'Pipeline:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "first_chunk = True\n\nfor n, chunk in enumerate(pd.read_csv('test.csv', chunksize=5), start=1):\n    chunk = chunk[chunk['amount'] > 100].copy()          # keep amount > 100\n    chunk['amount'] = chunk['amount'].round(2)           # round to 2 decimals\n\n    chunk.to_csv('output.csv',\n                 mode='w' if first_chunk else 'a',       # write first, append later\n                 header=first_chunk,                     # header only once\n                 index=False)\n    first_chunk = False\n    print(f'Chunk {n}: {len(chunk)} rows written')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Chunk 1: 0 rows written\nChunk 2: 2 rows written\nChunk 3: 5 rows written\nChunk 4: 5 rows written',
            },
            {
              t: 'p',
              h: '<code>output.csv</code> begins with the header <code>id,name,amount,status</code>, then rows for ids 9–20 (for example <code>9,cust9,111.11,DELETED</code>, <code>10,cust10,123.46,ACTIVE</code>). Notice chunk 1 has <strong>0</strong> rows after filtering but is still the one that writes the header.',
            },
            {
              t: 'p',
              h: '<em>Why this avoids memory problems:</em> at any moment only 5 input rows (one chunk) and its filtered copy are in memory instead of the whole file; results are written to disk immediately and then released; so memory stays small and roughly constant however large the input grows, while the output file is still complete.',
            },
          ],
          num: '28.7',
          sol: true,
        },
        {
          title: 'Part B — Supplementary: missing data, sorting and <code>merge()</code>',
          blocks: [],
          divider: true,
        },
        {
          title: 'Missing data: <code>fillna()</code> and <code>dropna()</code>',
          blocks: [
            {
              t: 'p',
              h: 'pandas usually represents missing values as <strong><code>NaN</code></strong> (also <code>None</code>, <code>pd.NA</code>, <code>NaT</code> for dates). A numeric column that contains <code>None</code> becomes <strong>float</strong> (<code>95000</code> → <code>95000.0</code>).',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import pandas as pd\n\ndata = [\n    {'id': 1, 'name': 'Alice', 'salary': 95000, 'dept': 'DE'},\n    {'id': 2, 'name': 'Bob',   'salary': None,  'dept': 'DS'},\n    {'id': 3, 'name': None,    'salary': 88000, 'dept': 'DE'},\n    {'id': 4, 'name': 'Dave',  'salary': 91000, 'dept': None},\n]\ndf = pd.DataFrame(data)\nprint(df)",
            },
            {
              t: 'code',
              lang: 'text',
              code: '   id   name   salary dept\n0   1  Alice  95000.0   DE\n1   2    Bob      NaN   DS\n2   3    NaN  88000.0   DE\n3   4   Dave  91000.0  NaN',
            },
            {
              t: 'p',
              h: '(Missing text shows as <code>NaN</code> in pandas 3; older versions may print <code>None</code>.)',
            },
            {
              t: 'table',
              head: ['Tool', 'What it does'],
              rows: [
                [
                  '<code>df.isna()</code> / <code>df.isna().sum()</code>',
                  'Find missing values / count per column',
                ],
                ["<code>df['col'].fillna(value)</code>", '<strong>Replace</strong> missing values'],
                [
                  '<code>df.dropna()</code>',
                  '<strong>Remove rows</strong> with <strong>any</strong> missing value',
                ],
                [
                  "<code>df.dropna(subset=['name', 'salary'])</code>",
                  'Remove rows only if those columns are missing',
                ],
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "df['salary'] = df['salary'].fillna(0)          # fixed value\ndf['name'] = df['name'].fillna('Unknown')\ndf['dept'] = df['dept'].fillna('Unknown')\n\nclean_df = df.dropna()                          # drop rows with ANY missing value\nclean_df = df.dropna(subset=['name', 'salary']) # drop only when these are missing",
            },
            {
              t: 'ul',
              items: [
                "✅ <strong><code>fillna()</code> and <code>dropna()</code> return a new object</strong> — they don't change <code>df</code> unless you assign the result back (<code>df['salary'] = df['salary'].fillna(0)</code>). The same applies in the Day 30 cheat sheet.",
                "<strong>When to <code>fillna</code>:</strong> keep the row and give the missing value a sensible default (e.g. <code>'Unknown'</code> for a category, an average/median for a numeric field, <code>0</code> only if zero is truly meaningful).",
                "<strong>When to <code>dropna</code>:</strong> a row is useless without a key field (e.g. missing ID or amount) and shouldn't be loaded.",
                "⚠️ <code>fillna(0)</code> on salary <strong>distorts averages</strong>; the assignment therefore fills with the <strong>mean</strong>: <code>df['salary'].fillna(df['salary'].mean())</code>. As the lesson says: don't blindly fill or drop — understand what \"missing\" means for the business (not recorded vs not applicable vs zero).",
              ],
            },
          ],
          num: '28.8',
        },
        {
          title: 'Sorting: <code>sort_values()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "employees = pd.DataFrame([\n    {'name': 'Alice', 'dept': 'DE', 'salary': 95000},\n    {'name': 'Bob',   'dept': 'DS', 'salary': 88000},\n    {'name': 'Carol', 'dept': 'DE', 'salary': 102000},\n    {'name': 'Dave',  'dept': 'DS', 'salary': 91000},\n])\n\nemployees.sort_values('salary')                          # ascending: Bob, Dave, Alice, Carol\nemployees.sort_values('salary', ascending=False)         # descending: Carol, Alice, Dave, Bob\nemployees.sort_values('salary', ascending=False).head(2) # TOP 2: Carol (102000), Alice (95000)\n\navg = employees.groupby('dept')['salary'].mean()         # DE 98500.0, DS 89500.0\navg.sort_values(ascending=False)                         # sort aggregated results (a Series)",
            },
            {
              t: 'p',
              h: "➕ <code>sort_values(['dept', 'salary'], ascending=[True, False])</code> sorts by several columns; <code>nlargest(2, 'salary')</code> / <code>nsmallest()</code> are shortcuts for \"top N\"; missing values go <strong>last</strong> by default (<code>na_position='last'</code>); add <code>.reset_index(drop=True)</code> for a fresh 0..n−1 index. Sorting is the pandas version of <code>ORDER BY</code>; <code>head(n)</code> is <code>LIMIT n</code>.",
            },
          ],
          num: '28.9',
        },
        {
          title: 'Joining: <code>pd.merge()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "employees = pd.DataFrame([\n    {'emp_id': 1, 'name': 'Alice', 'dept_id': 10},\n    {'emp_id': 2, 'name': 'Bob',   'dept_id': 20},\n    {'emp_id': 3, 'name': 'Carol', 'dept_id': 10},\n])\ndepartments = pd.DataFrame([\n    {'dept_id': 10, 'dept_name': 'Data Engineering'},\n    {'dept_id': 20, 'dept_name': 'Data Science'},\n    {'dept_id': 30, 'dept_name': 'ML Engineering'},\n])\n\ninner = pd.merge(employees, departments, on='dept_id', how='inner')\nleft  = pd.merge(employees, departments, on='dept_id', how='left')",
            },
            {
              t: 'table',
              head: ['<code>how=</code>', 'Keeps'],
              rows: [
                [
                  "<code>'inner'</code> (default)",
                  'Only keys that exist in <strong>both</strong> DataFrames',
                ],
                [
                  "<code>'left'</code>",
                  '<strong>All</strong> rows of the left DataFrame; unmatched right columns become <code>NaN</code>',
                ],
                ["<code>'right'</code>", 'All rows of the right DataFrame'],
                ["<code>'outer'</code>", 'All rows from both'],
              ],
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification:</strong> in the lesson's example, <code>inner</code> and <code>left</code> produce <strong>identical</strong> results (verified) because <strong>every employee matches a department</strong>. Department 30 exists only in <code>departments</code>, which is the <em>right</em> table, so a left join doesn't show it. To see the difference you need an unmatched <strong>left</strong> row:",
              k: 'clar',
            },
            {
              t: 'code',
              lang: 'python',
              code: "emp2 = pd.concat([employees, pd.DataFrame([{'emp_id': 4, 'name': 'Dan', 'dept_id': 40}])],\n                 ignore_index=True)\n\npd.merge(emp2, departments, on='dept_id', how='left')",
            },
            {
              t: 'code',
              lang: 'text',
              code: '   emp_id   name  dept_id         dept_name\n0       1  Alice       10  Data Engineering\n1       2    Bob       20      Data Science\n2       3  Carol       10  Data Engineering\n3       4    Dan       40               NaN      ← kept, but no department match',
            },
            {
              t: 'p',
              h: "<code>how='inner'</code> would <strong>drop Dan</strong>. <code>how='outer'</code> additionally keeps department 30 (with <code>NaN</code> employee columns).",
            },
            {
              t: 'p',
              h: '➕ <strong>More merge facts</strong>',
            },
            {
              t: 'ul',
              items: [
                "Different key names: <code>left_on='dept_id', right_on='id'</code>. Several keys: <code>on=['a', 'b']</code>.",
                "If the key is <strong>duplicated</strong> on both sides, rows multiply (many-to-many). Use <code>validate='one_to_one'</code> / <code>'many_to_one'</code> to catch surprises, and <code>indicator=True</code> to add a <code>_merge</code> column (<code>both</code> / <code>left_only</code> / <code>right_only</code>) — handy for reconciliation.",
                'Overlapping non-key column names get suffixes (<code>_x</code>, <code>_y</code>; customise with <code>suffixes=</code>).',
                'Joins are the pandas equivalent of SQL <code>JOIN</code>.',
              ],
            },
          ],
          num: '28.10',
        },
        {
          title: 'Assignment worked solutions (Part B)',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong>',
            },
            {
              t: 'ul',
              items: [
                '<code>fillna()</code> <strong>replaces</strong> missing values; <code>dropna()</code> <strong>removes</strong> rows (or columns) containing them.',
                "<em><code>fillna</code> in a pipeline:</em> fill missing category/country codes with <code>'Unknown'</code>, missing quantities with a business-approved default, missing numeric measures with a mean/median when statistically acceptable.",
                '<em><code>dropna</code> in a pipeline:</em> remove records missing a mandatory key (e.g. <code>order_id</code>, <code>amount</code>) or send them to a reject table.',
                '<code>sort_values()</code> sorts rows by one or more columns (<code>ascending=False</code> for descending).',
                '<em>Inner vs left join:</em> inner keeps only rows with a match on both sides; left keeps <strong>all</strong> left rows even without a match (right columns become <code>NaN</code>).',
                '<em>Left join example:</em> all orders joined to customers — keep every order even if the customer record is missing, so the unmatched orders can be investigated instead of silently disappearing.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Employees with missing data</strong> (using the 4-row sample above; a 5-row DataFrame works identically)',
            },
            {
              t: 'code',
              lang: 'python',
              code: "filled = df.copy()                                                # df = DataFrame with missing values\nfilled['salary'] = filled['salary'].fillna(filled['salary'].mean())\nfilled['name'] = filled['name'].fillna('Unknown')\nfilled['dept'] = filled['dept'].fillna('Unknown')\nprint(filled)",
            },
            {
              t: 'code',
              lang: 'text',
              code: '   id     name        salary     dept\n0   1    Alice  95000.000000       DE\n1   2      Bob  91333.333333       DS\n2   3  Unknown  88000.000000       DE\n3   4     Dave  91000.000000  Unknown',
            },
            {
              t: 'p',
              h: '(Mean of the three known salaries = 91333.33.)',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(filled.sort_values('salary', ascending=False).head(3))      # top 3 salaries: Alice, Bob, Dave\nprint(df.dropna(subset=['name', 'salary']))                        # rows 0 (Alice) and 3 (Dave) remain",
            },
            {
              t: 'p',
              h: '<code>dropna()</code> with no arguments would keep only Alice (row 0), because every other row is missing <em>something</em>.',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Merge + filter + groupby + sort</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "orders = pd.DataFrame([\n    (1, 101, 250.0, 'COMPLETED'), (2, 102, 100.0, 'COMPLETED'),\n    (3, 101,  75.5, 'CANCELLED'), (4, 103, 300.0, 'COMPLETED'),\n    (5, 102,  50.0, 'COMPLETED'), (6, 999,  80.0, 'COMPLETED'),\n    (7, 103, 120.0, 'PENDING'),   (8, 101,  60.0, 'COMPLETED'),\n], columns=['order_id', 'customer_id', 'amount', 'status'])\n\ncustomers = pd.DataFrame([\n    (101, 'Alice', 'North'), (102, 'Bob', 'South'), (103, 'Carol', 'East'),\n], columns=['customer_id', 'name', 'region'])\n\nmerged = pd.merge(orders, customers, on='customer_id', how='left')      # 1. left join\ncompleted = merged[merged['status'] == 'COMPLETED']                      # 2. filter\nspend = completed.groupby('name')['amount'].sum()                        # 3. total spend per customer\nspend = spend.sort_values(ascending=False)                               # 4. sort descending\nprint(spend.reset_index(name='total_spend'))                             # 5. print",
            },
            {
              t: 'code',
              lang: 'text',
              code: '    name  total_spend\n0  Alice        310.0\n1  Carol        300.0\n2    Bob        150.0',
            },
            {
              t: 'p',
              h: "⚠️ <strong>Hidden trap:</strong> order 6 belongs to customer <code>999</code>, who is <strong>not</strong> in <code>customers</code>. The left join keeps the order (name = <code>NaN</code>), but <code>groupby</code> <strong>drops <code>NaN</code> group keys by default</strong>, so its 80.0 silently vanishes from the totals. Use <code>groupby('name', dropna=False)</code> to see it as its own <code>NaN</code> group, or inspect unmatched rows with <code>merged[merged['name'].isna()]</code> / <code>indicator=True</code>.",
              k: 'warn',
            },
            {
              t: 'p',
              h: '<em>Why this pattern is common:</em> real data lives in several tables (facts like orders and dimensions like customers); pipelines join them to enrich records, filter to the relevant subset, aggregate to business metrics, and sort for reports — essentially <code>JOIN → WHERE → GROUP BY → ORDER BY</code>, the backbone of reporting and warehouse work.',
            },
          ],
          num: '28.11',
          sol: true,
        },
      ],
      takeaways: [
        "<code>read_csv(..., chunksize=N)</code> → iterate chunks; accumulate sums/counts (not averages of averages); write with <code>'w'</code> + header first, then <code>'a'</code> without header.",
        'Chunks ≈ Spark partitions conceptually; Spark adds parallelism.',
        '<code>fillna</code>/<code>dropna</code> (return new objects), <code>sort_values</code> (+ <code>head</code> for top-N), <code>merge</code> (<code>inner</code>/<code>left</code>/<code>right</code>/<code>outer</code>).',
        'Beware <code>NaN</code> group keys disappearing in <code>groupby</code>, and unmatched rows after joins.',
      ],
    },
    {
      day: 29,
      title: 'Day 29 — Your First ETL Pipeline',
      question: 'How do Extract → Transform → Load fit together in pure Python?',
      sections: [
        {
          title: 'ETL',
          blocks: [
            {
              t: 'p',
              h: '<strong>ETL = Extract → Transform → Load</strong>',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Raw data → Extract → Transform → Load → Clean output',
            },
            {
              t: 'table',
              head: ['Stage', 'What happens', 'Typical Python tools'],
              rows: [
                [
                  '<strong>Extract</strong>',
                  'Read data from a source (files, APIs, databases, S3)',
                  '<code>open()</code>, <code>csv</code>, <code>json</code>, <code>pandas.read_csv</code>, <code>requests</code>, <code>boto3</code>',
                ],
                [
                  '<strong>Transform</strong>',
                  'Clean, validate, standardise, enrich; separate good and bad records',
                  'strings, lists/dicts, loops, conditions, comprehensions, <code>datetime</code>, pandas',
                ],
                [
                  '<strong>Load</strong>',
                  'Write to a destination (file, database, warehouse, S3)',
                  "<code>open(..., 'w')</code>, <code>to_csv</code>, database drivers, <code>boto3</code>",
                ],
              ],
            },
            {
              t: 'p',
              h: 'Every tool — AWS Glue, Spark, Databricks, Airflow, Informatica, DataStage — implements this pattern; only the technology changes.',
            },
          ],
          num: '29.1',
        },
        {
          title: "The lesson's pipeline",
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "from datetime import datetime\n\ndef extract(source_records):\n    print(f'Extracting {len(source_records)} records...')\n    return source_records\n\ndef transform(records):\n    transformed = []\n    rejected = []\n\n    for r in records:\n        if not r.get('email'):\n            rejected.append(r)\n            continue\n        if not r.get('name'):\n            rejected.append(r)\n            continue\n\n        clean = {\n            'id':           r['id'],\n            'name':         r['name'].strip().title(),\n            'email':        r['email'].strip().lower(),\n            'status':       r.get('status', 'ACTIVE'),\n            'processed_at': datetime.now().isoformat()\n        }\n        transformed.append(clean)\n\n    print(f'Transformed: {len(transformed)} valid, {len(rejected)} rejected')\n    return transformed, rejected\n\ndef load(records, output):\n    for record in records:\n        output.append(record)\n    print(f'Loaded {len(records)} records')\n    return output",
            },
            {
              t: 'p',
              h: 'Run:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "raw = [\n    {'id': 1, 'name': '  alice smith  ', 'email': 'ALICE@CO.COM'},\n    {'id': 2, 'name': 'Bob Jones',       'email': ''},\n    {'id': 3, 'name': 'carol WHITE',     'email': 'carol@co.com'}\n]\noutput = []\n\ntry:\n    extracted = extract(raw)\n    transformed, errors = transform(extracted)\n    load(transformed, output)\nexcept Exception as e:\n    print(f'Pipeline failed: {e}')\nfinally:\n    print('Pipeline execution complete')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Extracting 3 records...\nTransformed: 2 valid, 1 rejected\nLoaded 2 records\nPipeline execution complete',
            },
            {
              t: 'p',
              h: '<strong>What transform does:</strong> rejects records with missing email or name; <code>strip()</code> removes stray spaces; <code>title()</code> standardises names; <code>lower()</code> standardises emails; adds a processing timestamp; separates valid from rejected records.',
            },
            {
              t: 'p',
              h: '<strong>Link to AWS Glue:</strong> <code>extract()</code> ≈ reading from S3/JDBC/APIs; <code>transform()</code> ≈ your PySpark transformations; <code>load()</code> ≈ writing to Redshift/S3/Iceberg/RDS. The structure is the same.',
            },
          ],
          num: '29.2',
        },
        {
          title: "✅ Clarifications — weaknesses in the lesson's code (important for real pipelines)",
          blocks: [
            {
              t: 'ol',
              items: [
                "<strong>Whitespace-only values slip through.</strong> <code>not r.get('email')</code> is <code>False</code> for <code>'   '</code> (a non-empty string), so a record with a blank-spaces email is <strong>accepted</strong>, and after <code>strip()</code> the loaded email is <code>''</code>. Strip <em>first</em>, then test: <code>python email = (r.get('email') or '').strip().lower() if not email: rejected.append(r); continue </code> (<code>or ''</code> also protects against <code>None</code>.) The same applies to <code>name</code>.",
                '<strong>Rejected records are thrown away.</strong> The lesson says bad records "are typically written to a reject file or error table", but the code ignores the <code>errors</code> list. Keep them — with the <strong>reason</strong> — so they can be investigated and re-processed.',
                "<strong>Defaults can hide problems.</strong> <code>r.get('status', 'ACTIVE')</code> invents a status for records that lack one. Decide deliberately whether a missing status should default, be rejected, or be flagged.",
                "<strong>Timestamps.</strong> <code>datetime.now()</code> gives a <em>naive local</em> time and a slightly different value per record. Prefer <strong>one UTC timestamp per run</strong>: <code>datetime.now(timezone.utc).isoformat(timespec='seconds')</code>.",
                '<strong>Swallowing exceptions.</strong> <code>except Exception as e: print(...)</code> makes the script finish normally, so a scheduler (Glue, Airflow, cron) will think the job <strong>succeeded</strong> even though it failed. In real pipelines log the error and <strong>re-raise</strong> (or exit with a non-zero status) so the failure is visible.',
                "<strong>ETL vs ELT</strong> (named in the interview section but not explained): in <strong>ETL</strong> data is transformed <em>before</em> it is loaded into the target; in <strong>ELT</strong> raw data is loaded into the warehouse/lake <strong>first</strong> and transformed <em>inside</em> it using the target's compute (SQL, dbt, Redshift, Spark). Modern cloud warehouses and lakehouses often favour ELT; ETL is common when data must be cleaned/masked before landing.",
              ],
            },
          ],
          num: '29.3',
        },
        {
          title: 'Common data-quality checks',
          blocks: [
            {
              t: 'p',
              h: 'Required columns exist · IDs not null · email/name present · amounts positive · dates valid · duplicates removed · values within expected ranges. Bad records go to a <strong>reject file/table</strong> with a reason.',
            },
          ],
          num: '29.4',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong>',
            },
            {
              t: 'ul',
              items: [
                '<strong>Extract:</strong> read raw data from the source — e.g. open a CSV with <code>csv</code>/<code>pandas</code>, parse JSON from an API, list files in S3 (<code>open</code>, <code>json</code>, <code>requests</code>, <code>boto3</code>, loops).',
                '<strong>Transform:</strong> apply Days 1–28 skills — strings (<code>strip</code>, <code>title</code>, <code>lower</code>), dictionaries and lists for records, loops and <code>if</code> conditions for validation, functions for reuse, <code>datetime</code> for timestamps, comprehensions, pandas for filtering/grouping/joining. Example: reject records with a missing email, standardise names, add <code>processed_at</code>.',
                '<strong>Load:</strong> write cleaned data to the destination — a file, S3, database or warehouse. <code>try/except/finally</code> handles failures (disk full, connection lost, permission denied): log a clear message, avoid partial loads/roll back, and always release resources (close connections/files) in <code>finally</code>.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Complete ETL script</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "from datetime import datetime, timezone\n\ndef extract():\n    return [\n        {'id': 1, 'name': '  alice smith ', 'email': 'ALICE@Example.com ', 'status': 'ACTIVE'},\n        {'id': 2, 'name': 'bob JONES',      'email': '',                   'status': 'ACTIVE'},\n        {'id': 3, 'name': 'carol white',    'email': 'Carol@Example.com',  'status': 'INACTIVE'},\n        {'id': 4, 'name': ' dave brown',    'email': None,                 'status': 'ACTIVE'},\n        {'id': 5, 'name': 'EVE ADAMS ',     'email': '  eve@example.com',  'status': 'ACTIVE'},\n    ]\n\ndef transform(records):\n    valid, rejected = [], []\n    processed_at = datetime.now(timezone.utc).isoformat(timespec='seconds')\n\n    for r in records:\n        email = (r.get('email') or '').strip().lower()\n        if not email:\n            rejected.append(r)\n            continue\n        valid.append({\n            'id': r['id'],\n            'name': r['name'].strip().title(),\n            'email': email,\n            'status': r['status'],\n            'processed_at': processed_at,\n        })\n    return valid, rejected\n\ndef load(records):\n    for record in records:\n        print(record)\n    print(f'Total records loaded: {len(records)}')\n    return len(records)\n\ntry:\n    raw = extract()\n    valid, rejected = transform(raw)\n    load(valid)\n    print(f'Rejected records: {len(rejected)}')\nexcept Exception as e:\n    print(f'Pipeline failed: {e}')\n    raise\nfinally:\n    print('Pipeline finished')",
            },
            {
              t: 'p',
              h: 'Output (the timestamp will differ on your machine):',
            },
            {
              t: 'code',
              lang: 'text',
              code: "{'id': 1, 'name': 'Alice Smith', 'email': 'alice@example.com', 'status': 'ACTIVE', 'processed_at': '2026-12-07T21:24:13+00:00'}\n{'id': 3, 'name': 'Carol White', 'email': 'carol@example.com', 'status': 'INACTIVE', 'processed_at': '2026-12-07T21:24:13+00:00'}\n{'id': 5, 'name': 'Eve Adams', 'email': 'eve@example.com', 'status': 'ACTIVE', 'processed_at': '2026-12-07T21:24:13+00:00'}\nTotal records loaded: 3\nRejected records: 2\nPipeline finished",
            },
            {
              t: 'p',
              h: '(Records 2 and 4 are rejected: empty and <code>None</code> emails.)',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Reflection (model points)</strong>',
            },
            {
              t: 'ul',
              items: [
                '<em>Same:</em> both extract from sources, apply cleaning/validation/joins/aggregations, and load to targets; both need scheduling, monitoring and error handling.',
                '<em>Different:</em> visual tools are drag-and-drop with built-in connectors and metadata repositories; Python expresses the logic as code that you version, test and review.',
                '<em>Python advantages:</em> version control (Git, diffs, code review), automation and CI/CD, unit testing, flexibility (any API, custom logic), reuse through functions/packages, dynamic behaviour via parameters, no per-seat licences, works naturally with Glue/Spark/Airflow.',
                '<em>Visual tool advantages:</em> faster onboarding for non-programmers, visual lineage and documentation, built-in connectors and monitoring, quick for standard patterns.',
                '<em>Choice:</em> use Python (and Spark/Glue) for custom, large-scale, cloud-native, highly parameterised or frequently changing pipelines; a visual tool for standard, well-supported patterns when the team is non-technical or governance/lineage tooling is key. Many teams combine both.',
              ],
            },
          ],
          num: '29.5',
          sol: true,
        },
      ],
      takeaways: [
        'ETL = Extract (read) → Transform (clean/validate/enrich) → Load (write); one function per stage.',
        'Validate (strip first!), reject with reasons, keep a reject file, timestamp in UTC.',
        'Use <code>try/except/finally</code>, log and <strong>re-raise</strong> so schedulers see failures.',
        'ELT loads first and transforms inside the target.',
      ],
    },
    {
      day: 30,
      title: 'Day 30 — Graduation and Interview Revision',
      question: 'What are the key patterns to know cold, and what comes next?',
      sections: [
        {
          title: 'What you can do now',
          blocks: [
            {
              t: 'p',
              h: 'Variables and types · <code>if/else</code> · <code>for</code>/<code>while</code> + <code>break/continue/pass</code> · functions · lists, tuples, dicts, sets · strings and string problems · exceptions · files · JSON · pandas DataFrames · filter/group/sort/join · chunked processing · a complete ETL pipeline.',
            },
          ],
          num: '30.1',
        },
        {
          title: 'Core Python patterns (write these from memory)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "email = record.get('email')                  # dictionary lookup (None if missing)\nevens = [x for x in range(10) if x % 2 == 0] # list comprehension\nname = name.strip().title()                  # string cleanup\n\nwith open('data.txt') as f:                  # file handling\n    data = f.read()\n\ntry:                                         # exception handling\n    process_data()\nexcept Exception as e:\n    print(e)\n\nextract(); transform(); load()               # ETL pattern (conceptually)",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                '<code>except Exception as e: print(e)</code> is fine for a quick demo, but in production <strong>log</strong> the error and usually <strong>re-raise</strong> (Day 29).',
                "Prefer <code>with open('data.txt', encoding='utf-8') as f:</code> and, for big files, loop over <code>f</code> instead of <code>f.read()</code> (Day 22).",
              ],
            },
          ],
          num: '30.2',
        },
        {
          title: 'Core pandas patterns',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "active = df[df['status'] == 'ACTIVE']                          # filter\nactive_de = df[(df['status'] == 'ACTIVE') & (df['dept'] == 'DE')]   # multiple conditions\ndf.groupby('dept')['salary'].mean()                            # group and aggregate\ndf['dept'].value_counts()                                      # count values\ndf.sort_values('salary', ascending=False)                      # sort\ndf['salary'] = df['salary'].fillna(0)                          # fill missing  (assign back!)\ndf = df.dropna()                                               # drop missing  (assign back!)\npd.merge(left, right, on='id')                                 # join (default how='inner')",
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification:</strong> in the lesson's cheat sheet <code>df['salary'].fillna(0)</code> and <code>df.dropna()</code> appear without assignment — they <strong>return new objects</strong> and leave <code>df</code> unchanged, so assign the result (or chain on). Also note <code>pd.merge(..., on='id')</code> defaults to an <strong>inner</strong> join; add <code>how='left'</code> when you need to keep all left rows.",
              k: 'clar',
            },
          ],
          num: '30.3',
        },
        {
          title: 'Topics "introduced" and where they are covered',
          blocks: [
            {
              t: 'p',
              h: 'The lesson lists <strong>Lambda functions, Generators, Decorators, the LEGB rule, Modules &amp; Packages</strong> as topics to recognise. Of these, lambda (Day 23) and modules/packages (Day 26) were taught in the lessons; <strong>generators, decorators and LEGB were not actually covered</strong>, so short explanations are included in the optional appendix at the end.',
            },
          ],
          num: '30.4',
        },
        {
          title: 'How Python concepts map to Data Engineering',
          blocks: [
            {
              t: 'table',
              head: ['Python concept', 'Real-world use'],
              rows: [
                ['Variables', 'Configuration values'],
                ['Functions', 'Reusable pipeline logic'],
                ['Dictionaries', 'JSON records, configs, lookup tables'],
                ['Lists', 'Collections of records, files, tables'],
                ['Loops', 'Processing records, files, partitions'],
                ['Strings', 'File paths, column names, data cleaning'],
                ['Exception handling', 'Production reliability'],
                ['pandas', 'Local data analysis, prototyping'],
                ['Chunk processing', 'Large-file handling'],
                ['ETL', 'The foundation of every data pipeline'],
              ],
            },
          ],
          num: '30.5',
        },
        {
          title: 'Interview readiness checklist',
          blocks: [
            {
              t: 'p',
              h: 'Write a function without notes · loop and filter a list · list vs dictionary · simple string problems · <code>try/except/else/finally</code> · explain ETL · pandas filtering · <code>groupby()</code> · <code>merge()</code> · why chunking helps memory.',
            },
          ],
          num: '30.6',
        },
        {
          title: 'What comes next',
          blocks: [
            {
              t: 'p',
              h: 'The lesson lists the next stage: AWS fundamentals, Linux &amp; cloud foundations, PySpark, AWS Glue, data modeling, Redshift, lakehouse architecture, Airflow, and streaming &amp; Kafka. The appendix below gives a Python-side head start on several of these.',
            },
          ],
          num: '30.7',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Rapid fire (model answers)</strong>',
            },
            {
              t: 'ol',
              items: [
                '<strong>Mutable vs immutable:</strong> mutable objects (list, dict, set) can be changed in place after creation; immutable ones (int, float, str, bool, tuple) cannot — changing them creates a new object.',
                '<strong><code>==</code> vs <code>is</code>:</strong> <code>==</code> compares <strong>values</strong> for equality; <code>is</code> checks whether two names refer to the <strong>same object</strong> in memory (use <code>is</code> mainly for <code>None</code>).',
                '<strong><code>try/except/else/finally</code>:</strong> <code>try</code> runs risky code; <code>except</code> handles a raised error; <code>else</code> runs only if no error occurred; <code>finally</code> always runs (cleanup).',
                '<strong><code>groupby()</code> vs <code>merge()</code>:</strong> <code>groupby()</code> splits <strong>rows of one DataFrame</strong> into groups to aggregate them (like SQL <code>GROUP BY</code>); <code>merge()</code> combines <strong>columns from two DataFrames</strong> on matching keys (like SQL <code>JOIN</code>).',
                '<strong>ETL:</strong> Extract data from sources, Transform (clean/validate/enrich) it, and Load it into a destination such as a warehouse or data lake.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Final mini ETL project</strong>',
            },
            {
              t: 'p',
              h: 'Design decisions (stated explicitly so numbers reconcile):',
            },
            {
              t: 'ul',
              items: [
                '<strong>Rejected</strong> = bad data (missing email, invalid amount).',
                '<strong>Filtered out</strong> = valid records that are not <code>COMPLETED</code> (business rule, not a data error).',
                'Raw = valid + rejected + filtered out.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "import math\nfrom datetime import datetime, timezone\n\ndef extract():\n    return [\n        {'order_id': 1001, 'customer_id': 1,  'customer_name': '  alice smith ', 'email': 'ALICE@CO.COM',   'amount': 250.75,   'status': 'COMPLETED', 'region': 'North'},\n        {'order_id': 1002, 'customer_id': 2,  'customer_name': 'bob jones',      'email': '',               'amount': 100.0,    'status': 'COMPLETED', 'region': 'South'},\n        {'order_id': 1003, 'customer_id': 3,  'customer_name': 'CAROL WHITE',    'email': 'carol@co.com',   'amount': -20.0,    'status': 'COMPLETED', 'region': 'East'},\n        {'order_id': 1004, 'customer_id': 4,  'customer_name': 'dave brown',     'email': 'dave@co.com',    'amount': 'abc',    'status': 'COMPLETED', 'region': 'North'},\n        {'order_id': 1005, 'customer_id': 5,  'customer_name': 'eve adams',      'email': 'eve@co.com',     'amount': '1,200.50', 'status': 'COMPLETED', 'region': 'West'},\n        {'order_id': 1006, 'customer_id': 6,  'customer_name': 'frank li',       'email': 'frank@co.com',   'amount': 75.25,    'status': 'CANCELLED', 'region': 'East'},\n        {'order_id': 1007, 'customer_id': 7,  'customer_name': 'grace kim',      'email': None,             'amount': 300.0,    'status': 'COMPLETED', 'region': 'South'},\n        {'order_id': 1008, 'customer_id': 8,  'customer_name': 'henry ford',     'email': 'henry@co.com',   'amount': 499.99,   'status': 'COMPLETED', 'region': 'West'},\n        {'order_id': 1009, 'customer_id': 9,  'customer_name': 'irene day',      'email': 'irene@co.com',   'amount': 80.0,     'status': 'PENDING',   'region': 'North'},\n        {'order_id': 1010, 'customer_id': 10, 'customer_name': 'jack ryan',      'email': 'JACK@CO.COM ',   'amount': 150.0,    'status': 'COMPLETED', 'region': 'East'},\n    ]\n\ndef parse_amount(value):\n    \"\"\"Return a positive finite float, or raise ValueError.\"\"\"\n    if isinstance(value, bool):\n        raise ValueError('amount cannot be a boolean')\n    if isinstance(value, (int, float)):\n        amount = float(value)\n    else:\n        amount = float(str(value).strip().replace('$', '').replace(',', ''))\n    if not math.isfinite(amount) or amount <= 0:\n        raise ValueError('amount must be a positive finite number')\n    return amount\n\ndef transform(records):\n    valid, rejected, filtered_out = [], [], 0\n    processed_at = datetime.now(timezone.utc).isoformat(timespec='seconds')\n\n    for r in records:\n        email = (r.get('email') or '').strip().lower()\n        if not email:\n            rejected.append((r['order_id'], 'missing email'))\n            continue\n        try:\n            amount = parse_amount(r.get('amount'))\n        except (ValueError, TypeError):\n            rejected.append((r['order_id'], 'invalid amount'))\n            continue\n        if r.get('status') != 'COMPLETED':\n            filtered_out += 1\n            continue\n        valid.append({**r,\n                      'customer_name': r['customer_name'].strip().title(),\n                      'email': email,\n                      'amount': amount,\n                      'processed_at': processed_at})\n    return valid, rejected, filtered_out\n\ndef load(records):\n    for record in records:\n        print(record)\n    return records\n\nraw = extract()\ntry:\n    valid, rejected, filtered_out = transform(raw)\n    load(valid)\nexcept Exception as e:\n    print(f'Pipeline failed: {e}')\n    raise\nfinally:\n    print('Pipeline finished')\n\nprint('--- Summary ---')\nprint(f'Total raw records:      {len(raw)}')\nprint(f'Total valid records:    {len(valid)}')\nprint(f'Total rejected records: {len(rejected)}  {rejected}')\nprint(f'Filtered out (not COMPLETED): {filtered_out}')\nprint(f'Total revenue (valid):  {sum(r[\"amount\"] for r in valid):,.2f}')",
            },
            {
              t: 'p',
              h: 'Verified results: <strong>raw 10 → valid 4, rejected 4, filtered out 2</strong>; rejected = <code>1002</code> (missing email), <code>1003</code> (negative amount), <code>1004</code> (non-numeric amount), <code>1007</code> (email <code>None</code>); filtered out = <code>1006</code> (CANCELLED), <code>1009</code> (PENDING); valid orders <code>1001, 1005, 1008, 1010</code>; <strong>total revenue = 250.75 + 1200.50 + 499.99 + 150.00 = 2,101.24</strong>. Each valid record is printed as a dictionary with a cleaned <code>customer_name</code> (e.g. <code>Alice Smith</code>), a lower-case trimmed <code>email</code>, a float <code>amount</code>, and <code>processed_at</code>.',
            },
            {
              t: 'p',
              h: '⚠️ For real money use <code>decimal.Decimal</code> rather than <code>float</code> to avoid rounding error (Day 19).',
              k: 'warn',
            },
            {
              t: 'p',
              h: "<strong>Q3 — Reflection:</strong> this is personal. A good structure: (1) three biggest learnings, (2) two concepts you'll use immediately, (3) one topic to go deeper on, (4) how your view of Python changed since Day 1, (5) your confidence now vs Day 1, (6) your next goal.",
            },
          ],
          num: '30.8',
          sol: true,
        },
      ],
      takeaways: [
        'You now have the full beginner toolkit: syntax, data structures, strings, exceptions, files, JSON, pandas, chunking and ETL.',
        'Know the interview patterns cold; assign the results of <code>fillna</code>/<code>dropna</code>; log and re-raise in real pipelines.',
        'Next: AWS fundamentals, PySpark, Glue, Redshift, Airflow, data modeling.',
      ],
    },
  ],
  extras: [
    {
      id: 'summary-4',
      kind: 'summary',
      title: 'Final Summary of Part 4 (and the Whole Course)',
      sections: [
        {
          title: 'A. What we learned in Part 4, day by day',
          blocks: [
            {
              t: 'p',
              h: '<strong>Day 23 — Lambda.</strong> <code>lambda args: expression</code> creates a small anonymous function (single expression, implicit return). Used mostly as <code>key=</code> for <code>sorted</code>, <code>min</code>, <code>max</code>; <code>reverse=True</code> for descending; sorting is stable; tuple keys for multi-level sorts. No statements inside; use <code>def</code> for reusable or multi-step logic. Beware late binding in loops.',
            },
            {
              t: 'p',
              h: '<strong>Day 24 — OOP basics.</strong> Class = blueprint; object = instance; attributes store data; methods define behaviour; <code>__init__</code> initialises each new object; <code>self</code> is the current object (passed automatically). Instance vs class attributes; <code>__str__</code>/<code>__repr__</code>; inheritance. Practised <code>GlueJob</code> and <code>DataFile</code> classes.',
            },
            {
              t: 'p',
              h: '<strong>Day 25 — JSON.</strong> JSON is text; dicts are in-memory objects (<code>true/false/null</code> ↔ <code>True/False/None</code>). <code>dumps</code>/<code>loads</code> for strings, <code>dump</code>/<code>load</code> for files, <code>indent</code> for pretty output. Navigate nested structures with multiple keys. Handle <code>JSONDecodeError</code> and non-serializable types (<code>datetime</code>, <code>set</code>); JSON Lines for logs.',
            },
            {
              t: 'p',
              h: '<strong>Day 26 — Modules, packages, pip.</strong> Module = <code>.py</code> file; package = folder of modules (<code>__init__.py</code>); import styles; custom modules (<code>pipeline_utils.py</code>); <code>if __name__ == "__main__":</code>; <code>pip install</code> for external libraries (pandas, boto3, requests, pyspark); virtual environments and <code>requirements.txt</code>. Designed <code>customer_pipeline/</code> with extract/validate/transform/load.',
            },
            {
              t: 'p',
              h: '<strong>Day 27 — pandas basics.</strong> DataFrame/Series; <code>read_csv</code>, <code>head</code>, <code>shape</code>, <code>columns</code>, <code>info</code>; boolean-mask filtering with <code>&amp;</code>/<code>|</code>/<code>~</code> and parentheses; <code>isin</code>; <code>value_counts</code>; <code>groupby</code> aggregations (<code>count</code>, <code>sum</code>, <code>mean</code>); <code>to_csv(index=False)</code>; pandas ↔ SQL mapping; memory limits.',
            },
            {
              t: 'p',
              h: "<strong>Day 28 — Chunking, missing data, sorting, joins.</strong> <code>chunksize</code> for files larger than memory; read → transform → write with <code>'w'</code> + header first then <code>'a'</code> without header; accumulate sums/counts; pandas chunks vs Spark partitions. <code>fillna</code>/<code>dropna</code>/<code>isna</code>; <code>sort_values</code> + <code>head</code>; <code>merge</code> with inner/left/right/outer; the join + filter + groupby + sort workflow; pitfalls (<code>NaN</code> keys dropped by <code>groupby</code>, unmatched rows).",
            },
            {
              t: 'p',
              h: '<strong>Day 29 — ETL.</strong> <code>extract()</code> → <code>transform()</code> → <code>load()</code> in pure Python; validation, cleaning, rejecting bad records, timestamps; <code>try/except/finally</code>; mapping to Glue/PySpark; ETL vs ELT; production concerns (strip before checking, reject files, UTC time, re-raise errors).',
            },
            {
              t: 'p',
              h: '<strong>Day 30 — Graduation.</strong> Consolidated Python and pandas patterns, rapid-fire concepts and a final mini ETL project with a reconciled summary (raw = valid + rejected + filtered out).',
            },
          ],
        },
        {
          title: 'B. The whole 30-day journey at a glance',
          blocks: [
            {
              t: 'table',
              head: ['Part', 'Days', 'Themes'],
              rows: [
                [
                  '1',
                  '1–7',
                  'Python basics, variables &amp; types, operators, <code>if/elif/else</code>, loops, functions (<code>*args</code>, <code>**kwargs</code>), review',
                ],
                [
                  '2',
                  '8–13',
                  'Lists, comprehensions, frequency counting (<code>Counter</code>), dictionaries, nested dictionaries (JSON-like data)',
                ],
                [
                  '3',
                  '15–22',
                  'Tuples, sets, strings, string problems, number problems, exception handling, files, modules &amp; memory awareness',
                ],
                [
                  '4',
                  '23–30',
                  'Lambda, OOP, JSON, packages &amp; pip, pandas, chunking, ETL, interview revision',
                ],
              ],
            },
          ],
        },
        {
          title: 'C. Master cheat sheet (Part 4)',
          blocks: [
            {
              t: 'table',
              head: ['Task', 'Code'],
              rows: [
                ['Sort by a field', "<code>sorted(items, key=lambda x: x['f'], reverse=True)</code>"],
                ['Multi-key sort', "<code>sorted(items, key=lambda x: (x['a'], -x['b']))</code>"],
                ['Class with init', '<code>class C:\\n    def __init__(self, a): self.a = a</code>'],
                [
                  'Dict → JSON string / file',
                  '<code>json.dumps(d, indent=4)</code> / <code>json.dump(d, f, indent=4)</code>',
                ],
                ['JSON string / file → dict', '<code>json.loads(s)</code> / <code>json.load(f)</code>'],
                [
                  'Import styles',
                  '<code>import x</code> · <code>from x import y</code> · <code>import x as z</code>',
                ],
                ['Script guard', '<code>if __name__ == "__main__":</code>'],
                ['Install library', '<code>python -m pip install pandas</code>'],
                ['Read CSV', "<code>pd.read_csv('f.csv')</code>"],
                [
                  'Inspect',
                  '<code>df.head()</code>, <code>df.shape</code>, <code>df.columns</code>, <code>df.info()</code>',
                ],
                ['Filter', "<code>df[(df['a'] == 1) &amp; (df['b'] &gt; 5)]</code>"],
                ['Count values', "<code>df['col'].value_counts()</code>"],
                ['Group + aggregate', "<code>df.groupby('k')['v'].sum()</code>"],
                ['Sort / top N', "<code>df.sort_values('v', ascending=False).head(3)</code>"],
                [
                  'Missing data',
                  "<code>df['v'] = df['v'].fillna(x)</code> · <code>df.dropna(subset=[...])</code>",
                ],
                ['Join', "<code>pd.merge(a, b, on='key', how='left')</code>"],
                ['Write CSV', "<code>df.to_csv('out.csv', index=False)</code>"],
                ['Chunked read', '<code>for chunk in pd.read_csv(p, chunksize=N):</code>'],
                [
                  'Append chunk',
                  "<code>chunk.to_csv(out, mode='w' if first else 'a', header=first, index=False)</code>",
                ],
                [
                  'ETL skeleton',
                  '<code>try: extract → transform → load</code> / <code>except: log; raise</code> / <code>finally: cleanup</code>',
                ],
              ],
            },
          ],
        },
        {
          title: 'D. Common errors and pitfalls (Part 4)',
          blocks: [
            {
              t: 'table',
              head: ['Problem', 'Cause', 'Fix'],
              rows: [
                ['All lambdas in a loop return the same value', 'Late binding', '<code>lambda i=i: i</code>'],
                [
                  '<code>SyntaxError</code> in a lambda',
                  'Statement (assignment, <code>return</code>) used',
                  'Use <code>def</code>',
                ],
                [
                  '<code>TypeError: __init__() should return None</code>',
                  '<code>__init__</code> returned a value',
                  'Remove the <code>return</code>',
                ],
                [
                  'Forgot <code>self</code>',
                  'First method parameter missing',
                  '<code>def method(self, ...)</code>',
                ],
                [
                  '<code>JSONDecodeError</code>',
                  'Single quotes, trailing comma, invalid text',
                  'Use valid JSON; wrap in <code>try/except</code>',
                ],
                [
                  '<code>TypeError: ... not JSON serializable</code>',
                  '<code>datetime</code>, <code>set</code>, <code>Decimal</code>',
                  '<code>default=str</code> or convert first',
                ],
                [
                  '<code>json.load</code> vs <code>json.loads</code> mix-up',
                  'Confusing file and string',
                  '<code>s</code> = string',
                ],
                [
                  'Module not found / wrong module',
                  'Not installed, wrong venv, or file name shadows a library',
                  '<code>pip install</code>, activate venv, rename your file',
                ],
                [
                  '<code>ValueError: truth value of a Series is ambiguous</code>',
                  'Used <code>and</code>/<code>or</code> with Series',
                  'Use <code>&amp;</code>/<code>|</code>/<code>~</code> with parentheses',
                ],
                [
                  'Filter returns wrong rows / error',
                  'Missing parentheses around conditions',
                  '<code>(a == 1) &amp; (b == 2)</code>',
                ],
                [
                  '<code>fillna</code>/<code>dropna</code> "did nothing"',
                  'Result not assigned',
                  '<code>df = df.dropna()</code>',
                ],
                [
                  "Chained assignment doesn't update <code>df</code> (pandas 3)",
                  'Copy-on-Write',
                  "<code>df.loc[mask, 'col'] = value</code>",
                ],
                [
                  'Repeated header lines in output CSV',
                  'Header written for every chunk',
                  '<code>header=first_chunk</code>',
                ],
                [
                  'Wrong overall average from chunks',
                  'Averaged chunk averages',
                  'Carry <code>sum</code> and <code>count</code>',
                ],
                [
                  'Left join looks like inner join',
                  'Every left row matched',
                  'Check unmatched rows with <code>indicator=True</code>',
                ],
                [
                  'Rows vanish after <code>groupby</code>',
                  '<code>NaN</code> keys dropped',
                  '<code>dropna=False</code> / fix the join',
                ],
                [
                  'Blank-space email accepted',
                  'Tested truthiness before <code>strip()</code>',
                  'Strip first, then test',
                ],
                [
                  'Pipeline "succeeds" although it failed',
                  'Exception caught and not re-raised',
                  'Log and re-raise',
                ],
              ],
            },
          ],
        },
        {
          title: 'E. Self-check list (Part 4)',
          blocks: [
            {
              t: 'check',
              items: [
                'Write <code>sorted(..., key=lambda ...)</code> for dicts and tuples; explain lambda limits',
                'Create a class with <code>__init__</code>, attributes and methods; explain <code>self</code>',
                'Use <code>dumps/loads/dump/load</code>; navigate nested JSON; handle invalid JSON',
                'Create a module and a package; explain <code>pip</code> and virtual environments',
                'Load, inspect, filter (multiple conditions), count, group and write a CSV with pandas',
                'Explain boolean masks and why <code>&amp;</code> replaces <code>and</code>',
                'Process a large CSV in chunks and write the output with a single header',
                'Handle missing data, sort, get top N, and join DataFrames (inner vs left)',
                'Build an ETL pipeline with validation, rejects, timestamps and exception handling',
                'Explain ETL vs ELT and pandas chunks vs Spark partitions',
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
                  'Lambdas "cannot contain loops/assignments"',
                  'They cannot contain <strong>statements</strong>; expressions (conditional expressions, comprehensions) are allowed. Naming a lambda via assignment is discouraged by PEP 8',
                ],
                [
                  '<code>__init__()</code> "runs when an object is created"',
                  'It <em>initialises</em> an existing object (<code>__new__</code> creates it) and must return <code>None</code>; <code>self</code> is a convention, not a keyword',
                ],
                [
                  '<code>GlueJob</code> attribute names differ between lesson (<code>name</code>) and assignment (<code>job_name</code>)',
                  "Use the assignment's names; attribute names are a design choice",
                ],
                [
                  'JSON "built-in module"',
                  'Part of the <strong>standard library</strong>; JSON keys must be double-quoted strings, no comments/trailing commas',
                ],
                [
                  'Glue response example with string <code>StartedOn</code> and <code>Statistics</code> row counts',
                  'Simplified: real boto3 <code>get_job_run</code> returns <code>datetime</code> objects and no row-count statistics',
                ],
                [
                  'A package is "a folder of modules"',
                  'Usually with <code>__init__.py</code>; since Python 3.3 namespace packages work without it',
                ],
                [
                  "<code>validate_s3_path</code> = <code>startswith('s3://')</code>",
                  "Accepts <code>'s3://'</code> with no bucket; add a bucket check",
                ],
                [
                  "pandas: <code>(1000, 5)</code> shape vs 4-column <code>columns</code> example; <code>dtype='object'</code>",
                  "Independent illustrations; pandas 3.x shows <code>dtype='str'</code>",
                ],
                [
                  '<code>value_counts()</code> output shown partially',
                  'Real output includes the index name and <code>Name: count, dtype: int64</code>',
                ],
                [
                  '"<code>&amp;</code> instead of <code>and</code>" (not explained in the lesson)',
                  '<code>and/or</code> need one truth value; masks are element-wise; parentheses required due to operator precedence',
                ],
                ['<code>groupby().count()</code>', 'Counts non-null values; <code>size()</code> counts rows'],
                [
                  'Chunking: "memory holds only one chunk"',
                  'Plus your accumulators; average of chunk averages ≠ overall average; global dedupe/sort/joins need extra care',
                ],
                ['Chunk-size rules of thumb', 'Starting points only; depend on columns, types and memory'],
                [
                  'Supplementary join example (inner = left)',
                  'Identical because every employee matched; use an unmatched <em>left</em> row to see the difference',
                ],
                [
                  '<code>fillna(0)</code> for salary',
                  "Distorts statistics; the assignment's mean-fill is safer; <code>fillna</code>/<code>dropna</code> return new objects (assign back)",
                ],
                [
                  'Left join then <code>groupby</code>',
                  '<code>groupby</code> drops <code>NaN</code> keys by default — unmatched rows vanish unless <code>dropna=False</code>',
                ],
                [
                  "ETL transform: <code>if not r.get('email')</code>",
                  "A whitespace-only email passes; strip first (<code>(r.get('email') or '').strip()</code>)",
                ],
                [
                  'Rejected records "written to a reject file"',
                  "The lesson's code discards them; save them with reasons",
                ],
                ['<code>datetime.now()</code> per record', 'Naive local time; use one UTC timestamp per run'],
                [
                  '<code>except Exception as e: print(e)</code> in the pipeline',
                  'Hides failures from schedulers; log and re-raise',
                ],
                ['ETL vs ELT asked but not defined', 'Defined in §29.3'],
                [
                  'Day 30 "Topics we introduced": generators, decorators, LEGB',
                  'Not covered in the supplied lessons — explained in the appendix',
                ],
                [
                  'Day 30 cheat sheet: <code>fillna</code>/<code>dropna</code>, <code>pd.merge</code>',
                  'Results must be assigned; <code>merge</code> defaults to an inner join',
                ],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'appendix-4',
      kind: 'appendix',
      title: 'Appendix — Go Deeper (Optional)',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'For the curious: topics that go beyond the course but are all within reach with what you now know. Code in sections A1–A12 was run and checked; the AWS and PySpark snippets (A13–A15) are illustrative and <strong>not run here</strong> — they need credentials/clusters.',
            },
          ],
        },
        {
          title: 'Generators and <code>yield</code>',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>generator function</strong> uses <code>yield</code> to produce values <strong>one at a time, lazily</strong>, instead of building a whole list in memory — ideal for big files and streaming data.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def squares(n):\n    for i in range(n):\n        yield i * i\n\ng = squares(3)\nprint(next(g), next(g), list(g))     # 0 1 [4]   ← values are produced on demand',
            },
            {
              t: 'ul',
              items: [
                '<strong>Generator expression:</strong> <code>(x * x for x in range(1_000_000))</code> — like a list comprehension with parentheses, but lazy.',
                "A generator is <strong>single-use</strong>: after it's exhausted, iterating again yields nothing (<code>list(g)</code> a second time → <code>[]</code>).",
                'Memory contrast: a list of a million items takes megabytes; a generator object stays tiny.',
                'Batching pattern for pipelines:',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'from itertools import islice\n\ndef batches(iterable, size):\n    it = iter(iterable)\n    while batch := list(islice(it, size)):\n        yield batch\n\nlist(batches(range(7), 3))      # [[0, 1, 2], [3, 4, 5], [6]]',
            },
            {
              t: 'ul',
              items: [
                '<code>itertools</code> is the standard toolbox for iterators: <code>chain</code>, <code>islice</code>, <code>count</code>, <code>accumulate</code>, <code>groupby</code> (needs sorted input), <code>product</code>.',
              ],
            },
          ],
          num: 'A1',
        },
        {
          title: 'Decorators',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>decorator</strong> wraps a function to add behaviour (timing, logging, retrying) without changing its code. <code>@decorator</code> above <code>def f</code> means <code>f = decorator(f)</code>.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import functools, time\n\ndef timed(func):\n    @functools.wraps(func)                  # keeps the original name and docstring\n    def wrapper(*args, **kwargs):           # *args/**kwargs from Day 6!\n        start = time.perf_counter()\n        result = func(*args, **kwargs)\n        print(f"{func.__name__} took {time.perf_counter() - start:.4f}s")\n        return result\n    return wrapper\n\n@timed\ndef work(n):\n    return sum(range(n))',
            },
            {
              t: 'p',
              h: '<strong>A retry decorator with arguments</strong> (a decorator <em>factory</em>):',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def retry(times=3):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for attempt in range(1, times + 1):\n                try:\n                    return func(*args, **kwargs)\n                except ConnectionError as e:\n                    print(f"attempt {attempt} failed: {e}")\n                    if attempt == times:\n                        raise\n        return wrapper\n    return decorator',
            },
            {
              t: 'p',
              h: 'Real pipelines usually add a <strong>delay between retries</strong> (exponential backoff) and retry only errors that are genuinely transient. Libraries such as <code>tenacity</code> provide this ready-made.',
            },
          ],
          num: 'A2',
        },
        {
          title: 'Scope — the LEGB rule',
          blocks: [
            {
              t: 'p',
              h: 'Python looks up a name in this order: <strong>L</strong>ocal → <strong>E</strong>nclosing (outer functions) → <strong>G</strong>lobal (module) → <strong>B</strong>uilt-in.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "x = 'global'\ndef outer():\n    x = 'enclosing'\n    def inner():\n        x = 'local'\n        return x\n    return inner(), x\n\nprint(outer(), x)       # ('local', 'enclosing') global",
            },
            {
              t: 'ul',
              items: [
                'Assigning to a name inside a function makes it <strong>local</strong> for the whole function; reading it before assignment raises <code>UnboundLocalError</code>.',
                '<code>global n</code> lets a function rebind a module-level name; <code>nonlocal c</code> rebinds a name in an enclosing function (used in closures such as counters):',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def counter():\n    c = 0\n    def inc():\n        nonlocal c\n        c += 1\n        return c\n    return inc\n\nf = counter(); print(f(), f())      # 1 2',
            },
            {
              t: 'ul',
              items: [
                'Prefer passing values as arguments and returning results over using <code>global</code>.',
              ],
            },
          ],
          num: 'A3',
        },
        {
          title: 'Context managers (how <code>with</code> works)',
          blocks: [
            {
              t: 'p',
              h: '<code>with</code> calls <code>__enter__</code> on entry and <code>__exit__</code> on exit (even if an exception occurs). You can make your own — useful for DB connections, temp files, timers.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'from contextlib import contextmanager\n\n@contextmanager\ndef opened(name):\n    print("enter")\n    try:\n        yield name\n    finally:\n        print("exit")           # always runs, like try/finally\n\nwith opened("x") as v:\n    print("body", v)            # enter / body x / exit',
            },
          ],
          num: 'A4',
        },
        {
          title: 'Dataclasses and type hints',
          blocks: [
            {
              t: 'p',
              h: '<code>@dataclass</code> auto-generates <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> — perfect for record-like classes:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "from dataclasses import dataclass, field\nfrom typing import Optional\n\n@dataclass\nclass Job:\n    name: str\n    rows: int = 0\n    tags: list = field(default_factory=list)     # never use a bare mutable default like tags: list = []\n    status: Optional[str] = None\n\nprint(Job('a'))      # Job(name='a', rows=0, tags=[], status=None)",
            },
            {
              t: 'p',
              h: '<strong>Type hints</strong> document intent (<code>def add(a: int, b: int = 2) -&gt; int:</code>) and are checked by tools such as <strong>mypy</strong> — Python itself does <strong>not</strong> enforce them at runtime.',
            },
            {
              t: 'p',
              h: '⚠️ <strong>Mutable default arguments</strong> are a classic trap: <code>def f(x, acc=[])</code> shares one list across calls (<code>f(1)</code> → <code>[1]</code>, then <code>f(2)</code> → <code>[1, 2]</code>). Use <code>acc=None</code> and create the list inside.',
              k: 'warn',
            },
          ],
          num: 'A5',
        },
        {
          title: 'More OOP',
          blocks: [
            {
              t: 'ul',
              items: [
                '<strong>Inheritance &amp; <code>super()</code></strong>, <strong>polymorphism</strong> (same method name, different behaviour), <strong>encapsulation by convention</strong> (<code>_internal</code> names).',
                '<code>@property</code> (computed attribute), <code>@classmethod</code> (receives the class: <code>cls</code>), <code>@staticmethod</code> (no <code>self</code>/<code>cls</code>).',
                'Special ("dunder") methods: <code>__len__</code>, <code>__eq__</code>, <code>__lt__</code>, <code>__iter__</code>, <code>__enter__/__exit__</code>.',
                'Design hint for pipelines: small classes such as <code>Extractor</code>, <code>Transformer</code>, <code>Loader</code> sharing the same interface make stages swappable and testable.',
              ],
            },
          ],
          num: 'A6',
        },
        {
          title: '<code>logging</code> instead of <code>print</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'import logging\n\nlogging.basicConfig(level=logging.INFO,\n                    format=\'%(asctime)s %(levelname)s %(message)s\')\n\nlogging.info("Pipeline started")\nlogging.warning("3 rows rejected")\nlogging.debug("not shown at INFO level")\n\ntry:\n    1 / 0\nexcept ZeroDivisionError:\n    logging.exception("failed")        # logs the message AND the traceback',
            },
            {
              t: 'p',
              h: 'Levels: <code>DEBUG &lt; INFO &lt; WARNING &lt; ERROR &lt; CRITICAL</code>. In AWS, logs from Lambda and Glue go to <strong>CloudWatch Logs</strong>, so structured, levelled logs make troubleshooting far easier.',
            },
          ],
          num: 'A7',
        },
        {
          title: '<code>pathlib</code> for paths',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "from pathlib import Path\n\np = Path('raw') / 'customers' / '2024' / 'file.csv'\nprint(p.name, p.stem, p.suffix, p.parent)   # file.csv file .csv raw/customers/2024\np.parent.mkdir(parents=True, exist_ok=True)\np.write_text('a,b\\n1,2\\n')\nprint(p.read_text(), p.exists(), list(Path('raw').rglob('*.csv')))",
            },
            {
              t: 'p',
              h: 'Cleaner and more portable than string-joining paths (<code>/</code> operator, <code>.suffix</code>, <code>.glob()</code>). <strong>Careful:</strong> <code>pathlib</code> is for <em>local</em> file systems — S3 keys are not local paths (use <code>boto3</code>/<code>s3fs</code>).',
            },
          ],
          num: 'A8',
        },
        {
          title: 'Dates, times and time zones',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "from datetime import datetime, timezone, timedelta, date\n\nd = datetime(2024, 1, 15, 10, 30, tzinfo=timezone.utc)\nd.isoformat()                                   # '2024-01-15T10:30:00+00:00'\nd.strftime('%Y/%m/%d')                          # '2024/01/15'   (handy for S3 partition paths)\ndatetime.strptime('2024-01-15', '%Y-%m-%d')     # parse text → datetime\nd + timedelta(days=1)                           # date arithmetic\ndate(2024, 1, 31) - date(2024, 1, 1)            # datetime.timedelta(days=30)\ndatetime.fromisoformat('2024-01-15T10:30:00+00:00')",
            },
            {
              t: 'p',
              h: "Best practice: <strong>store and process timestamps in UTC</strong>, convert only for display. In pandas: <code>pd.to_datetime(series, errors='coerce')</code> turns bad dates into <code>NaT</code>.",
            },
          ],
          num: 'A9',
        },
        {
          title: 'Regular expressions (<code>re</code>)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "import re\n\nre.findall(r'\\d+', 'job_run_123_attempt_4')                  # ['123', '4']\nre.search(r'(\\d{4})-(\\d{2})-(\\d{2})', 'date=2024-01-15').groups()    # ('2024', '01', '15')\nre.sub(r'\\s+', ' ', 'a   b \\n c')                            # 'a b c'\nre.search(r'(?P<year>\\d{4})/(?P<month>\\d{2})', 'raw/2024/01/x').groupdict()   # {'year': '2024', 'month': '01'}\nre.fullmatch(r'[A-Za-z][A-Za-z0-9_]{3,18}[A-Za-z0-9]', 'sales_2024')   # a match → valid pipeline ID",
            },
            {
              t: 'p',
              h: "Use raw strings (<code>r'...'</code>), prefer <code>fullmatch</code> for validation, and don't try to validate complex formats (emails, URLs) with huge hand-written patterns.",
            },
          ],
          num: 'A10',
        },
        {
          title: 'The <code>csv</code> module and <code>DictReader</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "import csv\n\nwith open('t.csv', 'w', newline='') as f:            # newline='' avoids blank lines on Windows\n    writer = csv.DictWriter(f, fieldnames=['id', 'name'])\n    writer.writeheader()\n    writer.writerow({'id': 1, 'name': 'A, B'})       # commas inside values are quoted automatically\n\nwith open('t.csv', newline='') as f:\n    rows = list(csv.DictReader(f))                   # [{'id': '1', 'name': 'A, B'}]",
            },
            {
              t: 'p',
              h: 'Everything read by <code>csv</code> is a <strong>string</strong> — convert types yourself (pandas infers types for you). <code>csv.DictReader</code> is memory-friendly (one row at a time) and needs no installation.',
            },
          ],
          num: 'A11',
        },
        {
          title: 'SQL from Python with <code>sqlite3</code>',
          blocks: [
            {
              t: 'p',
              h: '<code>sqlite3</code> is in the standard library — a perfect sandbox for practising SQL:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import sqlite3\nimport pandas as pd\n\ncon = sqlite3.connect(':memory:')\ncur = con.cursor()\ncur.execute(\"CREATE TABLE orders(id INTEGER, region TEXT, amount REAL)\")\ncur.executemany(\"INSERT INTO orders VALUES (?, ?, ?)\",\n                [(1, 'N', 10.5), (2, 'S', 20.0), (3, 'N', 5.0)])     # ? placeholders prevent SQL injection\ncon.commit()\n\nprint(cur.execute(\"SELECT region, SUM(amount) FROM orders GROUP BY region ORDER BY region\").fetchall())\n# [('N', 15.5), ('S', 20.0)]\nprint(pd.read_sql_query(\"SELECT region, COUNT(*) AS n FROM orders GROUP BY region ORDER BY region\", con))\ncon.close()",
            },
            {
              t: 'p',
              h: 'Never build SQL by pasting values into strings (<code>f"... WHERE id = {user_input}"</code>) — use parameters. Other databases (PostgreSQL, Redshift) use similar patterns with their own drivers.',
            },
          ],
          num: 'A12',
        },
        {
          title: 'AWS with <code>boto3</code> <em>(illustrative; needs AWS credentials — not run here)</em>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "import boto3\n\ns3 = boto3.client('s3')\n\n# list objects (max 1000 per call → use a paginator)\npaginator = s3.get_paginator('list_objects_v2')\nfor page in paginator.paginate(Bucket='my-bucket', Prefix='raw/customers/'):\n    for obj in page.get('Contents', []):          # 'Contents' is missing when nothing matches\n        print(obj['Key'], obj['Size'])\n\nbody = s3.get_object(Bucket='my-bucket', Key='raw/customers/a.csv')['Body'].read()\ns3.upload_file('local.csv', 'my-bucket', 'processed/local.csv')\ns3.download_file('my-bucket', 'raw/customers/a.csv', 'a.csv')\n\nglue = boto3.client('glue')\nrun = glue.start_job_run(JobName='customer_ingest', Arguments={'--env': 'prod'})   # → {'JobRunId': ...}\nstate = glue.get_job_run(JobName='customer_ingest', RunId=run['JobRunId'])['JobRun']['JobRunState']",
            },
            {
              t: 'p',
              h: 'Key ideas: responses are <strong>nested dictionaries</strong> (Days 13/25), calls can fail (<code>botocore.exceptions.ClientError</code> — Day 20), and credentials should come from <strong>IAM roles/environment/AWS config — never hard-coded in code</strong>. Pair <code>get_job_run</code> with the polling loop from Day 5 (with a sleep and a timeout). Glue job arguments passed this way arrive in the script via <code>getResolvedOptions</code> (Day 6 note).',
            },
          ],
          num: 'A13',
        },
        {
          title: 'Columnar formats: Parquet',
          blocks: [
            {
              t: 'p',
              h: 'CSV is text, row-based, untyped and large. <strong>Parquet</strong> is a compressed, <strong>columnar</strong>, typed format widely used with Glue, Athena, Spark and Redshift Spectrum: queries read only the needed columns, files are much smaller, and schemas are preserved.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "df.to_parquet('out.parquet')            # requires pyarrow or fastparquet (pip install pyarrow)\ndf = pd.read_parquet('out.parquet', columns=['id', 'amount'])",
            },
            {
              t: 'p',
              h: 'Partitioned layouts like <code>s3://bucket/sales/year=2024/month=01/part-0.parquet</code> (Hive-style partitions) let engines skip irrelevant data — the idea behind the Day 5 partition-path generator.',
            },
          ],
          num: 'A14',
        },
        {
          title: 'PySpark preview <em>(illustrative; needs Spark — not run here)</em>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "from pyspark.sql import SparkSession, functions as F\n\nspark = SparkSession.builder.appName('demo').getOrCreate()\ndf = spark.read.csv('s3://bucket/raw/customers/', header=True, inferSchema=True)\n\nresult = (df.filter(F.col('status') == 'ACTIVE')\n            .groupBy('dept')\n            .agg(F.avg('salary').alias('avg_salary')))\nresult.write.mode('overwrite').parquet('s3://bucket/processed/dept_salary/')",
            },
            {
              t: 'ul',
              items: [
                'Spark DataFrames look like pandas but are <strong>distributed</strong> and <strong>lazy</strong>: transformations (<code>filter</code>, <code>groupBy</code>) only build a plan; <strong>actions</strong> (<code>show</code>, <code>count</code>, <code>write</code>, <code>collect</code>) trigger execution.',
                "Avoid <code>collect()</code>/<code>toPandas()</code> on large data — it pulls everything into the driver's memory (Day 22).",
                'Mapping from this course: filter ↔ <code>filter</code>/<code>where</code>; <code>groupby</code> ↔ <code>groupBy</code>; <code>merge</code> ↔ <code>join</code>; chunks ↔ partitions.',
              ],
            },
          ],
          num: 'A15',
        },
        {
          title: 'Writing testable code with <code>pytest</code>',
          blocks: [
            {
              t: 'p',
              h: "Small pure functions are easy to test (this is why Day 6's functions and Day 26's modules matter):",
            },
            {
              t: 'code',
              lang: 'python',
              code: "# test_utils.py\nfrom pipeline_utils import validate_s3_path\n\ndef test_valid_path():\n    assert validate_s3_path('s3://bucket/key') is True\n\ndef test_missing_bucket():\n    assert validate_s3_path('s3://') is False",
            },
            {
              t: 'p',
              h: 'Install with <code>pip install pytest</code> and run <code>pytest</code> in the project folder. Test the awkward cases (empty, <code>None</code>, whitespace, wrong type) — they are exactly where pipelines break.',
            },
          ],
          num: 'A16',
        },
        {
          title: 'ETL design best practices',
          blocks: [
            {
              t: 'table',
              head: ['Practice', 'Why'],
              rows: [
                [
                  '<strong>Idempotency</strong> — re-running a job gives the same result (no duplicates)',
                  'Retries and backfills are normal; use overwrite-by-partition or upserts',
                ],
                [
                  '<strong>Incremental loads</strong> (process only new/changed data)',
                  'Saves time/cost; use watermarks, processed-file tracking (Day 8/16 patterns)',
                ],
                [
                  '<strong>Schema validation</strong> up front',
                  'Fail early on missing columns or wrong types',
                ],
                [
                  '<strong>Reject/quarantine</strong> bad records with reasons',
                  'Investigate without losing data',
                ],
                [
                  '<strong>Config-driven</strong> (paths, env, batch size via parameters/dicts/<code>**kwargs</code>)',
                  'One codebase for dev/test/prod',
                ],
                [
                  '<strong>Logging &amp; metrics</strong> (rows in/out/rejected, duration)',
                  'Observability; reconcile counts',
                ],
                [
                  '<strong>Fail loudly</strong> (log + re-raise), retries only for transient errors',
                  'Orchestrators must see failures',
                ],
                ['<strong>Secrets</strong> in a secrets manager, never in code', 'Security'],
                ['<strong>Tests</strong> for transforms', 'Safe changes'],
                ['Know <strong>ETL vs ELT</strong>', 'Choose where transformation runs'],
              ],
            },
          ],
          num: 'A17',
        },
        {
          title: 'Performance and complexity cheat sheet',
          blocks: [
            {
              t: 'table',
              head: ['Operation', 'Typical cost'],
              rows: [
                [
                  '<code>list[i]</code>, <code>len(list)</code>, <code>list.append(x)</code>, <code>list.pop()</code>',
                  'O(1) (append amortised)',
                ],
                [
                  '<code>list.insert(0, x)</code>, <code>list.pop(0)</code>, <code>list.remove(x)</code>, <code>x in list</code>',
                  'O(n)',
                ],
                [
                  '<code>dict[k]</code>, <code>d[k] = v</code>, <code>k in dict</code>, <code>x in set</code>, <code>set.add(x)</code>',
                  'O(1) <strong>average</strong>',
                ],
                ['<code>sorted(...)</code>, <code>list.sort()</code>', 'O(n log n)'],
                ['Loop over n items', 'O(n)'],
                ['Nested loops over n × m', 'O(n·m)'],
                ["<code>''.join(parts)</code>", 'O(total length)'],
              ],
            },
            {
              t: 'ul',
              items: [
                "Build strings with <code>''.join(...)</code> rather than <code>+=</code> in a long loop.",
                'Use <code>set</code>/<code>dict</code> for lookups; use <code>collections.deque</code> for queues (fast pops from the left).',
                "In pandas, prefer <strong>vectorised</strong> operations (<code>df['x'] * 2</code>) over row-by-row loops or <code>apply</code>.",
                'Measure before optimising: <code>timeit</code> (e.g. <code>timeit.timeit(lambda: 99999 in my_set, number=200)</code>) or <code>cProfile</code>.',
              ],
            },
          ],
          num: 'A18',
        },
        {
          title: 'Tooling and style',
          blocks: [
            {
              t: 'ul',
              items: [
                '<strong>PEP 8</strong> (official style guide): 4-space indentation, <code>snake_case</code> names, line length ≈ 79–99, meaningful names. Format automatically with <code>black</code>/<code>ruff format</code>; lint with <code>ruff</code> or <code>flake8</code>.',
                '<strong>Type checking:</strong> <code>mypy</code> or <code>pyright</code>.',
                '<strong>Virtual environments &amp; dependencies:</strong> <code>venv</code>, <code>requirements.txt</code>, or tools like <code>poetry</code>/<code>uv</code>.',
                '<strong>Git</strong> for version control — the real advantage of code-based ETL.',
                '<strong>Command-line parameters:</strong> <code>argparse</code>',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "import argparse\nap = argparse.ArgumentParser()\nap.add_argument('--env', default='dev')\nargs = ap.parse_args()\nprint(args.env)",
            },
            {
              t: 'p',
              h: "Environment variables: <code>os.environ.get('NAME', 'default')</code>.",
            },
          ],
          num: 'A19',
        },
        {
          title: 'Suggested next steps',
          blocks: [
            {
              t: 'ol',
              items: [
                '<strong>SQL</strong> (joins, window functions, CTEs) — daily bread for Data Engineers; practise with <code>sqlite3</code>.',
                "<strong>pandas deeper:</strong> <code>apply</code> vs vectorisation, <code>pd.to_datetime</code>, <code>pd.to_numeric(errors='coerce')</code>, string methods (<code>.str</code>), <code>pivot_table</code>, <code>concat</code>, dtypes and memory (<code>category</code>).",
                '<strong>AWS fundamentals:</strong> IAM, S3, Glue, Athena, Lambda, Redshift, CloudWatch.',
                '<strong>PySpark</strong> and <strong>Airflow</strong> (DAGs are Python — you can already read them).',
                '<strong>Project:</strong> build a small end-to-end pipeline — read a raw CSV/JSON, validate with reject files, transform with pandas or PySpark, write Parquet, schedule it, add logging and tests, keep it in Git.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Official references:</strong> the Python docs (https://docs.python.org/3/), the pandas docs (https://pandas.pydata.org/docs/), the boto3 docs (https://boto3.amazonaws.com/v1/documentation/api/latest/index.html), and PEP 8 (https://peps.python.org/pep-0008/).',
            },
            {
              t: 'p',
              h: '<em>End of the Python notes — Parts 1–4 complete. Consistency got you here; keep building, one small project at a time. 🎓</em>',
            },
          ],
          num: 'A20',
        },
      ],
    },
  ],
  carryIdeas: [
    'Process files that do not fit in memory with <code>pd.read_csv(..., chunksize=N)</code> and a chunk → transform → write loop (Day 28).',
    'An ETL pipeline is <strong>Extract → Transform → Load</strong>; add data-quality checks and handle failures explicitly (Day 29).',
    'pandas maps almost one-to-one onto SQL (filter ≈ <code>WHERE</code>, groupby ≈ <code>GROUP BY</code>, merge ≈ <code>JOIN</code>) — see the SQL ↔ pandas table on Day 27.',
  ],
};
