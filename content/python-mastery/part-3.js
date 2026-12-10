/**
 * 30-Day Python Mastery — Part 3
 * Content only: rendered by assets/js/views/python-part.js
 * Block types: p (k = tip|warn|clar|note), ul, ol, check, table, code, h4, note.
 */
export default {
  id: 'py-part-3',
  partNum: 3,
  shortTitle: 'Python Part 3: Tuples, Strings & Files',
  rangeLabel: 'Days 15–22',
  title: 'Python Part 3 — Tuples, Sets, Strings, Exceptions & Files (Days 15–22)',
  subtitle:
    'Complete the core toolkit (tuples, sets), solve text and number problems, make pipelines fail gracefully with exceptions, and handle files, modules and memory safely.',
  overview: {
    t: 'table',
    head: ['Day', 'Topic', 'Core question it answers'],
    rows: [
      ['15', 'Tuples', 'How do I store fixed data, return several values, and build composite keys?'],
      ['16', 'Sets (and frozensets)', 'How do I deduplicate, check membership fast, and compare datasets?'],
      [
        '17',
        'Strings — basics &amp; operations',
        'How do I clean, slice, split, join and format text (paths, file names)?',
      ],
      [
        '18',
        'Strings — problem solving &amp; data cleaning',
        'How do I solve classic string problems and normalise messy source data?',
      ],
      [
        '19',
        'Numbers &amp; logic',
        'How do I write prime/factorial/Fibonacci/digit logic and validate numeric input?',
      ],
      ['20', 'Exception handling', 'How do I make pipelines fail gracefully with clear messages?'],
      [
        '21',
        'Review &amp; self-test',
        'Can I combine strings, numbers and exceptions into validation functions?',
      ],
      [
        '22',
        'File handling, modules &amp; memory awareness',
        'How do I read/write files safely and avoid loading huge data into memory?',
      ],
    ],
  },
  notes: [
    '📌 <strong>Note:</strong> the material supplied for this part starts at <strong>Day 15</strong>; no Day 14 file was included, so these notes cover Days 15–22 exactly as provided.',
    '<strong>Legend</strong> 💡 = tip · ⚠️ = common pitfall · ✅ <strong>Clarification</strong> = a place where the original lesson was simplified, incomplete or inaccurate and has been corrected/refined · ➕ = extra enrichment beyond the lesson',
  ],
  introExtra: [],
  days: [
    {
      day: 15,
      title: 'Day 15 — Tuples',
      question: 'How do I store fixed data, return several values, and build composite keys?',
      sections: [
        {
          title: 'What is a tuple?',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>tuple</strong> is an <strong>ordered, immutable sequence</strong>. Once created, its items cannot be replaced, added or removed. Tuples signal clearly that data should stay <strong>fixed</strong>.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "db_config = ('prod-db.us-east.rds', 5439, 'prod_dw')\nprint(db_config[0])         # prod-db.us-east.rds",
            },
            {
              t: 'p',
              h: '➕ <strong>Creating tuples</strong>',
            },
            {
              t: 'ul',
              items: [
                'Parentheses are optional — it is the <strong>comma</strong> that makes a tuple: <code>t = 1, 2, 3</code>.',
                'Empty tuple: <code>()</code>. Convert from another iterable: <code>tuple([1, 2, 3])</code>.',
                'Tuples allow duplicates and mixed types, support indexing, slicing, <code>len()</code>, <code>in</code>, iteration, <code>+</code> (concatenation) and <code>*</code> (repetition).',
                'A tuple has only <strong>two methods</strong>: <code>count(x)</code> and <code>index(x)</code>.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'x = (1, 2, 2, 3)\nprint(x.count(2))      # 2\nprint(x.index(3))      # 3\nprint(x[1:3])          # (2, 2)\nprint(x + (4,))        # (1, 2, 2, 3, 4)',
            },
          ],
          num: '15.1',
        },
        {
          title: 'Immutability',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "db_config = ('prod-db.us-east.rds', 5439, 'prod_dw')\ndb_config[0] = 'dev-db.us-east.rds'",
            },
            {
              t: 'code',
              lang: 'text',
              code: "TypeError: 'tuple' object does not support item assignment",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification — immutability is "shallow".</strong> A tuple\'s <em>references</em> can\'t change, but if it contains a <strong>mutable</strong> object (e.g. a list), that inner object can still be modified: <code>t = (1, [2, 3]); t[1].append(4)</code> works → <code>(1, [2, 3, 4])</code>.',
              k: 'clar',
            },
          ],
          num: '15.2',
        },
        {
          title: 'Single-element tuple',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "single = (42,)\nprint(type(single))      # <class 'tuple'>\nprint(type((42)))        # <class 'int'>   ← no comma = just an integer in parentheses",
            },
          ],
          num: '15.3',
        },
        {
          title: 'Tuple unpacking',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "host, port, dbname = ('prod-db.us-east.rds', 5439, 'prod_dw')\nprint(host)      # prod-db.us-east.rds\nprint(port)      # 5439\nprint(dbname)    # prod_dw",
            },
            {
              t: 'p',
              h: 'The number of variables must match the number of items, otherwise <code>ValueError</code> (too many/not enough values to unpack).',
            },
            {
              t: 'p',
              h: '➕ <strong>More unpacking tricks</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "first, *rest = (1, 2, 3, 4)     # first = 1, rest = [2, 3, 4]  (starred name gets a LIST)\n_, status, *_ = ('job1', 'OK', 10, 20)   # \"_\" = a throwaway name by convention\na, b = 10, 20\na, b = b, a                      # swap: right side packs a tuple, left side unpacks it",
            },
          ],
          num: '15.4',
        },
        {
          title: 'Functions returning multiple values',
          blocks: [
            {
              t: 'p',
              h: 'When a function "returns several values", Python actually returns <strong>one tuple</strong>:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def get_job_result():\n    return 'SUCCEEDED', 498750, 147\n\nstatus, rows, duration = get_job_result()\nprint(f'Status: {status}')        # Status: SUCCEEDED\nprint(f'Rows: {rows}')            # Rows: 498750\nprint(f'Duration: {duration}s')   # Duration: 147s",
            },
          ],
          num: '15.5',
        },
        {
          title: 'Tuples as dictionary keys — and why (hashing)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "cache = {}\ncache[('us-east-1', 'prod', 'v2')] = {'rows': 500000}\nprint(cache)     # {('us-east-1', 'prod', 'v2'): {'rows': 500000}}",
            },
            {
              t: 'p',
              h: 'Dictionary keys (and set elements) must be <strong>hashable</strong>: an object must have a fixed <strong>hash value</strong> (<code>hash(obj)</code>, an integer used for fast lookup) for its whole lifetime, and equal objects must have equal hashes. Mutable containers like lists can change, so Python refuses to hash them:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "{[1, 2]: 'a'}      # TypeError: unhashable type: 'list'",
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification:</strong> the lesson says tuples can be keys \"because they are immutable\". More precisely, a tuple is hashable <strong>only if all its items are hashable</strong>. <code>hash((1, 'a'))</code> works, but <code>hash((1, [2]))</code> raises <code>TypeError: unhashable type: 'list'</code>.",
              k: 'clar',
            },
            {
              t: 'p',
              h: '➕ <strong>Hash facts</strong>',
            },
            {
              t: 'ul',
              items: [
                '<code>hash()</code> of <strong>strings</strong> is randomised per Python process (security feature, <code>PYTHONHASHSEED</code>), so string hashes differ between runs. Hashes of integers and tuples of integers are stable within a Python version.',
                'The tuple hashing algorithm <strong>changed in Python 3.8</strong>. For example, <code>hash((1, 2))</code> gives <code>-3550055125485641917</code> on Python 3.8+ (verified on 3.12), but the HackerRank sample shows <code>3713081631934410656</code>, a value from older Python versions. See §15.9.',
              ],
            },
          ],
          num: '15.6',
        },
        {
          title: 'Tuple vs list',
          blocks: [
            {
              t: 'table',
              head: ['Feature', 'List', 'Tuple'],
              rows: [
                ['Syntax', '<code>[]</code>', '<code>()</code>'],
                ['Ordered', 'Yes', 'Yes'],
                ['Mutable', 'Yes', 'No'],
                ['Can change values', 'Yes', 'No'],
                ['Can be a dict key', 'No', 'Yes (if all items hashable)'],
                [
                  'Methods',
                  'Many (<code>append</code>, <code>sort</code>, …)',
                  'Only <code>count</code>, <code>index</code>',
                ],
                ['Typical use', 'Data that grows/changes', 'Fixed data, records, return values'],
              ],
            },
            {
              t: 'p',
              h: '➕ Tuples are also slightly smaller in memory than lists and signal intent ("this record shouldn\'t change"). For readability when a tuple has many fields, <code>collections.namedtuple</code> (or <code>typing.NamedTuple</code>) lets you use names:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "from collections import namedtuple\nJob = namedtuple('Job', 'name status')\nj = Job('daily_ingest', 'SUCCEEDED')\nprint(j.name, j[1])      # daily_ingest SUCCEEDED",
            },
          ],
          num: '15.7',
        },
        {
          title: 'Data Engineering uses',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "customer_schema = ('customer_id', 'customer_name', 'purchase_amount', 'country')\nfor column in customer_schema:\n    print(column)",
            },
            {
              t: 'p',
              h: '<strong>Use a tuple for:</strong> database configuration, coordinates, fixed schemas/column order, function return values, composite cache keys, rows returned by database drivers (e.g. <code>psycopg2</code> and <code>sqlite3</code> return rows as tuples). <strong>Use a list for:</strong> records, file paths, logs and rows collected while processing.',
            },
          ],
          num: '15.8',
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
                'A tuple is an ordered, immutable sequence.',
                'Unlike a list, it cannot be modified after creation.',
                'Immutability protects fixed data from accidental change, communicates intent, and makes tuples hashable (when their items are).',
                'Lists are mutable, so their hash could change while stored in a dictionary — hence not allowed as keys.',
                'Three DE scenarios: (1) fixed database connection settings; (2) a cache/lookup keyed by <code>(region, env, job_name)</code>; (3) function results and DB rows such as <code>(status, rows, duration)</code>. (Also: fixed schema/column order.)',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Unpacking</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "# Part A\njob_result = ('daily_ingest', 'SUCCEEDED', 142, 'us-east-1')\njob_name, status, duration, region = job_result\nprint(f'Job Name: {job_name}')\nprint(f'Status: {status}')\nprint(f'Duration: {duration}')\nprint(f'Region: {region}')\n\n# Part B\ndef job_summary():\n    return 'daily_ingest', 'SUCCEEDED', 498750\n\nname, status, row_count = job_summary()\nprint(name, status, row_count)          # daily_ingest SUCCEEDED 498750\n\n# Part C\njob = ('daily_ingest', 'SUCCEEDED', 498750, 147)\nprint(f'Job Name: {job[0]}')            # Job Name: daily_ingest\nprint(f'Status: {job[1]}')              # Status: SUCCEEDED\nprint(f'Rows Processed: {job[2]}')      # Rows Processed: 498750\nprint(f'Duration: {job[3]} seconds')    # Duration: 147 seconds",
            },
            {
              t: 'p',
              h: '<strong>Q3 — Tuple rows → dictionaries</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def rows_to_dicts(columns, rows):\n    return [dict(zip(columns, row)) for row in rows]\n\ncolumns = ['id', 'name', 'email', 'country', 'salary']\nrows = [\n    (1001, 'Priya Sharma', 'priya@example.com', 'IN', 95000.0),\n    (1002, 'John Smith',   'john@example.com',  'US', 105000.0),\n    (1003, 'Aisha Khan',   'aisha@example.com', 'UK', 88000.0),\n]\nprint(rows_to_dicts(columns, rows))",
            },
            {
              t: 'code',
              lang: 'text',
              code: "[{'id': 1001, 'name': 'Priya Sharma', 'email': 'priya@example.com', 'country': 'IN', 'salary': 95000.0},\n {'id': 1002, 'name': 'John Smith', 'email': 'john@example.com', 'country': 'US', 'salary': 105000.0},\n {'id': 1003, 'name': 'Aisha Khan', 'email': 'aisha@example.com', 'country': 'UK', 'salary': 88000.0}]",
            },
            {
              t: 'p',
              h: '(Printed on one line by Python; wrapped here for readability.)',
            },
            {
              t: 'p',
              h: "<em>Why dictionaries?</em> <code>row['email']</code> is self-describing, whereas <code>row[2]</code> depends on remembering column positions. Dictionaries survive column re-ordering, map directly to JSON, and make transformation/validation code easier to read and maintain. Note <code>zip</code> stops at the shorter input, so check column/value counts match.",
            },
            {
              t: 'p',
              h: '<strong>Bonus — Tuple as key</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "job_cache = {}\njob_cache[('us-east-1', 'prod', 'daily_ingest')] = {'status': 'SUCCEEDED', 'rows': 498750}\nprint(job_cache[('us-east-1', 'prod', 'daily_ingest')])\n# {'status': 'SUCCEEDED', 'rows': 498750}",
            },
            {
              t: 'p',
              h: '<strong>HackerRank — Tuples</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'n = int(input())\ninteger_list = map(int, input().split())\nt = tuple(integer_list)\nprint(hash(t))',
            },
            {
              t: 'p',
              h: "⚠️ <strong>Version note:</strong> the sample output (<code>3713081631934410656</code> for <code>1 2</code>) corresponds to the pre-3.8 tuple-hash algorithm. If your local Python 3.8+ prints a different number for the same input, that is expected. If the platform's judge rejects a correct solution, check the <strong>language/version selector</strong> — this specific problem is reportedly accepted only under the interpreter whose hash values match the expected output (e.g. PyPy3). Hash values of tuples are an implementation detail and should never be relied on in real code.",
              k: 'warn',
            },
          ],
          num: '15.9',
          sol: true,
        },
      ],
      takeaways: [
        'Tuple = ordered, immutable; comma creates it; <code>(42,)</code> for single item.',
        'Unpack with <code>a, b, c = t</code>; multiple return values are tuples; swap via <code>a, b = b, a</code>.',
        'Tuples are hashable (if their items are) → usable as dict keys and set items.',
        'Use tuples for fixed data, lists for changing data.',
      ],
    },
    {
      day: 16,
      title: 'Day 16 — Sets and Frozen Sets',
      question: 'How do I deduplicate, check membership fast, and compare datasets?',
      sections: [
        {
          title: 'What is a set?',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>set</strong> is an <strong>unordered collection of unique, hashable values</strong>.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'ids = {101, 102, 103, 101, 102}\nprint(ids)         # {101, 102, 103}',
            },
            {
              t: 'ul',
              items: [
                'Duplicates are removed automatically (a set decides "duplicate" using hash + equality).',
                "No indexing/slicing: <code>{1, 2}[0]</code> → <code>TypeError: 'set' object is not subscriptable</code>.",
                'Elements must be hashable: <code>{(1, 2)}</code> is fine; <code>{[1, 2]}</code> raises <code>TypeError</code>.',
                'Sets are mutable (you can add/remove elements), but their elements must be immutable/hashable.',
                '⚠️ <strong>Empty set is <code>set()</code></strong>, not <code>{}</code> (that is an empty dictionary).',
              ],
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification — order is not guaranteed.</strong> The lesson prints sets in tidy increasing order (e.g. <code>{103, 104, 105}</code>), which often happens for small integers, but <strong>Python makes no promise about set order</strong>. For example, on Python 3.12 the Day 16 bonus answer printed as <code>{8, 4, 7}</code> rather than <code>{4, 7, 8}</code>. Use <code>sorted(my_set)</code> whenever you need a stable order.',
              k: 'clar',
            },
          ],
          num: '16.1',
        },
        {
          title: 'Create a set from a list (deduplicate)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'records = [101, 101, 102, 103, 103, 104]\nunique_records = set(records)\nprint(unique_records)     # {101, 102, 103, 104}',
            },
            {
              t: 'p',
              h: "➕ <code>set(list)</code> <strong>loses the original order</strong>. To remove duplicates <strong>and keep order</strong>: <code>list(dict.fromkeys(records))</code> (dictionaries preserve insertion order since 3.7). Also: <code>set('hello')</code> → <code>{'h', 'e', 'l', 'o'}</code>.",
            },
          ],
          num: '16.2',
        },
        {
          title: 'Fast membership checks',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'processed_ids = {101, 102, 103}\nincoming_id = 102\n\nif incoming_id in processed_ids:\n    print("Already processed")      # ← printed\nelse:\n    print("New record")',
            },
            {
              t: 'p',
              h: '<strong>Why sets are faster than lists for <code>x in collection</code>:</strong> a list must compare against items one by one (O(n)); a set hashes the value and jumps (almost) directly to its slot — <strong>O(1) on average</strong> (✅ the lesson says "O(1)"; precisely, <em>average-case</em>, with a rare worst case of O(n) when many hashes collide).',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'ids_list = list(range(1, 1000001))\nprint(999999 in ids_list)      # slow: scans the list\nids_set = set(ids_list)\nprint(999999 in ids_set)       # fast: hash lookup',
            },
            {
              t: 'p',
              h: "💡 Build the set <strong>once</strong>, then reuse it for many lookups — converting a list to a set costs O(n) each time, so don't rebuild it inside a loop.",
              k: 'tip',
            },
          ],
          num: '16.3',
        },
        {
          title: 'Set operations',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'processed = {101, 102, 103, 104, 105}\nincoming  = {103, 104, 105, 106, 107}\n\nprint(processed & incoming)    # {103, 104, 105}                         intersection\nprint(processed | incoming)    # {101, 102, 103, 104, 105, 106, 107}     union\nprint(processed - incoming)    # {101, 102}                              difference\nprint(incoming - processed)    # {106, 107}\nprint(processed ^ incoming)    # {101, 102, 106, 107}                    symmetric difference',
            },
            {
              t: 'table',
              head: ['Operator', 'Name', 'Meaning', 'Method form'],
              rows: [
                [
                  '<code>&amp;</code>',
                  'Intersection',
                  'In <strong>both</strong> sets',
                  '<code>a.intersection(b)</code>',
                ],
                ['<code>|</code>', 'Union', 'In <strong>either</strong> set', '<code>a.union(b)</code>'],
                [
                  '<code>-</code>',
                  'Difference',
                  'In <code>a</code> but <strong>not</strong> in <code>b</code>',
                  '<code>a.difference(b)</code>',
                ],
                [
                  '<code>^</code>',
                  'Symmetric difference',
                  'In one set but <strong>not both</strong>',
                  '<code>a.symmetric_difference(b)</code>',
                ],
                [
                  '<code>&lt;=</code> / <code>&lt;</code>',
                  'Subset / proper subset',
                  'All items of <code>a</code> are in <code>b</code>',
                  '<code>a.issubset(b)</code>',
                ],
                [
                  '<code>&gt;=</code> / <code>&gt;</code>',
                  'Superset / proper superset',
                  '<code>a</code> contains all of <code>b</code>',
                  '<code>a.issuperset(b)</code>',
                ],
                ['—', 'Disjoint', 'No items in common', '<code>a.isdisjoint(b)</code>'],
              ],
            },
            {
              t: 'p',
              h: '➕ The <strong>operators</strong> require both sides to be sets (<code>{1, 2} | [3]</code> → <code>TypeError</code>); the <strong>method</strong> forms accept any iterable (<code>{1, 2}.union([3, 4])</code> → <code>{1, 2, 3, 4}</code>).',
            },
          ],
          num: '16.4',
        },
        {
          title: 'Other set methods ➕',
          blocks: [
            {
              t: 'table',
              head: ['Method', 'Effect'],
              rows: [
                ['<code>add(x)</code>', 'Add one element'],
                ['<code>update(iterable)</code>', 'Add many elements'],
                [
                  '<code>remove(x)</code>',
                  'Remove <code>x</code>; <strong>raises <code>KeyError</code></strong> if missing',
                ],
                ['<code>discard(x)</code>', 'Remove <code>x</code>; <strong>no error</strong> if missing'],
                ['<code>pop()</code>', 'Remove and return an <strong>arbitrary</strong> element'],
                ['<code>clear()</code>', 'Remove everything'],
              ],
            },
            {
              t: 'p',
              h: '<strong>Set comprehension:</strong> <code>{x for x in range(5) if x % 2 == 0}</code> → <code>{0, 2, 4}</code>.',
            },
          ],
          num: '16.5',
        },
        {
          title: 'Frozen sets ➕ (the lesson title mentions them, but the lesson text does not cover them)',
          blocks: [
            {
              t: 'p',
              h: 'A <strong><code>frozenset</code></strong> is the <strong>immutable, hashable</strong> version of a set.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "fs = frozenset({1, 2})\nprint(fs)                    # frozenset({1, 2})\nprint({1, 2} == fs)          # True   (same elements → equal)\nfs.add(3)                    # AttributeError: 'frozenset' object has no attribute 'add'\nprint({fs: 'key'})           # {frozenset({1, 2}): 'key'}  ← usable as a dict key\nprint({frozenset({1}), frozenset({1})})   # {frozenset({1})}  ← can be a set element; dedupes\nprint(fs | {3})              # frozenset({1, 2, 3})  ← operations return a NEW frozenset",
            },
            {
              t: 'p',
              h: 'Use it when you need a set that can be a <strong>dictionary key</strong> or an <strong>element of another set</strong> (e.g. a group of columns forming a composite key), or when you want to guarantee a set of reference values is never changed.',
            },
          ],
          num: '16.6',
        },
        {
          title: 'Data Engineering examples',
          blocks: [
            {
              t: 'p',
              h: '<strong>Find new records (incremental load)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'processed_ids = {101, 102, 103, 104}\nincoming_ids  = {103, 104, 105, 106}\nnew_ids = incoming_ids - processed_ids\nprint(new_ids)         # {105, 106}',
            },
            {
              t: 'p',
              h: '<strong>Find common records (reconciliation)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'source_ids = {201, 202, 203, 204}\ntarget_ids = {203, 204, 205, 206}\nprint(source_ids & target_ids)    # {203, 204}',
            },
            {
              t: 'p',
              h: '➕ Sets are also used for: missing-file/partition detection, unique-value checks, and comparing column lists between schemas (<code>set(source_cols) - set(target_cols)</code>). For extremely large ID sets (hundreds of millions), holding everything in Python memory is impractical — use a SQL/Spark <strong>anti-join</strong> instead (Day 22 memory awareness).',
            },
          ],
          num: '16.7',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong> A set is an unordered collection of unique hashable elements. It removes duplicates because membership is decided by hash and equality — adding an equal element does nothing. <code>x in my_set</code> is faster because it hashes <code>x</code> and goes to the right slot (O(1) average) rather than scanning every item (O(n)). Use a set instead of a list when uniqueness, fast lookups, or comparing groups matter — e.g. checking 500,000 incoming IDs against millions of processed IDs.',
            },
            {
              t: 'p',
              h: '<strong>Q2 — Compare two sets</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'yesterday_ids = {1001, 1002, 1003, 1004, 1005}\ntoday_ids     = {1003, 1004, 1005, 1006, 1007}\n\nprint(yesterday_ids & today_ids)          # on both days:      {1003, 1004, 1005}\nprint(today_ids - yesterday_ids)          # new today:         {1006, 1007}\nprint(yesterday_ids - today_ids)          # yesterday only:    {1001, 1002}\nprint(yesterday_ids | today_ids)          # all unique IDs:    {1001, 1002, 1003, 1004, 1005, 1006, 1007}\nprint({1003, 1004} <= today_ids)          # True   (same as .issubset)',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Remove duplicates</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'customer_ids = [101, 102, 101, 103, 104, 102, 105]\nprint(set(customer_ids))      # {101, 102, 103, 104, 105}',
            },
            {
              t: 'p',
              h: '<em>Why dedupe before loading:</em> duplicates inflate counts and totals, create inconsistent joins, and waste storage. In a warehouse such as <strong>Amazon Redshift</strong>, primary-key and unique constraints are <strong>informational only — they are not enforced</strong>, so duplicate rows would load silently; deduplication must be done by your pipeline.',
            },
            {
              t: 'p',
              h: '<strong>Q4 — Incremental load</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def find_new_records(existing_ids_set, incoming_ids):\n    return [i for i in incoming_ids if i not in existing_ids_set]\n\nexisting_ids_set = {101, 102, 103, 104}\nincoming_ids = [103, 104, 105, 106, 107]\nprint(find_new_records(existing_ids_set, incoming_ids))     # [105, 106, 107]',
            },
            {
              t: 'p',
              h: "Build <code>existing_ids_set</code> <strong>once</strong> before calling the function (not per record). The list comprehension preserves the incoming order (and any duplicates inside <code>incoming_ids</code>); use <code>list(dict.fromkeys(...))</code> on the result to also dedupe in order, or <code>incoming - existing</code> if order doesn't matter. <em>Why a set:</em> each <code>i not in existing_ids_set</code> check is O(1) on average, so the whole job is roughly O(n) instead of O(n × m) with a list.",
            },
            {
              t: 'p',
              h: '<strong>Bonus — Missing partitions</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'expected = set(range(1, 11))\nreceived = {1, 2, 3, 5, 6, 9, 10}\nprint(expected - received)             # {4, 7, 8}   (display order may vary)\nprint(sorted(expected - received))     # [4, 7, 8]   (guaranteed order)',
            },
          ],
          num: '16.8',
          sol: true,
        },
      ],
      takeaways: [
        'Sets: unique, unordered, hashable elements; <code>set()</code> for empty; no indexing.',
        'Fast membership (O(1) average); deduplicate with <code>set(list)</code>.',
        '<code>&amp; | - ^</code> plus subset/superset/disjoint tests compare datasets.',
        '<code>frozenset</code> = immutable, hashable set. Never rely on set display order.',
      ],
    },
    {
      day: 17,
      title: 'Day 17 — Strings: Basics and Operations',
      question: 'How do I clean, slice, split, join and format text (paths, file names)?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'Strings hold S3 paths, file names, API responses, SQL, JSON payloads, configs and logs.',
            },
          ],
        },
        {
          title: 'Immutable sequences — indexing and slicing',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "s = 'Hello, Data Engineering!'\n\nprint(s[0])        # H\nprint(s[-1])       # !\nprint(s[7:11])     # Data\nprint(s[::-1])     # !gnireenignE ataD ,olleH   (reversed)\nprint(len(s))      # 24",
            },
            {
              t: 'ul',
              items: [
                'A string is an <strong>immutable sequence of characters</strong>; string methods <strong>return new strings</strong> and never change the original.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "s[0] = 'h'      # TypeError: 'str' object does not support item assignment",
            },
            {
              t: 'p',
              h: 'To "change" a string, build a new one: <code>s = \'h\' + s[1:]</code>.',
            },
          ],
          num: '17.1',
        },
        {
          title: 'Important methods (cleaning, checking)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "path = '  s3://MY-BUCKET/raw/customers.CSV  '\n\nprint(path.strip())                           # s3://MY-BUCKET/raw/customers.CSV\nprint(path.lower())                           #   s3://my-bucket/raw/customers.csv\nprint(path.replace('raw', 'processed'))       #   s3://MY-BUCKET/processed/customers.CSV\nprint(path.startswith('s3'))                  # False  (leading spaces!)\nprint(path.strip().startswith('s3'))          # True\nprint(path.strip().lower().endswith('.csv'))  # True",
            },
            {
              t: 'table',
              head: ['Method', 'What it does'],
              rows: [
                [
                  '<code>strip()</code> / <code>lstrip()</code> / <code>rstrip()</code>',
                  'Remove whitespace from both / left / right ends',
                ],
                [
                  '<code>lower()</code> / <code>upper()</code> / <code>title()</code> / <code>swapcase()</code>',
                  'Change case',
                ],
                [
                  '<code>replace(old, new)</code>',
                  'Replace <strong>all</strong> occurrences (optional 3rd argument limits the count)',
                ],
                [
                  '<code>startswith()</code> / <code>endswith()</code>',
                  'Prefix / suffix test (return <code>True</code>/<code>False</code>)',
                ],
                ['<code>split()</code> / <code>join()</code>', 'Break into list / combine list into string'],
                ['<code>count(sub)</code>', 'Number of non-overlapping occurrences'],
                ['<code>find(sub)</code>', 'Index of first match, or <strong>-1</strong>'],
              ],
            },
            {
              t: 'p',
              h: '➕ <strong>Extra details</strong>',
            },
            {
              t: 'ul',
              items: [
                "<code>strip('xyz')</code> removes <strong>any of those characters</strong> from the ends (not the substring): <code>'abcba'.strip('ab')</code> → <code>'c'</code>.",
                "<code>startswith</code>/<code>endswith</code> accept a <strong>tuple</strong> of options: <code>name.endswith(('.csv', '.tsv'))</code>.",
                '<code>index(sub)</code> is like <code>find</code> but raises <code>ValueError</code> when not found.',
                "<code>split()</code> with <strong>no argument</strong> splits on any whitespace and discards empty pieces (<code>'a  b'.split()</code> → <code>['a', 'b']</code>), whereas <code>'a  b'.split(' ')</code> → <code>['a', '', 'b']</code>.",
                "Other useful ones: <code>zfill(3)</code> (<code>'7'</code> → <code>'007'</code>), <code>partition('=')</code> (<code>'k=v=w'</code> → <code>('k', '=', 'v=w')</code>), <code>isdigit()</code>, <code>isalpha()</code>, <code>isalnum()</code>, <code>isupper()</code>, <code>islower()</code>.",
                '<code>str.removeprefix()/removesuffix()</code> exist in Python 3.9+.',
              ],
            },
          ],
          num: '17.2',
        },
        {
          title: '<code>split()</code> and <code>join()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "path = 's3://bucket/raw/data'\nparts = path.split('/')\nprint(parts)                  # ['s3:', '', 'bucket', 'raw', 'data']\nnew_path = '/'.join(parts)\nprint(new_path)               # s3://bucket/raw/data",
            },
            {
              t: 'p',
              h: "<code>'/'.join(list)</code> — the <strong>separator</strong> string calls <code>join</code>, and the list must contain strings. <code>''.join(chars)</code> glues characters without a separator. DE use: split an S3 path, change a folder, rebuild it.",
            },
          ],
          num: '17.3',
        },
        {
          title: '<code>count()</code> and <code>find()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "path = 's3://bucket/raw/customer/customer.csv'\nprint(path.count('/'))         # 5\nprint(path.find('raw'))        # 12\nprint(path.find('processed'))  # -1  (not found)",
            },
          ],
          num: '17.4',
        },
        {
          title: 'f-strings',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "job = 'customer_ingest'\nrows = 498750\nsecs = 147\n\nprint(f'Job: {job} | Rows: {rows:,} | Duration: {secs}s')\n# Job: customer_ingest | Rows: 498,750 | Duration: 147s\nprint(f'Duration: {secs/60:.1f} mins')\n# Duration: 2.5 mins",
            },
            {
              t: 'ul',
              items: [
                '<code>{rows:,}</code> → thousands separator; <code>{x:.1f}</code> → 1 decimal place; ➕ <code>{x:.2%}</code> → percentage; <code>{n:05d}</code> → zero-padded; <code>{name!r}</code> → <code>repr()</code>; <code>{x=}</code> (3.8+) prints <code>x=value</code> for debugging.',
              ],
            },
          ],
          num: '17.5',
        },
        {
          title: 'Count vowels / count words',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "text = 'Amazon Web Services Glue Pipeline'\n\nvowels = 0\nfor ch in text.lower():\n    if ch in 'aeiou':\n        vowels += 1\nprint(vowels)                 # 13\n\nprint(len(text.split()))      # 5",
            },
          ],
          num: '17.6',
        },
        {
          title: 'Validate file type',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "file_name = 'customers.csv'\nif file_name.endswith('.csv'):\n    print('Process file')\nelse:\n    print('Skip file')",
            },
          ],
          num: '17.7',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: "<strong>Q1 — Concepts</strong> <em>Immutable</em> = a string object can't be altered in place; operations create new strings. Proof: <code>s[0] = 'x'</code> raises <code>TypeError</code>, and <code>s.upper()</code> leaves <code>s</code> unchanged. Six useful methods:",
            },
            {
              t: 'table',
              head: ['Method', 'Practical use'],
              rows: [
                ['<code>strip()</code>', 'Remove stray spaces from CSV fields/column names'],
                ['<code>lower()</code> / <code>upper()</code>', 'Standardise emails, country codes'],
                ['<code>replace()</code>', 'Change <code>raw</code> → <code>processed</code> in S3 paths'],
                ['<code>split()</code>', 'Break paths/log lines into parts'],
                ['<code>join()</code>', 'Rebuild paths or build delimited text'],
                [
                  '<code>startswith()</code> / <code>endswith()</code>',
                  'Validate prefixes (<code>s3://</code>) and file types (<code>.csv</code>)',
                ],
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — String operations</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "# A — reverse without reversed()\ntext = 'data_pipeline_v2'\nprint(text[::-1])                    # 2v_enilepip_atad\n\nreversed_text = ''\nfor ch in text:\n    reversed_text = ch + reversed_text\nprint(reversed_text)                 # 2v_enilepip_atad\n\n# B — count vowels\nsentence = 'Amazon Web Services Glue Pipeline'\ncount = 0\nfor ch in sentence.lower():\n    if ch in 'aeiou':\n        count += 1\nprint(count)                         # 13\n\n# C — count words\nprint(len('Extract Transform and Load is the ETL process'.split()))   # 8\n\n# D — f-string\njob, status, rows, secs = 'customer_load', 'SUCCEEDED', 498750, 147\nprint(f'Job: {job} | Status: {status} | Rows: {rows:,} | Duration: {secs/60:.1f} mins')\n# Job: customer_load | Status: SUCCEEDED | Rows: 498,750 | Duration: 2.5 mins",
            },
            {
              t: 'p',
              h: '<strong>Q3 — Parse an S3 path</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def parse_s3_path(path):\n    parts = path.replace('s3://', '', 1).split('/')\n    return {\n        'bucket_name':   parts[0],\n        'folder_prefix': '/'.join(parts[1:-4]),\n        'date_string':   '/'.join(parts[-4:-1]),\n        'filename':      parts[-1],\n    }\n\nprint(parse_s3_path('s3://my-company-data/raw/customers/2024/01/15/batch_001.csv'))\n# {'bucket_name': 'my-company-data', 'folder_prefix': 'raw/customers',\n#  'date_string': '2024/01/15', 'filename': 'batch_001.csv'}",
            },
            {
              t: 'p',
              h: "Logic: remove <code>s3://</code>, split on <code>/</code> → <code>[bucket, raw, customers, 2024, 01, 15, file]</code>; bucket is the first part, filename the last, the date is the three folders before the filename, and the prefix is everything in between. ➕ This assumes the layout <code>…/YYYY/MM/DD/file</code>. For robust URL parsing, <code>urllib.parse.urlparse('s3://bucket/key')</code> returns <code>netloc</code> (bucket) and <code>path</code> (key with leading <code>/</code>).",
            },
            {
              t: 'p',
              h: '<em>Why path parsing is common:</em> partitions, buckets and dates are encoded in object keys, so pipelines extract them to route files, filter by date, validate naming conventions and build output locations.',
            },
          ],
          num: '17.8',
          sol: true,
        },
        {
          title: 'HackerRank / LeetCode practice',
          blocks: [
            {
              t: 'p',
              h: '<strong>sWAP cASE</strong> — swap upper/lower case, leave other characters unchanged:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def swap_case(s):\n    return \'\'.join(c.lower() if c.isupper() else c.upper() for c in s)\n\nprint(swap_case(\'HackerRank.com presents "Pythonist 2"\'))\n# hACKERrANK.COM PRESENTS "pYTHONIST 2"',
            },
            {
              t: 'p',
              h: '(Built-in shortcut: <code>s.swapcase()</code>.)',
            },
            {
              t: 'p',
              h: '<strong>String Split and Join</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def split_and_join(line):\n    return '-'.join(line.split())\n\nprint(split_and_join('this is a string'))     # this-is-a-string",
            },
            {
              t: 'p',
              h: '<strong>Longest Common Prefix</strong> — shrink the candidate prefix until every string starts with it:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def longest_common_prefix(strs):\n    prefix = strs[0]\n    for word in strs[1:]:\n        while not word.startswith(prefix):\n            prefix = prefix[:-1]\n    return prefix\n\nprint(longest_common_prefix(['flower', 'flow', 'flight']))             # fl\nprint(repr(longest_common_prefix(['dog', 'racecar', 'car'])))          # ''\nprint(longest_common_prefix(['interview', 'inter', 'internal']))       # inter\nprint(longest_common_prefix(['abc']))                                  # abc",
            },
            {
              t: 'p',
              h: "Walkthrough for <code>['flower','flow','flight']</code>: prefix <code>flower</code> → <code>flow</code> fits \"flow\" → for \"flight\" shrink <code>flow</code>→<code>flo</code>→<code>fl</code> → result <code>fl</code>. The loop always terminates because every string starts with the empty string <code>''</code>. ➕ <code>os.path.commonprefix(list)</code> does the same character-wise.",
            },
          ],
          num: '17.9',
          sol: true,
        },
      ],
      takeaways: [
        'Strings are immutable sequences; indexing, slicing (<code>[::-1]</code>) and methods return <strong>new</strong> strings.',
        'Core toolkit: <code>strip, lower/upper, replace, startswith/endswith, split/join, count, find</code>.',
        'f-strings with format specs (<code>:,</code>, <code>:.1f</code>) build clean messages.',
        'Path/filename parsing is everyday Data Engineering work.',
      ],
    },
    {
      day: 18,
      title: 'Day 18 — Strings: Problem Solving and Data Cleaning',
      question: 'How do I solve classic string problems and normalise messy source data?',
      sections: [
        {
          title: 'Palindrome check',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "def is_palindrome(s):\n    cleaned = s.lower().replace(' ', '')\n    return cleaned == cleaned[::-1]\n\nprint(is_palindrome('madam'))                        # True\nprint(is_palindrome('A man a plan a canal Panama'))  # True\nprint(is_palindrome('data'))                         # False",
            },
            {
              t: 'p',
              h: '✅ <strong>Correction:</strong> the lesson shows <code>is_palindrome(\'A man a plan a canal\')</code> printing <code>True</code>. It actually prints <strong><code>False</code></strong>: the cleaned text <code>amanaplanacanal</code> reversed is <code>lanacanalpanama</code>. The famous palindrome is the full phrase <strong>"A man a plan a canal Panama"</strong> (which is why the assignment tests with that).',
              k: 'clar',
            },
            {
              t: 'p',
              h: '<strong>How it works:</strong> (1) clean — lowercase and drop spaces; (2) reverse with slicing <code>[::-1]</code>; (3) compare with <code>==</code>.',
            },
            {
              t: 'p',
              h: "⚠️ <strong>Limitation:</strong> this version removes only spaces. Punctuation breaks it — <code>'A man, a plan, a canal: Panama'</code> returns <code>False</code>. A more robust cleaner keeps only letters/digits:",
              k: 'warn',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def is_palindrome_robust(s):\n    cleaned = ''.join(ch.lower() for ch in s if ch.isalnum())\n    return cleaned == cleaned[::-1]\n\nprint(is_palindrome_robust('A man, a plan, a canal: Panama'))   # True",
            },
          ],
          num: '18.1',
        },
        {
          title: 'Anagram check',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "def are_anagrams(s1, s2):\n    return sorted(s1.lower()) == sorted(s2.lower())\n\nprint(are_anagrams('listen', 'silent'))   # True\nprint(are_anagrams('earth', 'heart'))     # True\nprint(are_anagrams('python', 'spark'))    # False",
            },
            {
              t: 'p',
              h: "<strong>How it works:</strong> <code>sorted(string)</code> returns a <strong>list of its characters in order</strong>. Anagrams have the same characters in different order, so their sorted lists are equal. (<code>are_anagrams('hello','world')</code> → <code>False</code>.)",
            },
            {
              t: 'p',
              h: '➕ Sorting costs O(n log n). A <code>Counter</code> comparison, <code>Counter(a.lower()) == Counter(b.lower())</code>, is O(n). Neither version ignores spaces/punctuation unless you clean first.',
            },
          ],
          num: '18.2',
        },
        {
          title: 'First non-repeating character',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "from collections import Counter\n\ndef first_non_repeating(s):\n    counts = Counter(s)\n    for ch in s:\n        if counts[ch] == 1:\n            return ch\n    return None\n\nprint(first_non_repeating('aabbcddeff'))     # c",
            },
            {
              t: 'p',
              h: '<strong>What problem <code>Counter</code> solves:</strong> it counts every character in <strong>one pass</strong>, so you can then scan the string <strong>in its original order</strong> and return the first character whose count is 1 — (two passes in total) instead of re-counting each character repeatedly (O(n²)). The string is scanned again (not the Counter) because the original order matters.',
            },
          ],
          num: '18.3',
        },
        {
          title: 'Extract digits',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "text = 'job_run_123_attempt_4'\ndigits = []\nfor ch in text:\n    if ch.isdigit():\n        digits.append(int(ch))\nprint(digits)          # [1, 2, 3, 4]",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                'This extracts <strong>individual digits</strong> (<code>[1, 2, 3, 4]</code>), as the assignment asks. If you want the <strong>numbers</strong> embedded in the text (run <code>123</code>, attempt <code>4</code>), use a regular expression: ',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "import re\nprint([int(n) for n in re.findall(r'\\d+', 'job_run_123_attempt_4')])   # [123, 4]",
            },
            {
              t: 'ul',
              items: [
                "<code>isdigit()</code> also returns <code>True</code> for some Unicode characters that <code>int()</code> cannot convert, e.g. <code>'²'.isdigit()</code> is <code>True</code> but <code>int('²')</code> raises <code>ValueError</code>. <code>isdecimal()</code> is stricter (<code>'²'.isdecimal()</code> → <code>False</code>) and is safer before calling <code>int()</code>.",
              ],
            },
          ],
          num: '18.4',
        },
        {
          title: 'Data cleaning for Data Engineering',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "def normalize_column_name(col):\n    return col.strip().lower().replace(' ', '_').replace('-', '_')\n\nfor c in ['  Customer_ID  ', 'REVENUE_USD', 'date of birth', 'Order-Count']:\n    print(normalize_column_name(c))\n# customer_id\n# revenue_usd\n# date_of_birth\n# order_count\n\ndef normalize_email(email):       return email.strip().lower()\ndef normalize_country(country):   return country.strip().upper()\ndef clean_file_name(name):        return name.strip().lower().replace(' ', '_')\n\nprint(normalize_email('  ALICE@EXAMPLE.COM  '))           # alice@example.com\nprint(normalize_country(' us '))                          # US\nprint(clean_file_name(' Customer Orders Jan.csv '))       # customer_orders_jan.csv",
            },
            {
              t: 'p',
              h: '<strong>Why normalise column names (Q1d / Q3 model answer):</strong> consistent names (lowercase, underscores, no spaces/special characters) avoid quoting problems in SQL, prevent duplicate/mismatched columns (<code>Customer_ID</code> vs <code>customer_id</code>), make queries and joins predictable, and prevent downstream data-quality errors. SQL warehouses treat identifiers case-insensitively by default (Amazon Redshift folds unquoted names to lowercase; Snowflake to uppercase), and spaces or hyphens force awkward quoting.',
            },
            {
              t: 'p',
              h: '➕ <strong>More robust cleaning with a regular expression</strong> (also collapses repeated separators and strips unusual characters):',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import re\ndef normalize_column_name_v2(col):\n    return re.sub(r'[^0-9a-z]+', '_', col.strip().lower()).strip('_')\n\nprint(normalize_column_name_v2(' Customer  ID/ (USD) '))   # customer_id_usd",
            },
            {
              t: 'p',
              h: 'In production you would also handle names that start with a digit, duplicates after normalisation, and reserved words.',
            },
          ],
          num: '18.5',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q2</strong> — functions above, with tests:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(is_palindrome('A man a plan a canal Panama'))   # True\nprint(are_anagrams('listen', 'silent'))               # True\nprint(are_anagrams('hello', 'world'))                 # False\nprint(first_non_repeating('aabbcddeff'))              # c\nprint([int(c) for c in 'job_run_123_attempt_4' if c.isdigit()])   # [1, 2, 3, 4]",
            },
            {
              t: 'p',
              h: '<strong>Q3</strong> — the four test inputs normalise to <code>customer_id</code>, <code>revenue_usd</code>, <code>date_of_birth</code>, <code>order_count</code>.',
            },
            {
              t: 'p',
              h: '<strong>HackerRank — Mutations</strong> (strings are immutable, so build a new string):',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def mutate_string(string, position, character):\n    return string[:position] + character + string[position + 1:]\n\nprint(mutate_string('abracadabra', 5, 'k'))     # abrackdabra",
            },
            {
              t: 'p',
              h: "(Alternative: convert to a list, change the item, <code>''.join(...)</code> back.)",
            },
            {
              t: 'p',
              h: '<strong>HackerRank — String Validators</strong> — the string methods test the <strong>whole</strong> string, but the task asks whether <strong>any</strong> character qualifies, so use <code>any()</code>:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 's = input()\nprint(any(c.isalnum() for c in s))\nprint(any(c.isalpha() for c in s))\nprint(any(c.isdigit() for c in s))\nprint(any(c.islower() for c in s))\nprint(any(c.isupper() for c in s))',
            },
            {
              t: 'p',
              h: "(For input <code>qA2</code> every line prints <code>True</code>.) Difference: <code>isalpha()</code> → letters only; <code>isalnum()</code> → letters <strong>or</strong> digits (<code>'abc1'.isalpha()</code> is <code>False</code>, <code>'abc1'.isalnum()</code> is <code>True</code>). <code>isdigit()</code> is useful for validating numeric IDs.",
            },
            {
              t: 'p',
              h: '<strong>LeetCode — First Unique Character</strong> (returns an index):',
            },
            {
              t: 'code',
              lang: 'python',
              code: "from collections import Counter\n\ndef first_uniq_char(s):\n    counts = Counter(s)\n    for index, ch in enumerate(s):\n        if counts[ch] == 1:\n            return index\n    return -1\n\nprint(first_uniq_char('leetcode'))        # 0\nprint(first_uniq_char('loveleetcode'))    # 2\nprint(first_uniq_char('aabb'))            # -1\nprint(first_uniq_char('z'))               # 0",
            },
            {
              t: 'p',
              h: "<code>enumerate</code> supplies index <strong>and</strong> character in one loop. Two passes are needed because a character's uniqueness is only known after the <strong>whole</strong> string has been counted.",
            },
          ],
          num: '18.6',
          sol: true,
        },
      ],
      takeaways: [
        'Palindrome = clean + reverse + compare; anagram = compare sorted characters (or Counters); first-unique = <code>Counter</code> + second scan.',
        'Clean data with <code>strip/lower/upper/replace</code>; normalise column names, emails, country codes, file names.',
        'Use <code>any()</code> with <code>isalpha/isdigit/...</code> for "contains" checks; know <code>isdecimal</code> vs <code>isdigit</code>.',
      ],
    },
    {
      day: 19,
      title: 'Day 19 — Numbers and Logic',
      question: 'How do I write prime/factorial/Fibonacci/digit logic and validate numeric input?',
      sections: [
        {
          title: 'Odd or even',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(10))    # True\nprint(is_even(7))     # False',
            },
          ],
          num: '19.1',
        },
        {
          title: 'Prime numbers',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>prime</strong> has exactly two factors: <strong>1 and itself</strong> (so 1 is <strong>not</strong> prime; 2 is the smallest prime).',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import math\n\ndef is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(math.sqrt(n)) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(2))     # True\nprint(is_prime(17))    # True\nprint(is_prime(20))    # False',
            },
            {
              t: 'p',
              h: 'Assignment tests: <code>is_prime</code> on <code>1, 2, 7, 15, 17, 25</code> → <code>False, True, True, False, True, False</code>.',
            },
            {
              t: 'p',
              h: "<strong>Plain-language logic (Q1):</strong> a number is prime if no number from 2 up to √n divides it evenly. If any does, it has an extra factor, so it isn't prime. If none does, it's prime.",
            },
            {
              t: 'p',
              h: "<strong>Why only up to √n?</strong> Factors come in pairs. If <code>n = a × b</code> and both <code>a</code> and <code>b</code> were greater than √n, then <code>a × b</code> would be greater than <code>n</code> — impossible. So in every pair at least one factor is <strong>≤ √n</strong>; if a divisor exists, we'd find the smaller one by √n. Checking beyond √n only rediscovers the partners of factors we already tested, so it's wasted work (for n = 1,000,000 you test ~1,000 values instead of ~1,000,000).",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification / ➕ improvement:</strong> <code>math.sqrt()</code> works on floating-point numbers (about 15–17 significant digits), which can be imprecise for very large integers. <code>math.isqrt(n)</code> (Python 3.8+) returns the <strong>exact</strong> integer square root: <code>for i in range(2, math.isqrt(n) + 1)</code>. The same applies to <code>int(n ** 0.5)</code> used in the Day 21 quick reference. Further speed-ups: handle 2 separately and test only odd divisors, or use the Sieve of Eratosthenes to find all primes up to N.',
              k: 'clar',
            },
          ],
          num: '19.2',
        },
        {
          title: 'Factorial',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n\nprint(factorial(5))    # 120\nprint(factorial(3))    # 6',
            },
            {
              t: 'p',
              h: '<code>5! = 5 × 4 × 3 × 2 × 1 = 120</code>. By definition <code>0! = 1</code> (the loop returns <code>1</code> for 0 or 1). ⚠️ This version silently returns <code>1</code> for negative input — factorial is undefined for negatives, so production code should <code>raise ValueError</code>. ➕ <code>math.factorial(n)</code> is built in; Python integers have unlimited size (<code>factorial(25)</code> = <code>15511210043330985984000000</code>).',
            },
          ],
          num: '19.3',
        },
        {
          title: 'Fibonacci',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def fibonacci(n):\n    if n <= 0:\n        return []\n    if n == 1:\n        return [0]\n    series = [0, 1]\n    for i in range(2, n):\n        series.append(series[-1] + series[-2])\n    return series\n\nprint(fibonacci(8))     # [0, 1, 1, 2, 3, 5, 8, 13]\nprint(fibonacci(10))    # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]',
            },
          ],
          num: '19.4',
        },
        {
          title: 'Digit sum',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def digit_sum(n):\n    total = 0\n    for digit in str(n):\n        total += int(digit)\n    return total\n\nprint(digit_sum(94568))    # 32   (9+4+5+6+8)',
            },
            {
              t: 'p',
              h: "⚠️ Negative numbers fail (<code>str(-123)</code> contains <code>'-'</code>, and <code>int('-')</code> raises <code>ValueError</code>) — use <code>str(abs(n))</code>. ➕ A pure-math version uses <code>n % 10</code> (last digit) and <code>n //= 10</code> (drop last digit) in a <code>while n &gt; 0</code> loop.",
              k: 'warn',
            },
          ],
          num: '19.5',
        },
        {
          title: 'Reverse a number',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'def reverse_number(n):\n    return int(str(n)[::-1])\n\nprint(reverse_number(12345))    # 54321',
            },
            {
              t: 'p',
              h: "⚠️ Trailing zeros disappear (<code>reverse_number(1200)</code> → <code>21</code>) and negatives fail (<code>'321-'</code> can't be converted by <code>int</code>).",
              k: 'warn',
            },
          ],
          num: '19.6',
        },
        {
          title: 'Swap two variables',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'a = 10\nb = 20\na, b = b, a\nprint(a)    # 20\nprint(b)    # 10',
            },
            {
              t: 'p',
              h: '➕ This works because the right side builds a <strong>tuple</strong> <code>(b, a)</code> and the left side <strong>unpacks</strong> it (Day 15!).',
            },
          ],
          num: '19.7',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q2</strong> — functions as above, e.g. <code>digit_sum(94568)</code> → <code>32</code>; <code>fibonacci(10)</code> → <code>[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</code>.',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Clean and validate a money string</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import math\n\ndef clean_amount(raw):\n    if not isinstance(raw, str):\n        raise ValueError(f\"Amount must be a string, got {type(raw).__name__}\")\n\n    text = raw.strip().replace('$', '').replace(',', '')\n\n    try:\n        amount = float(text)\n    except ValueError as e:\n        raise ValueError(f\"Invalid amount format: {raw!r}\") from e\n\n    if not math.isfinite(amount):\n        raise ValueError(f\"Amount must be a finite number: {raw!r}\")\n    if amount <= 0:\n        raise ValueError(f\"Amount must be positive: {raw!r}\")\n    if amount >= 1_000_000:\n        raise ValueError(f\"Amount must be less than 1,000,000: {raw!r}\")\n    return amount\n\nfor raw in ['  $1,234.56  ', '$0.99', '999,999.99']:      # valid\n    print(clean_amount(raw))          # 1234.56, 0.99, 999999.99\n\nfor raw in ['-$50', '$1,000,000', 'abc']:                 # invalid\n    try:\n        clean_amount(raw)\n    except ValueError as e:\n        print('ValueError:', e)\n# ValueError: Amount must be positive: '-$50'\n# ValueError: Amount must be less than 1,000,000: '$1,000,000'\n# ValueError: Invalid amount format: 'abc'",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                'The assignment text for Q3 was garbled in the file (its hint was cut off mid-line); the requirements above follow the intended list: strip → remove <code>$</code> and commas → convert to float → must be positive → must be &lt; 1,000,000, raising <code>ValueError</code> with a clear message each time.',
                "<code>float()</code> also accepts <code>'nan'</code>, <code>'inf'</code> and forms like <code>'1e5'</code>. <strong><code>nan</code> passes naive checks</strong>: <code>nan &lt;= 0</code> and <code>nan &gt;= 1_000_000</code> are both <code>False</code>, so a plain \"if amount &lt;= 0 … if amount &gt;= 1_000_000\" would accept it. Hence the <code>math.isfinite()</code> check (or write the rule positively: <code>if not (0 &lt; amount &lt; 1_000_000)</code>).",
                "For real <strong>money</strong> use <code>decimal.Decimal</code> (<code>Decimal('1234.56')</code>) — binary floats can't represent most decimal fractions exactly (<code>0.1 + 0.2</code> → <code>0.30000000000000004</code>).",
                '<code>raise ... from e</code> keeps the original error as the cause (useful in logs).',
              ],
            },
          ],
          num: '19.8',
          sol: true,
        },
      ],
      takeaways: [
        'Number problems test <code>%</code>, <code>range</code>, loops, conditions and functions.',
        'Prime check only needs divisors up to √n (factor pairs); use <code>math.isqrt</code> for exactness.',
        'Factorial, Fibonacci, digit sum and reversal are simple loop/string patterns — mind negative and edge inputs.',
        'Validate cleaned numeric strings with explicit <code>ValueError</code>s; beware <code>nan</code>/<code>inf</code>.',
      ],
    },
    {
      day: 20,
      title: 'Day 20 — Exception Handling',
      question: 'How do I make pipelines fail gracefully with clear messages?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'Production pipelines fail: files go missing, data arrives malformed, APIs time out. Exception handling lets code <strong>catch errors, give clear messages, log context, clean up and (when appropriate) continue</strong>.',
            },
          ],
        },
        {
          title: '<code>try / except / else / finally</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "try:\n    number = int(user_input)\n\nexcept ValueError as e:\n    print(f'Invalid input: {e}')\n\nelse:\n    print('Conversion successful')\n\nfinally:\n    print('Cleanup complete')",
            },
            {
              t: 'table',
              head: ['Block', 'Runs when', "Why it's useful", 'DE example'],
              rows: [
                [
                  '<code>try</code>',
                  'Always first',
                  'Contains the risky code',
                  'Open a config file, call an API',
                ],
                [
                  '<code>except</code>',
                  'Only if the <code>try</code> raised a matching exception',
                  'Handle/log the error, set a fallback',
                  'Missing file → log and fail with a clear message',
                ],
                [
                  '<code>else</code>',
                  'Only if <code>try</code> finished with <strong>no exception</strong>',
                  'Success-only code, kept separate from the risky code',
                  'Print "config loaded", continue processing',
                ],
                [
                  '<code>finally</code>',
                  '<strong>Always</strong> — error or not',
                  'Cleanup',
                  'Close connections, delete temp files, log "attempt complete"',
                ],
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
                "The lesson's snippet uses <code>user_input</code> without defining it — it would raise <code>NameError</code>. Define it first (e.g. <code>user_input = '42'</code>).",
                '<code>else</code> does <strong>not</strong> run if the <code>try</code> block is left by <code>return</code>, <code>break</code> or <code>continue</code> (even though no exception occurred). <code>finally</code> still runs in every case, even after a <code>return</code> in <code>try</code>.',
                'Python allows <code>except ... as e</code> to bind the exception object; <code>str(e)</code> gives its message.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def example():\n    try:\n        return "try-return"\n    finally:\n        print("finally runs even with return")\n\nprint(example())\n# finally runs even with return\n# try-return',
            },
            {
              t: 'p',
              h: '⚠️ A <code>return</code> inside <code>finally</code> overrides the earlier return/exception and is discouraged (newer Python versions warn about it).',
              k: 'warn',
            },
          ],
          num: '20.1',
        },
        {
          title: '<code>ValueError</code>, <code>TypeError</code> and friends',
          blocks: [
            {
              t: 'ul',
              items: [
                "<strong><code>ValueError</code></strong>: right <em>type</em>, unacceptable <em>value</em> — <code>int('abc')</code>.",
                "<strong><code>TypeError</code></strong>: wrong <em>type</em> for the operation — <code>'5' + 5</code>, or <code>int(None)</code>.",
              ],
            },
            {
              t: 'table',
              head: ['Exception', 'Example', 'Message'],
              rows: [
                [
                  '<code>ValueError</code>',
                  "<code>int('abc')</code>",
                  "<code>invalid literal for int() with base 10: 'abc'</code>",
                ],
                [
                  '<code>TypeError</code>',
                  "<code>'5' + 5</code>",
                  '<code>can only concatenate str (not "int") to str</code>',
                ],
                ['<code>KeyError</code>', "<code>d['missing_key']</code>", "<code>'missing_key'</code>"],
                [
                  '<code>IndexError</code>',
                  '<code>my_list[100]</code>',
                  '<code>list index out of range</code>',
                ],
                [
                  '<code>FileNotFoundError</code>',
                  "<code>open('missing.txt')</code>",
                  "<code>[Errno 2] No such file or directory: 'missing.txt'</code>",
                ],
                ['➕ <code>ZeroDivisionError</code>', '<code>1 / 0</code>', '<code>division by zero</code>'],
              ],
            },
          ],
          num: '20.2',
        },
        {
          title: 'Raising your own exceptions',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "def validate_age(age):\n    if age < 0:\n        raise ValueError('Age cannot be negative')\n\nvalidate_age(-5)      # ValueError: Age cannot be negative",
            },
            {
              t: 'p',
              h: 'Raise exceptions when <strong>business rules</strong> are violated. ➕ Bare <code>raise</code> inside an <code>except</code> block re-raises the current exception; <code>raise NewError(...) from original</code> chains them.',
            },
          ],
          num: '20.3',
        },
        {
          title: 'Handling files and dictionary keys',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "try:\n    with open('config.json') as f:\n        contents = f.read()\nexcept FileNotFoundError:\n    print('Config file not found')\n\nconfig = {'env': 'prod'}\ntry:\n    timeout = config['timeout']\nexcept KeyError:\n    print('Missing required config key')",
            },
          ],
          num: '20.4',
        },
        {
          title: '➕ Exception hierarchy — why order and specificity matter',
          blocks: [
            {
              t: 'p',
              h: 'Exceptions form a class hierarchy; <code>except SomeClass</code> also catches its <strong>subclasses</strong>.',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'BaseException\n ├── KeyboardInterrupt, SystemExit, ...\n └── Exception\n      ├── ArithmeticError → ZeroDivisionError\n      ├── LookupError → KeyError, IndexError\n      ├── OSError → FileNotFoundError, ConnectionError, TimeoutError, ...\n      └── ValueError → json.JSONDecodeError (and UnicodeError, ...)',
            },
            {
              t: 'ul',
              items: [
                '✅ <strong><code>json.JSONDecodeError</code> is a subclass of <code>ValueError</code>.</strong> If you write <code>except ValueError:</code> <em>before</em> <code>except json.JSONDecodeError:</code>, the first handler catches it and the specific one never runs. Put <strong>more specific</strong> handlers first.',
                '<code>FileNotFoundError</code> and <code>ConnectionError</code> are both <code>OSError</code> subclasses; <code>KeyError</code> and <code>IndexError</code> share <code>LookupError</code>.',
                'Catch several at once with a tuple: <code>except (KeyError, IndexError):</code>.',
                'Avoid a <strong>bare <code>except:</code></strong> (it also catches <code>KeyboardInterrupt</code>/<code>SystemExit</code>); <code>except Exception:</code> is the broadest you should normally use, and then log it and/or re-raise.',
              ],
            },
          ],
          num: '20.5',
        },
        {
          title: 'Best practices (from the lesson, plus extras)',
          blocks: [
            {
              t: 'ul',
              items: [
                'Catch <strong>specific</strong> exceptions; give <strong>clear messages</strong> with context (file path, record id).',
                'Use <code>finally</code> (or <code>with</code>) for cleanup; raise exceptions when business rules fail.',
                '<strong>Never hide errors with an empty <code>except</code> block.</strong>',
                '➕ Prefer <code>logging</code> (e.g. <code>logging.exception(...)</code>) over <code>print</code> in real pipelines.',
                '➕ Keep the <code>try</code> block small — wrap only the lines that can fail.',
                '➕ Combine with Day 5 loops for <strong>retry</strong> logic on transient errors such as <code>ConnectionError</code>/<code>TimeoutError</code>.',
                '➕ Python style "EAFP" (try it, handle the failure) vs "LBYL" (check first, e.g. <code>if key in d</code>) — both valid; use whichever is clearer.',
              ],
            },
          ],
          num: '20.6',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — The four parts</strong> (see the table in §20.1). Key point: <code>else</code> runs only if no exception occurred; <code>finally</code> always runs.',
            },
            {
              t: 'p',
              h: '<strong>Q2 — <code>safe_read_config</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import json\n\ndef safe_read_config(filepath):\n    try:\n        with open(filepath) as f:\n            config = json.load(f)\n    except FileNotFoundError:\n        print(f"Config not found: {filepath}")\n        return None\n    except json.JSONDecodeError:\n        print(f"Invalid JSON in: {filepath}")\n        return None\n    else:\n        print("Config loaded successfully")\n        return config\n    finally:\n        print("Config read attempt complete")',
            },
            {
              t: 'p',
              h: 'Tested behaviour:',
            },
            {
              t: 'code',
              lang: 'text',
              code: "good file    → Config loaded successfully / Config read attempt complete → returns {'env': 'prod'}\nbad JSON     → Invalid JSON in: bad.json / Config read attempt complete  → returns None\nmissing file → Config not found: nope.json / Config read attempt complete → returns None",
            },
            {
              t: 'p',
              h: 'Notice <code>finally</code> prints <strong>after</strong> the <code>return</code> value has been decided but <strong>before</strong> the function actually hands it back.',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Mock pipeline</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def read_from_source():\n    return [{'id': 1}, {'id': 2}]\n\ndef transform(records):\n    return records\n\ndef write_to_destination(records):\n    print('Records written successfully')\n\ntry:\n    records = read_from_source()\n    records = transform(records)\n    write_to_destination(records)\nexcept FileNotFoundError as e:\n    print(f'Source file missing: {e}')\nexcept ValueError as e:\n    print(f'Invalid data: {e}')\nexcept ConnectionError as e:\n    print(f'Connection failed: {e}')\nexcept KeyError as e:\n    print(f'Missing key: {e}')\nfinally:\n    print('Pipeline cleanup complete')",
            },
            {
              t: 'p',
              h: 'Normal run:',
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Records written successfully\nPipeline cleanup complete',
            },
            {
              t: 'p',
              h: "To test a handler, temporarily add <code>raise ConnectionError(\"db down\")</code> inside the <code>try</code> → <code>Connection failed: db down</code> then <code>Pipeline cleanup complete</code>. (<code>str(KeyError('id'))</code> shows <code>'id'</code> <strong>with quotes</strong> — a KeyError's message is the repr of the key.)",
            },
          ],
          num: '20.7',
          sol: true,
        },
      ],
      takeaways: [
        '<code>try</code> (risky code) → <code>except</code> (on error) → <code>else</code> (on success) → <code>finally</code> (always).',
        'Catch <strong>specific</strong> exceptions, most specific first; raise <code>ValueError</code> for invalid business data.',
        'Know <code>ValueError</code> vs <code>TypeError</code>, <code>KeyError</code>, <code>IndexError</code>, <code>FileNotFoundError</code>.',
        'Never swallow errors silently; log with context.',
      ],
    },
    {
      day: 21,
      title: 'Day 21 — Review and Self-Test',
      question: 'Can I combine strings, numbers and exceptions into validation functions?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'No new concepts — consolidation of strings, number problems and exceptions.',
            },
          ],
        },
        {
          title: 'Quick reference (all verified)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "s = 'data_engineering'\nprint(s[::-1])               # gnireenigne_atad\nprint(s.upper())             # DATA_ENGINEERING\nprint(s.replace('_', ' '))   # data engineering\nprint(s.split('_'))          # ['data', 'engineering']",
            },
            {
              t: 'p',
              h: 'Patterns to write from memory: <strong>palindrome</strong>, <strong>anagram</strong>, <strong>digit sum</strong>, <strong>prime</strong>, and <strong>try/except/else/finally</strong> (code in Days 18–20).',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications on the quick-reference sheet</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                'Its palindrome example is fine, but see Day 18 for the punctuation limitation and the corrected sample output.',
                'The <code>try/except</code> example uses <code>int(user_input)</code> with <code>user_input</code> undefined — set it first when you test it.',
                'For the prime check prefer <code>math.isqrt(n)</code> over <code>int(n ** 0.5)</code> (exact for large integers).',
              ],
            },
          ],
          num: '21.1',
        },
        {
          title: 'Q1 — Model answer (in your own words)',
          blocks: [
            {
              t: 'ul',
              items: [
                '<strong>Palindrome:</strong> clean the text (lowercase, remove spaces/punctuation), reverse it with <code>[::-1]</code>, and compare — equal means palindrome.',
                '<strong>Anagram:</strong> two strings are anagrams if they contain the same characters with the same counts; sort both (or count with <code>Counter</code>) and compare.',
                '<strong>try / except / else / finally:</strong> <code>try</code> holds risky code; <code>except</code> handles a raised error; <code>else</code> runs only if nothing was raised; <code>finally</code> always runs for cleanup.',
                '<strong>Prime up to √n:</strong> divisors come in pairs, so if <code>n</code> has a divisor greater than √n, its partner is smaller than √n and would already have been found.',
                '<strong>First non-repeating character:</strong> the first character in the original string that appears exactly once; solved by counting all characters, then scanning the string in order for the first count of 1.',
              ],
            },
          ],
          num: '21.2',
          sol: true,
        },
        {
          title: 'Q2 — <code>validate_pipeline_id</code>',
          blocks: [
            {
              t: 'p',
              h: 'Rules: must be a <strong>string</strong>; length <strong>5–20</strong>; only <strong>letters, digits, underscores</strong>; <strong>starts with a letter</strong>; does <strong>not end with <code>_</code></strong>. Validate one rule at a time, in an order where each check is safe (type first — <code>len(12345)</code> would raise a <code>TypeError</code>).',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def validate_pipeline_id(pid):\n    if not isinstance(pid, str):\n        raise ValueError(f\"Pipeline ID must be a string, got {type(pid).__name__}\")\n    if not 5 <= len(pid) <= 20:\n        raise ValueError(f\"Pipeline ID length must be 5-20 characters, got {len(pid)}\")\n    if not (pid[0].isascii() and pid[0].isalpha()):\n        raise ValueError(\"Pipeline ID must start with a letter\")\n    if not all(ch.isascii() and (ch.isalnum() or ch == '_') for ch in pid):\n        raise ValueError(\"Pipeline ID may contain only letters, numbers and underscores\")\n    if pid.endswith('_'):\n        raise ValueError(\"Pipeline ID must not end with an underscore\")\n    return True\n\nfor p in ['sales_2024', 'Pipe1', 'daily_customer_load']:          # valid\n    print(p, validate_pipeline_id(p))                             # → True\n\nfor p in ['ab', '1pipeline', 'bad-id!', 'trailing_', 12345]:      # invalid\n    try:\n        validate_pipeline_id(p)\n    except ValueError as e:\n        print(repr(p), '->', e)",
            },
            {
              t: 'code',
              lang: 'text',
              code: "'ab'        -> Pipeline ID length must be 5-20 characters, got 2\n'1pipeline' -> Pipeline ID must start with a letter\n'bad-id!'   -> Pipeline ID may contain only letters, numbers and underscores\n'trailing_' -> Pipeline ID must not end with an underscore\n12345       -> Pipeline ID must be a string, got int",
            },
            {
              t: 'p',
              h: '➕ <strong>Why <code>isascii()</code>?</strong> <code>str.isalpha()</code>/<code>isalnum()</code> accept non-English letters (e.g. <code>\'é\'.isalnum()</code> is <code>True</code>). If "letters" means A–Z only, restrict to ASCII as above. <strong>Regex alternative</strong> (all rules in one pattern — first char letter, 3–18 middle chars, last char letter/digit → total length 5–20):',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import re\nbool(re.fullmatch(r'[A-Za-z][A-Za-z0-9_]{3,18}[A-Za-z0-9]', 'sales_2024'))   # True\nbool(re.fullmatch(r'[A-Za-z][A-Za-z0-9_]{3,18}[A-Za-z0-9]', 'trailing_'))    # False",
            },
            {
              t: 'p',
              h: "(Use <code>fullmatch</code>, not <code>match</code>/<code>$</code>, so a trailing newline can't slip through; a single regex can't give a separate message per rule, which the assignment requires.)",
            },
          ],
          num: '21.3',
          sol: true,
        },
        {
          title: 'Q3 — <code>clean_and_validate_amount</code>',
          blocks: [
            {
              t: 'p',
              h: "Same logic as Day 19's <code>clean_amount</code> — strip → remove <code>$</code> and commas → <code>float()</code> → positive → less than 1,000,000 → return the float. Handle the conversion error with a meaningful message:",
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def clean_and_validate_amount(raw):\n    return clean_amount(raw)        # the Day 19 version above already validates and raises ValueError',
            },
            {
              t: 'p',
              h: "Tests: valid <code>'  $1,234.56  '</code>, <code>'$0.99'</code>, <code>'999,999.99'</code> → <code>1234.56</code>, <code>0.99</code>, <code>999999.99</code>; invalid <code>'-$50'</code> (not positive) and <code>'abc'</code> (invalid format) / <code>'$1,000,000'</code> (too large) each raise <code>ValueError</code> with a specific message. A caller usually wraps it:",
            },
            {
              t: 'code',
              lang: 'python',
              code: "try:\n    amount = clean_and_validate_amount(raw_value)\nexcept ValueError as e:\n    print(f'Rejected record: {e}')",
            },
          ],
          num: '21.4',
          sol: true,
        },
      ],
      takeaways: [
        'Practise writing palindrome, anagram, digit sum, prime and exception blocks from memory.',
        'Validation functions raise <strong>specific</strong> <code>ValueError</code>s, one rule at a time, in a safe order.',
        'Combine strings + numbers + exceptions: clean first, then validate, then convert.',
      ],
    },
    {
      day: 22,
      title: 'Day 22 — File Handling, Modules and Memory Awareness',
      question: 'How do I read/write files safely and avoid loading huge data into memory?',
      sections: [
        {
          title: 'Why files matter',
          blocks: [
            {
              t: 'p',
              h: 'Data Engineers constantly read/write CSV, text, JSON config, log files, temporary outputs and downloaded API responses.',
            },
          ],
          num: '22.1',
        },
        {
          title: 'Reading files',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "# Entire file → one string\nwith open('customers.txt', 'r') as file:\n    contents = file.read()\nprint(contents)\n\n# Line by line (memory-friendly)\nwith open('customers.txt', 'r') as file:\n    for line in file:\n        print(line.strip())\n\n# One line / all lines\nwith open('customers.txt', 'r') as file:\n    first_line = file.readline()\n\nwith open('customers.txt', 'r') as file:\n    all_lines = file.readlines()      # LIST of all lines",
            },
            {
              t: 'table',
              head: ['Method', 'Returns', 'Memory'],
              rows: [
                [
                  '<code>read()</code>',
                  'the <strong>whole file</strong> as one string',
                  'loads everything — risky for large files',
                ],
                [
                  '<code>readline()</code>',
                  "<strong>one</strong> line (including the trailing <code>\\n</code>; <code>''</code> at end of file)",
                  'small',
                ],
                ['<code>readlines()</code>', '<strong>list of all lines</strong>', 'loads everything'],
                [
                  '<code>for line in file</code>',
                  'one line at a time (lazy)',
                  'smallest — <strong>preferred for big files</strong>',
                ],
              ],
            },
            {
              t: 'p',
              h: '➕ <code>file.read(size)</code> reads at most <code>size</code> characters, which allows <strong>chunked</strong> reading:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "with open('big.txt') as f:\n    while chunk := f.read(8192):      # walrus operator, Python 3.8+\n        process(chunk)",
            },
            {
              t: 'p',
              h: "<code>line.strip()</code> removes the trailing newline; alternatively <code>print(line, end='')</code>.",
            },
          ],
          num: '22.2',
        },
        {
          title: 'Writing and appending',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "with open('output.txt', 'w') as file:           # overwrite (or create)\n    file.write('Pipeline completed successfully')\n\nwith open('pipeline_log.txt', 'a') as file:     # append to the end\n    file.write('Job completed\\n')",
            },
            {
              t: 'ul',
              items: [
                '<code>w</code> <strong>overwrites</strong> — and truncates the file <em>as soon as it is opened</em>, even if you write nothing.',
                '<code>write()</code> does <strong>not</strong> add a newline; include <code>\\n</code> yourself, or consecutive writes join on one line (<code>"Pipeline startedPipeline completed"</code>). <code>write()</code> returns the number of characters written.',
              ],
            },
          ],
          num: '22.3',
        },
        {
          title: 'Why <code>with open()</code>?',
          blocks: [
            {
              t: 'p',
              h: '<code>with</code> is a <strong>context manager</strong>: it closes the file automatically when the block ends — <strong>even if an exception occurs inside</strong> — preventing resource leaks and unflushed data. The alternative (<code>f = open(...)</code> … <code>f.close()</code>) fails to close if an error happens before <code>close()</code>.',
            },
          ],
          num: '22.4',
        },
        {
          title: 'File modes',
          blocks: [
            {
              t: 'table',
              head: ['Mode', 'Meaning'],
              rows: [
                ['<code>r</code>', "Read (default); error if the file doesn't exist"],
                ['<code>w</code>', 'Write — overwrites existing content'],
                ['<code>a</code>', 'Append to the end (creates the file if missing)'],
                [
                  '<code>x</code>',
                  'Create a new file; <strong>fails with <code>FileExistsError</code> if it already exists</strong>',
                ],
              ],
            },
            {
              t: 'p',
              h: "➕ Add <code>b</code> for binary (<code>'rb'</code>, <code>'wb'</code> — images, Parquet, zip) and <code>+</code> for read+write (<code>'r+'</code>). Text mode is the default (<code>t</code>). <strong>Always pass <code>encoding='utf-8'</code></strong> for text files (<code>open(path, encoding='utf-8')</code>), because the default encoding depends on the platform/locale. Relative paths are resolved from the <strong>current working directory</strong> (<code>os.getcwd()</code>).",
            },
          ],
          num: '22.5',
        },
        {
          title: 'Modules',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>module</strong> is a Python file (<code>.py</code>) containing reusable code (functions, classes, variables). A <strong>package</strong> is a folder of modules.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'import math\nprint(math.sqrt(25))      # 5.0\n\nfrom math import sqrt\nprint(sqrt(25))           # 5.0\n\nimport math as m\nprint(m.sqrt(25))         # 5.0',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> the lesson calls modules that ship with Python "built-in modules". The more precise term is the <strong>standard library</strong> (a few are truly compiled into the interpreter, such as <code>sys</code>). Either way you get them without installing anything.',
              k: 'clar',
            },
            {
              t: 'table',
              head: ['Module', 'Purpose'],
              rows: [
                ['<code>json</code>', 'Read/write JSON'],
                ['<code>csv</code>', 'Read/write CSV files'],
                ['<code>os</code> (+ <code>os.path</code>)', 'Files, folders, paths, environment variables'],
                ['<code>datetime</code>', 'Dates and timestamps'],
                [
                  '<code>collections</code>',
                  '<code>Counter</code>, <code>defaultdict</code>, <code>namedtuple</code>, …',
                ],
                [
                  '➕ <code>pathlib</code>, <code>logging</code>, <code>re</code>, <code>time</code>, <code>sys</code>, <code>itertools</code>, <code>shutil</code>, <code>gzip</code>, <code>tempfile</code>',
                  'Paths, logs, regex, timing, interpreter info, iteration tools, file operations, compression, temp files',
                ],
              ],
            },
            {
              t: 'p',
              h: '<strong>External libraries</strong> are <em>not</em> in the standard library; install them with <code>pip</code> (ideally inside a <strong>virtual environment</strong> such as <code>python -m venv .venv</code>):',
            },
            {
              t: 'table',
              head: ['Library', 'Use'],
              rows: [
                ['<code>pandas</code>', 'Tabular data'],
                ['<code>boto3</code>', 'AWS SDK'],
                ['<code>requests</code>', 'Calling HTTP APIs'],
                ['<code>pyspark</code>', 'Distributed processing'],
              ],
            },
            {
              t: 'p',
              h: '<code>pip install pandas</code> / <code>pip install boto3</code> / <code>pip install requests</code>.',
            },
            {
              t: 'p',
              h: "⚠️ <strong>Don't name your own file after a module</strong> (e.g. <code>json.py</code>, <code>math.py</code>) — it shadows the real module.",
              k: 'warn',
            },
          ],
          num: '22.6',
        },
        {
          title: 'Memory awareness — the practical rules',
          blocks: [
            {
              t: 'ul',
              items: [
                '<code>read()</code> loads the entire file into memory; <code>readlines()</code> loads all lines into a list.',
                'Looping through the file handles <strong>one line at a time</strong>.',
                'Process large files <strong>line by line or in chunks</strong>; if the data is too big for one machine, use distributed tools like <strong>Spark</strong>.',
                "<strong>Don't load huge files fully into memory unless you're sure they fit.</strong>",
              ],
            },
          ],
          num: '22.7',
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
                '<em>File handling:</em> opening, reading, writing and closing files from Python.',
                '<em>Why <code>with open()</code>:</em> guarantees the file is closed automatically (even on errors) — no manual <code>close()</code>, no leaks.',
                '<em><code>read()</code> vs <code>readline()</code> vs line-by-line:</em> <code>read()</code> = entire file as a string; <code>readline()</code> = next single line; looping over the file = lazy, one line at a time.',
                '<em>Why <code>read()</code> is dangerous for big files:</em> it must hold the whole content in RAM; a multi-GB file can raise <code>MemoryError</code> or crash the job.',
                '<em>Module:</em> a <code>.py</code> file of reusable code you can <code>import</code>.',
                '<em>Built-in/standard module vs external library:</em> standard modules ship with Python (<code>json</code>, <code>os</code>, <code>math</code>); external libraries (pandas, boto3, …) must be installed with <code>pip</code>.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Log file</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "with open('pipeline_log.txt', 'w') as f:\n    f.write('Pipeline started\\n')\n\nwith open('pipeline_log.txt', 'a') as f:\n    f.write('Pipeline completed\\n')\n\nwith open('pipeline_log.txt', 'r') as f:\n    for line in f:\n        print(line.strip())",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Pipeline started\nPipeline completed',
            },
            {
              t: 'p',
              h: '<em>Why line-by-line is safer:</em> only one line is in memory at a time, so memory use stays small and roughly constant no matter how big the file is, while <code>read()</code>/<code>readlines()</code> need memory proportional to the file size.',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Modules</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "import math, datetime, os, json\n\nprint(math.sqrt(625))               # 25.0\nprint(datetime.date.today())        # today's date, e.g. 2026-12-07\nprint(os.getcwd())                  # current working directory\n\nconfig = {\n    'job_name': 'customer_ingest',\n    'source': 's3://raw/customers/',\n    'target': 's3://processed/customers/'\n}\nprint(json.dumps(config))\n# {\"job_name\": \"customer_ingest\", \"source\": \"s3://raw/customers/\", \"target\": \"s3://processed/customers/\"}\nprint(json.dumps(config, indent=2))     # pretty-printed version",
            },
            {
              t: 'p',
              h: "Notes: <code>math.sqrt</code> always returns a <strong>float</strong> (<code>25.0</code>, not <code>25</code>). <code>json.dumps</code> returns a <strong>string</strong> using double quotes (valid JSON) — unlike <code>print(config)</code>, which shows Python's single-quoted dict form. ➕ With <code>import datetime</code>, you write <code>datetime.date.today()</code>; with <code>from datetime import datetime</code> you write <code>datetime.now()</code> — the module and the class share the same name. For timestamps in pipelines prefer timezone-aware UTC: <code>datetime.now(timezone.utc)</code>.",
            },
            {
              t: 'p',
              h: '<em>Why these modules matter:</em> <code>json</code> for configs and API payloads; <code>csv</code> for tabular files; <code>os</code>/<code>pathlib</code> for file/folder handling; <code>datetime</code> for partitioning, scheduling and timestamps — standard, tested, no installation needed.',
            },
            {
              t: 'p',
              h: '<strong>Q4 — Reducing memory (50 million rows, <code>MemoryError</code>)</strong>',
            },
            {
              t: 'table',
              head: ['#', 'Practice', 'Before', 'After'],
              rows: [
                [
                  '1',
                  '<strong>Stream the file</strong> instead of loading it',
                  '<code>lines = f.readlines()</code> → all lines in a list',
                  '<code>for line in f:</code> → one line at a time',
                ],
                [
                  '2',
                  '<strong>Process in chunks/batches</strong>',
                  "<code>df = pd.read_csv('big.csv')</code>",
                  "<code>for chunk in pd.read_csv('big.csv', chunksize=100_000): process(chunk)</code>",
                ],
                [
                  '3',
                  '<strong>Avoid unnecessary intermediate lists</strong> (use generators)',
                  '<code>squares = [x*x for x in data]; total = sum(squares)</code>',
                  '<code>total = sum(x*x for x in data)</code> — nothing stored',
                ],
                [
                  '4',
                  '<strong>Filter early</strong> — keep only what you need',
                  "<code>rows = [r for r in all_rows]; errors = [r for r in rows if 'ERROR' in r]</code>",
                  "<code>for line in f: if 'ERROR' in line: handle(line)</code>; or read only needed columns (<code>usecols=[...]</code>)",
                ],
                [
                  '5',
                  '<strong>Release large temporaries</strong>',
                  '<code>big = load(); result = summarise(big)</code> (keeps <code>big</code> alive)',
                  '<code>result = summarise(big); del big</code> — helps only if no other reference to the object remains',
                ],
                [
                  '6',
                  '<strong>Let Spark/Glue do the heavy work</strong>',
                  "<code>rows = df.collect()</code> / <code>df.toPandas()</code> → pulls all rows into one machine's Python memory",
                  'Use DataFrame transformations (<code>filter</code>, <code>groupBy</code>, …) and write results with <code>df.write...</code>; keep only small aggregates in Python',
                ],
              ],
            },
            {
              t: 'p',
              h: 'Generator vs list in practice: a generator object stays a few hundred bytes however many items it will produce, whereas a list of a million items needs megabytes (verified with <code>sys.getsizeof</code>). A chunked-read helper:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def read_in_batches(path, batch_size=100_000):\n    batch = []\n    with open(path) as f:\n        for line in f:\n            batch.append(line)\n            if len(batch) == batch_size:\n                yield batch\n                batch = []\n    if batch:\n        yield batch',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> a Python <code>MemoryError</code> occurs in pure-Python processing (e.g. a Glue <strong>Python shell</strong> job, or driver-side code such as <code>collect()</code> / <code>toPandas()</code>). In a distributed <strong>Spark</strong> job, out-of-memory failures usually appear as <strong>driver or executor OOM / "container killed" errors</strong>, and the fix is typically fewer <code>collect()</code> calls, better partitioning/filtering, more memory or workers — while the principle is the same: <strong>don\'t hold more data in memory at once than necessary.</strong> ➕ Columnar formats such as <strong>Parquet</strong> and compact data types also cut memory and I/O.',
              k: 'clar',
            },
          ],
          num: '22.8',
          sol: true,
        },
      ],
      takeaways: [
        'Always use <code>with open()</code>; know modes <code>r</code>, <code>w</code>, <code>a</code>, <code>x</code> (and <code>b</code>, <code>+</code>); <code>w</code> overwrites; add <code>\\n</code> when writing lines; specify <code>encoding</code>.',
        '<code>read()</code>/<code>readlines()</code> load everything; iterate the file (or read in chunks) for big data.',
        'Modules = reusable <code>.py</code> code; standard library vs external libraries installed with <code>pip</code>.',
        'Memory-aware habits: stream, chunk, generate, filter early, let Spark handle scale.',
      ],
    },
  ],
  extras: [
    {
      id: 'summary-3',
      kind: 'summary',
      title: 'Final Summary of Part 3',
      sections: [
        {
          title: 'A. What we learned, day by day',
          blocks: [
            {
              t: 'p',
              h: '<strong>Day 15 — Tuples.</strong> Ordered, immutable sequences (a comma makes a tuple; <code>(42,)</code> for one item). Only <code>count()</code>/<code>index()</code> methods. Unpacking (<code>a, b = t</code>, <code>first, *rest = t</code>), swapping, and multiple return values (a function really returns one tuple). Tuples are hashable when all items are, so they work as dict keys and set elements (e.g. <code>(region, env, job)</code>); lists cannot. Shallow immutability; <code>namedtuple</code> for readability. Convert tuple rows to dicts with <code>dict(zip(columns, row))</code>. <code>hash()</code> values are version-dependent.',
            },
            {
              t: 'p',
              h: "<strong>Day 16 — Sets.</strong> Unordered collections of unique, hashable elements (<code>set()</code> for empty). Deduplicate with <code>set(list)</code>; O(1)-average membership checks. Operations: <code>&amp;</code> intersection, <code>|</code> union, <code>-</code> difference, <code>^</code> symmetric difference, <code>&lt;=</code>/<code>&gt;=</code> subset/superset, <code>isdisjoint</code>. <code>add/update/remove/discard/pop</code>. <code>frozenset</code> is the immutable, hashable version. Applications: incremental loads (new IDs), reconciliation (common IDs), missing partitions. Display order isn't guaranteed.",
            },
            {
              t: 'p',
              h: '<strong>Day 17 — Strings basics.</strong> Immutable sequences; indexing/slicing (<code>[::-1]</code>). Methods: <code>strip, lower, upper, replace, startswith, endswith, split, join, count, find</code>; f-strings with format specs (<code>:,</code>, <code>:.1f</code>). Parse S3 paths, validate file types, reverse strings, count vowels/words. Practice: swap case, split/join, longest common prefix.',
            },
            {
              t: 'p',
              h: '<strong>Day 18 — String problem solving.</strong> Palindrome (clean + reverse + compare), anagram (sorted/Counter), first non-repeating character (Counter + ordered scan), digit extraction (<code>isdigit</code>, regex for numbers), mutation by slicing, validators with <code>any()</code>. Data cleaning: normalise column names, emails, country codes, file names (and why — consistency, query safety, data quality).',
            },
            {
              t: 'p',
              h: '<strong>Day 19 — Numbers and logic.</strong> Odd/even, prime (check divisors up to √n because factors pair up; <code>math.isqrt</code>), factorial, Fibonacci, digit sum, reverse number, swap via tuple unpacking. Clean and validate money strings with explicit <code>ValueError</code>s; beware <code>nan</code>/<code>inf</code>, negative inputs and float precision (use <code>Decimal</code> for money).',
            },
            {
              t: 'p',
              h: '<strong>Day 20 — Exception handling.</strong> <code>try</code> / <code>except</code> / <code>else</code> / <code>finally</code> (else only on success; finally always). Common exceptions: <code>ValueError</code>, <code>TypeError</code>, <code>KeyError</code>, <code>IndexError</code>, <code>FileNotFoundError</code>, <code>ZeroDivisionError</code>. Raise your own <code>ValueError</code> for business rules. Catch specific exceptions (subclass-first order — <code>JSONDecodeError</code> is a <code>ValueError</code>), never swallow errors, log context, clean up in <code>finally</code>.',
            },
            {
              t: 'p',
              h: '<strong>Day 21 — Review.</strong> Consolidated strings + numbers + exceptions into validation functions (<code>validate_pipeline_id</code>, <code>clean_and_validate_amount</code>): one rule at a time, specific error messages.',
            },
            {
              t: 'p',
              h: '<strong>Day 22 — Files, modules, memory.</strong> <code>with open()</code> for safe I/O; modes <code>r/w/a/x</code>; <code>read()</code> vs <code>readline()</code> vs <code>readlines()</code> vs iterating the file; chunked reads; modules vs packages vs external libraries (<code>pip</code>); <code>json</code>, <code>csv</code>, <code>os</code>, <code>datetime</code>, <code>collections</code>, <code>math</code>. Memory-aware coding: stream, chunk, generators, filter early, <code>del</code>, and distributed processing (Spark) for very large data.',
            },
          ],
        },
        {
          title: 'B. Master cheat sheet',
          blocks: [
            {
              t: 'table',
              head: ['Task', 'Code'],
              rows: [
                ['Tuple / single-item tuple', '<code>(1, 2, 3)</code> / <code>(42,)</code>'],
                [
                  'Unpack',
                  '<code>a, b = t</code> · <code>first, *rest = t</code> · <code>a, b = b, a</code>',
                ],
                ['Tuple row → dict', '<code>dict(zip(columns, row))</code>'],
                ['Empty set / dict', '<code>set()</code> / <code>{}</code>'],
                [
                  'Deduplicate',
                  '<code>set(lst)</code> · order-preserving: <code>list(dict.fromkeys(lst))</code>',
                ],
                [
                  'Set ops',
                  '<code>a &amp; b</code>, <code>a | b</code>, <code>a - b</code>, <code>a ^ b</code>, <code>a &lt;= b</code>',
                ],
                [
                  'New records',
                  '<code>incoming - existing</code> · <code>[i for i in incoming if i not in existing]</code>',
                ],
                ['Missing items', '<code>set(range(1, n + 1)) - received</code>'],
                ['Strip / case', '<code>s.strip()</code>, <code>s.lower()</code>, <code>s.upper()</code>'],
                [
                  'Replace / split / join',
                  "<code>s.replace(a, b)</code>, <code>s.split('/')</code>, <code>'/'.join(parts)</code>",
                ],
                [
                  'Prefix / suffix',
                  "<code>s.startswith('s3')</code>, <code>s.endswith(('.csv', '.tsv'))</code>",
                ],
                ['Find / count', '<code>s.find(x)</code> (−1 if absent), <code>s.count(x)</code>'],
                ['Reverse string', '<code>s[::-1]</code>'],
                ['f-string formats', "<code>f'{n:,}'</code>, <code>f'{x:.1f}'</code>"],
                ['Palindrome', '<code>c = clean(s); c == c[::-1]</code>'],
                ['Anagram', '<code>sorted(a.lower()) == sorted(b.lower())</code>'],
                ['Prime', 'divisors in <code>range(2, math.isqrt(n) + 1)</code>'],
                ['Digit sum', '<code>sum(int(d) for d in str(abs(n)))</code>'],
                ['Raise error', "<code>raise ValueError('message')</code>"],
                ['Exceptions', '<code>try: … except SpecificError as e: … else: … finally: …</code>'],
                ['Read lazily', '<code>with open(p) as f: for line in f:</code>'],
                [
                  'Write / append',
                  "<code>open(p, 'w')</code> / <code>open(p, 'a')</code> (+ <code>\\n</code>)",
                ],
                ['JSON', '<code>json.dumps(d)</code>, <code>json.loads(s)</code>, <code>json.load(f)</code>'],
                ['Install library', '<code>pip install pandas</code>'],
              ],
            },
          ],
        },
        {
          title: 'C. Key Data Engineering patterns from Part 3',
          blocks: [
            {
              t: 'ol',
              items: [
                'Use tuples for fixed configs, schemas, DB rows, return values and composite keys; convert rows to dicts for readability.',
                'Use sets for deduplication, incremental-load "new IDs", reconciliation and missing-partition checks.',
                'Clean text early: <code>strip</code>, case-normalise, replace separators; normalise column names before loading.',
                'Parse S3 paths/keys with <code>split</code>/<code>join</code> (or <code>urlparse</code>) to extract bucket, prefix, date and filename.',
                'Validate inputs rule by rule and raise specific <code>ValueError</code>s.',
                'Wrap risky I/O in <code>try/except/else/finally</code>; catch specific errors, log context, clean up.',
                'Read big files lazily/in chunks and let Spark do large-scale work.',
              ],
            },
          ],
        },
        {
          title: 'D. Common errors and pitfalls',
          blocks: [
            {
              t: 'table',
              head: ['Problem', 'Cause', 'Fix'],
              rows: [
                ["<code>(42)</code> isn't a tuple", 'Missing trailing comma', '<code>(42,)</code>'],
                [
                  "<code>TypeError: unhashable type: 'list'</code>",
                  'Used a list (or tuple containing a list) as dict key / set element',
                  'Convert to a tuple / <code>frozenset</code> of hashables',
                ],
                ['Set printed in surprising order', 'Sets are unordered', '<code>sorted(my_set)</code>'],
                ['<code>{}</code> created a dict', "Empty set literal doesn't exist", '<code>set()</code>'],
                [
                  '<code>set.remove(x)</code> → <code>KeyError</code>',
                  '<code>x</code> not present',
                  '<code>discard(x)</code> or check first',
                ],
                [
                  "<code>s.startswith('s3')</code> is <code>False</code>",
                  'Leading whitespace',
                  '<code>s.strip()</code> first',
                ],
                [
                  "<code>s[0] = 'x'</code> → <code>TypeError</code>",
                  'Strings are immutable',
                  'Build a new string (slicing)',
                ],
                [
                  'Palindrome fails on punctuation',
                  'Only spaces were removed',
                  'Keep only <code>isalnum()</code> characters',
                ],
                [
                  "<code>int('²')</code> → <code>ValueError</code> though <code>isdigit()</code> was <code>True</code>",
                  'Unicode digit characters',
                  'Use <code>isdecimal()</code> / regex <code>\\d</code> carefully',
                ],
                [
                  '<code>nan</code> passes <code>amount &lt;= 0</code> / <code>&gt;= max</code> checks',
                  'NaN comparisons are always <code>False</code>',
                  '<code>math.isfinite()</code> or <code>0 &lt; x &lt; max</code>',
                ],
                [
                  '<code>except ValueError</code> swallows <code>JSONDecodeError</code>',
                  'Subclass relationship / wrong order',
                  'Put specific handlers first',
                ],
                [
                  'Empty / bare <code>except:</code>',
                  'Hides bugs, catches <code>KeyboardInterrupt</code>',
                  'Catch specific exceptions and log',
                ],
                [
                  "<code>else</code> block didn't run",
                  '<code>try</code> exited via <code>return</code>/<code>break</code>/<code>continue</code>',
                  'Remember <code>else</code> = "no exception <strong>and</strong> normal completion"',
                ],
                [
                  'Log lines glued together',
                  'Forgot <code>\\n</code> when writing',
                  "Write <code>'text\\n'</code>",
                ],
                [
                  "Data lost after <code>open(p, 'w')</code>",
                  '<code>w</code> truncates immediately',
                  "Use <code>'a'</code> to append, or <code>'x'</code> to avoid overwriting",
                ],
                [
                  '<code>MemoryError</code> on big files',
                  '<code>read()</code>/<code>readlines()</code>/giant lists',
                  'Iterate lines, chunk, generators, Spark',
                ],
                [
                  '<code>import json</code> picks up your own file',
                  'Your file is named <code>json.py</code>',
                  'Rename your file',
                ],
              ],
            },
          ],
        },
        {
          title: 'E. Self-check list',
          blocks: [
            {
              t: 'check',
              items: [
                'Create, index and unpack tuples; explain why they are hashable',
                'Use a tuple as a dictionary key and return multiple values from a function',
                'Deduplicate with a set; use <code>&amp; | - ^</code> and subset checks',
                'Explain why <code>x in set</code> is faster than <code>x in list</code>; know what <code>frozenset</code> is',
                'Slice, clean, split, join, search and format strings',
                'Write palindrome, anagram, first-non-repeating and digit-extraction solutions',
                'Normalise column names, emails, country codes and file names',
                'Write prime, factorial, Fibonacci, digit-sum and reverse-number functions; explain the √n rule',
                'Clean and validate a money string with clear <code>ValueError</code>s',
                'Use <code>try/except/else/finally</code>; raise your own exceptions; know exception order/hierarchy',
                'Read, write and append files with <code>with open()</code>; explain <code>read()</code> vs line-by-line',
                'Import and use <code>math</code>, <code>os</code>, <code>datetime</code>, <code>json</code>; explain modules vs external libraries',
                'List several ways to reduce memory use in a pipeline',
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
                  "Day 18 lesson: <code>is_palindrome('A man a plan a canal')</code> prints <code>True</code>",
                  'It prints <strong><code>False</code></strong> (<code>amanaplanacanal</code> ≠ its reverse). The true palindrome is the full phrase "…canal Panama"',
                ],
                [
                  'Palindrome solution handles "cleaning"',
                  'It only removes spaces; punctuation needs an <code>isalnum()</code> filter',
                ],
                [
                  'Tuples are keys "because they are immutable"',
                  'They must be <strong>hashable</strong>: all items must be hashable (a tuple containing a list is not)',
                ],
                [
                  'Tuples "cannot be changed"',
                  'Immutability is shallow — a list inside a tuple can still be mutated',
                ],
                [
                  'HackerRank Tuples sample output <code>3713081631934410656</code>',
                  'That value comes from the pre-3.8 tuple-hash algorithm; Python 3.8+ gives different values (e.g. <code>hash((1, 2))</code> → <code>-3550055125485641917</code>). Check the language/version if the judge disagrees',
                ],
                [
                  'Day 16 title mentions "Frozen Sets"',
                  'The lesson text never covers them — <code>frozenset</code> added in these notes',
                ],
                [
                  'Sets printed in neat sorted order',
                  'Set order is <strong>not guaranteed</strong> (e.g. <code>{8, 4, 7}</code> appeared for the Day 16 bonus) — use <code>sorted()</code>',
                ],
                ['Set lookup is "O(1)"', 'O(1) on <strong>average</strong>; worst case O(n)'],
                [
                  'Duplicates "removed" via <code>set()</code>',
                  'Also removes original order; use <code>dict.fromkeys</code> to keep order',
                ],
                [
                  'Day 18 "extract digits"',
                  "Gives single digits; for whole numbers use <code>re.findall(r'\\d+', …)</code>; <code>isdigit()</code> accepts some characters <code>int()</code> rejects (use <code>isdecimal()</code>)",
                ],
                [
                  '<code>int(math.sqrt(n))</code> / <code>int(n ** 0.5)</code> for primes',
                  'Floating-point based; <code>math.isqrt(n)</code> is exact for large integers',
                ],
                [
                  '<code>factorial</code>, <code>digit_sum</code>, <code>reverse_number</code> examples',
                  'Silent/incorrect on negative inputs (and reverse drops trailing zeros) — validate or use <code>abs</code>',
                ],
                [
                  'Day 19 Q3 assignment text',
                  'Hint line truncated/garbled in the file; requirements reconstructed from the list',
                ],
                [
                  'Naive amount validation',
                  '<code>float()</code> accepts <code>nan</code>/<code>inf</code>; NaN slips past <code>&lt;=</code>/<code>&gt;=</code> checks. Use <code>math.isfinite</code>; use <code>Decimal</code> for money',
                ],
                [
                  'Day 20/21 snippets use <code>int(user_input)</code>',
                  '<code>user_input</code> is never defined — define it before running',
                ],
                [
                  '<code>else</code> "runs only when no exception occurs"',
                  'Also skipped if <code>try</code> exits via <code>return</code>/<code>break</code>/<code>continue</code>; <code>finally</code> always runs',
                ],
                [
                  'Exception examples catch <code>ValueError</code>/<code>FileNotFoundError</code> etc.',
                  '<code>json.JSONDecodeError</code> is a <strong>subclass of <code>ValueError</code></strong> — order handlers specific-first; avoid bare <code>except:</code>',
                ],
                [
                  'Day 22 "built-in modules"',
                  'Properly the <strong>standard library</strong> (some are truly built in, like <code>sys</code>)',
                ],
                [
                  "Day 22 <code>with open(..., 'w')</code> described as overwrite",
                  'It truncates the file <strong>at open time</strong>, even if nothing is written; <code>write()</code> adds no newline',
                ],
                [
                  'Day 22 Q4 <code>MemoryError</code> in a Glue job',
                  '<code>MemoryError</code> is a pure-Python failure (e.g. Python shell jobs, driver-side <code>collect()</code>/<code>toPandas()</code>); Spark jobs usually show driver/executor OOM errors',
                ],
                [
                  '<code>open()</code> examples without <code>encoding</code>',
                  "Default encoding is platform-dependent; pass <code>encoding='utf-8'</code> explicitly",
                ],
              ],
            },
            {
              t: 'p',
              h: '<em>End of Part 3 — next up: Part 4. Keep going, one day at a time. 🚀</em>',
            },
          ],
        },
      ],
    },
  ],
  carryIdeas: [
    'Use tuples for fixed configs, schemas, DB rows, return values and composite keys; convert rows to dicts for readability.',
    'Use sets for deduplication, incremental-load "new IDs", reconciliation and missing-partition checks.',
    'Clean text early: <code>strip</code>, case-normalise, replace separators; normalise column names before loading.',
  ],
};
