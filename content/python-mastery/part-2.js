/**
 * 30-Day Python Mastery — Part 2
 * Content only: rendered by assets/js/views/python-part.js
 * Block types: p (k = tip|warn|clar|note), ul, ol, check, table, code, h4, note.
 */
export default {
  id: 'py-part-2',
  partNum: 2,
  shortTitle: 'Python Part 2: Lists, Dicts & Counting',
  rangeLabel: 'Days 8–13',
  title: 'Python Part 2 — Lists, Comprehensions, Counter & Dictionaries (Days 8–13)',
  subtitle:
    'Move from syntax to the data structures interviews test most: lists, list comprehensions, frequency counting with Counter, dictionaries and nested (JSON-like) dictionaries.',
  overview: {
    t: 'table',
    head: ['Day', 'Topic', 'Core question it answers'],
    rows: [
      [
        '8',
        'Lists — introduction &amp; core methods',
        'How do I store and manipulate ordered collections (files, tables, records)?',
      ],
      ['9', 'List comprehensions', 'How do I build/filter/transform lists concisely and readably?'],
      [
        '10',
        'Frequency counting &amp; <code>Counter</code>',
        'How do I count, find duplicates and find the most common values?',
      ],
      [
        '11',
        'Dictionaries — introduction',
        'How do I store labelled data (configs, records) and look it up safely?',
      ],
      ['12', 'Dictionary operations', 'How do I clean, convert, transform and count with dictionaries?'],
      ['13', 'Nested dictionaries', 'How do I handle JSON / API / AWS responses with several levels?'],
      ['+', 'HackerRank &amp; LeetCode guides', 'How do I submit code correctly on coding platforms?'],
    ],
  },
  notes: [
    '<strong>Legend</strong> 💡 = tip · ⚠️ = common pitfall · ✅ <strong>Clarification</strong> = a place where the original lesson was simplified or slightly inaccurate and has been corrected/refined · ➕ = extra enrichment beyond the lesson',
  ],
  introExtra: [],
  days: [
    {
      day: 8,
      title: 'Day 8 — Lists: Introduction and Core Methods',
      question: 'How do I store and manipulate ordered collections (files, tables, records)?',
      sections: [
        {
          title: 'What is a list?',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>list</strong> is an <strong>ordered, mutable collection</strong> of items, written with square brackets.',
            },
            {
              t: 'ul',
              items: [
                '<strong>Ordered:</strong> items keep their position (index). The order you insert is the order you get back.',
                '<strong>Mutable:</strong> items can be changed, added or removed after creation.',
                'A list can hold any types (even mixed) and <strong>allows duplicates</strong>.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "tables = ['customers', 'orders', 'products', 'returns']\nprint(tables)",
            },
            {
              t: 'code',
              lang: 'text',
              code: "['customers', 'orders', 'products', 'returns']",
            },
            {
              t: 'p',
              h: 'In Data Engineering lists hold file names, table names, column names, partition values, and records to process.',
            },
          ],
          num: '8.1',
        },
        {
          title: 'Accessing elements — indexing and slicing',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "tables = ['customers', 'orders', 'products', 'returns']\n\nprint(tables[0])       # customers\nprint(tables[1])       # orders\nprint(tables[-1])      # returns\nprint(tables[1:3])     # ['orders', 'products']\nprint(tables[::-1])    # ['returns', 'products', 'orders', 'customers']",
            },
            {
              t: 'table',
              head: ['Idea', 'Rule'],
              rows: [
                ['Indexes start at <strong>0</strong>', '<code>tables[0]</code> is the first item'],
                [
                  'Negative indexes count from the end',
                  '<code>tables[-1]</code> last, <code>tables[-2]</code> second-last',
                ],
                [
                  'Slice <code>list[start:stop]</code>',
                  'Includes <code>start</code>, <strong>excludes</strong> <code>stop</code>',
                ],
                [
                  'Slice with step <code>list[start:stop:step]</code>',
                  '<code>[::-1]</code> means "whole list, stepping backwards" = reversed copy',
                ],
              ],
            },
            {
              t: 'p',
              h: '➕ <strong>Extra facts</strong>',
            },
            {
              t: 'ul',
              items: [
                'A slice always creates a <strong>new list</strong> (a shallow copy). <code>tables[:]</code> is a quick copy.',
                '<strong>Out-of-range index</strong> → <code>IndexError: list index out of range</code> (e.g. <code>[1][3]</code>). But an <strong>out-of-range slice</strong> does <em>not</em> raise an error — <code>[1, 2, 3][5:10]</code> returns <code>[]</code>.',
                '➕ <code>tables[:2]</code> = first two; <code>tables[2:]</code> = from index 2 to the end; <code>tables[-2:]</code> = last two.',
              ],
            },
          ],
          num: '8.2',
        },
        {
          title: 'Modifying elements',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "tables = ['customers', 'orders', 'products']\ntables[1] = 'sales_orders'\nprint(tables)          # ['customers', 'sales_orders', 'products']",
            },
          ],
          num: '8.3',
        },
        {
          title: 'Useful operations',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "tables = ['customers', 'orders', 'products']\n\nprint(len(tables))             # 3\nprint('orders' in tables)      # True\nprint('payments' in tables)    # False",
            },
            {
              t: 'p',
              h: '➕ More built-ins: <code>min(nums)</code>, <code>max(nums)</code>, <code>sum(nums)</code>, <code>list.count(x)</code> (how many times <code>x</code> appears), <code>list.index(x)</code> (position of first <code>x</code>; raises <code>ValueError</code> if absent), <code>+</code> (concatenate lists), <code>*</code> (repeat: <code>[0] * 3</code> → <code>[0, 0, 0]</code>).',
            },
          ],
          num: '8.4',
        },
        {
          title: 'Looping through a list',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "tables = ['customers', 'orders', 'products']\n\nfor table in tables:\n    print(f'Processing: {table}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Processing: customers\nProcessing: orders\nProcessing: products',
            },
            {
              t: 'p',
              h: '➕ <code>for i, table in enumerate(tables):</code> gives index and value together (<code>enumerate(tables, start=1)</code> to count from 1).',
            },
          ],
          num: '8.5',
        },
        {
          title: 'Core list methods',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'data = [3, 1, 4, 1, 5, 9, 2]\n\ndata.append(6)        # add ONE item at the end\ndata.extend([7, 8])   # add EACH item of an iterable at the end\ndata.insert(0, 99)    # insert 99 at index 0\n\nprint(data)',
            },
            {
              t: 'code',
              lang: 'text',
              code: '[99, 3, 1, 4, 1, 5, 9, 2, 6, 7, 8]',
            },
            {
              t: 'table',
              head: ['Method', 'What it does', 'Returns'],
              rows: [
                [
                  '<code>append(x)</code>',
                  'Adds <code>x</code> as a single item at the end',
                  '<code>None</code>',
                ],
                [
                  '<code>extend(iterable)</code>',
                  'Adds every item of the iterable at the end',
                  '<code>None</code>',
                ],
                [
                  '<code>insert(i, x)</code>',
                  'Inserts <code>x</code> before index <code>i</code>',
                  '<code>None</code>',
                ],
                [
                  '<code>remove(x)</code>',
                  'Removes the <strong>first</strong> item equal to <code>x</code> (by value)',
                  '<code>None</code>',
                ],
                [
                  '<code>pop()</code> / <code>pop(i)</code>',
                  'Removes and <strong>returns</strong> the item at the end / at index <code>i</code> (by position)',
                  'the removed item',
                ],
                ['<code>sort()</code>', 'Sorts the list <strong>in place</strong>', '<code>None</code>'],
                [
                  '<code>reverse()</code>',
                  'Reverses the list <strong>in place</strong>',
                  '<code>None</code>',
                ],
                ['<code>clear()</code>', 'Removes all items', '<code>None</code>'],
                ['<code>copy()</code>', 'Returns a shallow copy', 'new list'],
              ],
            },
            {
              t: 'h4',
              h: 'Removing items',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'data = [10, 20, 30, 40]\n\ndata.remove(20)         # remove by VALUE\npopped = data.pop()     # remove by POSITION (last item by default)\n\nprint(data)     # [10, 30]\nprint(popped)   # 40',
            },
            {
              t: 'ul',
              items: [
                '⚠️ <code>remove(x)</code> raises <code>ValueError</code> if <code>x</code> is not in the list; <code>pop()</code> on an empty list raises <code>IndexError</code>.',
                '➕ <code>del data[1]</code> also removes by index (and <code>del data[1:3]</code> removes a slice) but returns nothing.',
                '➕ <code>remove()</code> deletes only the <strong>first</strong> match.',
              ],
            },
            {
              t: 'h4',
              h: 'Sorting',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'data = [3, 1, 4, 1, 5, 9, 2]\ndata.sort()\nprint(data)             # [1, 1, 2, 3, 4, 5, 9]',
            },
            {
              t: 'ul',
              items: [
                'Descending: <code>data.sort(reverse=True)</code>.',
                '➕ <strong><code>sort()</code> vs <code>sorted()</code>:</strong> <code>list.sort()</code> changes the list in place and returns <code>None</code>; <code>sorted(list)</code> returns a <strong>new</strong> sorted list and leaves the original unchanged.',
                '⚠️ <code>data = data.sort()</code> is a classic bug — it sets <code>data</code> to <code>None</code>.',
                "➕ <code>sort(key=...)</code> sorts by a rule, e.g. <code>names.sort(key=len)</code> (by length). Python's sort is <strong>stable</strong> (equal items keep their original order).",
              ],
            },
            {
              t: 'h4',
              h: '<code>append()</code> vs <code>extend()</code> (a common interview question)',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'a = [1, 2, 3]\nb = [1, 2, 3]\n\na.append([4, 5])\nb.extend([4, 5])\n\nprint(a)   # [1, 2, 3, [4, 5]]   ← the whole list became ONE item (nested list)\nprint(b)   # [1, 2, 3, 4, 5]     ← items added separately',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> the lesson says <code>extend()</code> adds items "from another list". Precisely, it accepts <strong>any iterable</strong>. That includes strings, where each <em>character</em> is added: <code>x = [1, 2]; x.extend("ab")</code> → <code>[1, 2, \'a\', \'b\']</code>.',
              k: 'clar',
            },
            {
              t: 'h4',
              h: 'Lists and aliasing (mutability gotcha)',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'a = [1, 2]\nb = a            # b is the SAME list, not a copy\nb.append(3)\nprint(a)         # [1, 2, 3]\n\nc = a.copy()     # a real (shallow) copy',
            },
            {
              t: 'p',
              h: '➕ A shallow copy copies the outer list only; any nested lists inside are still shared. Use <code>copy.deepcopy()</code> when you need fully independent nested data. Another trap: <code>[[0] * 3] * 3</code> creates three references to the <strong>same</strong> inner list.',
            },
            {
              t: 'h4',
              h: 'Performance facts ➕',
            },
            {
              t: 'p',
              h: 'Python lists are dynamic arrays. Indexing and <code>append()</code> and <code>pop()</code> (from the end) are fast; <code>insert(0, x)</code>, <code>remove(x)</code>, <code>pop(0)</code> and <code>x in my_list</code> need to scan/shift items and take time proportional to the list length (O(n)).',
            },
          ],
          num: '8.6',
        },
        {
          title: 'Assignment 1 — worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — <code>append()</code> vs <code>extend()</code>, <code>remove()</code> vs <code>pop()</code></strong>',
            },
            {
              t: 'table',
              head: ['Method', 'Explanation', 'Example', 'Data Engineering use'],
              rows: [
                [
                  '<code>append(x)</code>',
                  'Adds one item',
                  "<code>files.append('mar.csv')</code>",
                  'Add one newly arrived file to a processing queue',
                ],
                [
                  '<code>extend(items)</code>',
                  'Adds many items',
                  "<code>files.extend(['apr.csv', 'may.csv'])</code>",
                  'Merge a batch of new files into the list',
                ],
                [
                  '<code>remove(x)</code>',
                  'Deletes first item with that <strong>value</strong>',
                  "<code>tables.remove('temp_table')</code>",
                  "Drop a table name you know you don't want",
                ],
                [
                  '<code>pop(i)</code>',
                  'Deletes (and returns) item at that <strong>position</strong>',
                  '<code>last = queue.pop()</code>',
                  'Take the last/next job from a work list',
                ],
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — List operations</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'tables = ["customers", "orders", "products", "returns", "payments"]\n\nprint(tables[0])                       # customers\nprint(tables[-1])                      # payments\n\ntables.append("sales")\ntables.extend(["shipments", "inventory"])\ntables.remove("orders")\n\nprint(tables)\n# [\'customers\', \'products\', \'returns\', \'payments\', \'sales\', \'shipments\', \'inventory\']',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Processing tables</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'tables = ["customers", "orders", "products", "returns"]\n\nfor table in tables:\n    print(f"Starting load for {table}")\n    print(f"Completed load for {table}")\n    print()          # blank line between tables',
            },
            {
              t: 'p',
              h: '<strong>Q4 — Sorting</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'numbers = [8, 3, 1, 9, 2, 6]\n\nprint(sorted(numbers))                 # [1, 2, 3, 6, 8, 9]\nprint(sorted(numbers, reverse=True))   # [9, 8, 6, 3, 2, 1]',
            },
            {
              t: 'p',
              h: 'Using <code>sorted()</code> keeps the original list intact, so both orders can be produced from the same list.',
            },
            {
              t: 'p',
              h: '<strong>Q5 — Reverse using slicing</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'numbers = [8, 3, 1, 9, 2, 6]\nprint(numbers[::-1])     # [6, 2, 9, 1, 3, 8]',
            },
            {
              t: 'p',
              h: '(<code>reverse()</code> changes the list in place; <code>reversed()</code> returns an iterator; <code>[::-1]</code> creates a new reversed list.)',
            },
            {
              t: 'p',
              h: '<strong>Bonus — <code>add_if_new</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def add_if_new(processed_files, new_file):\n    if new_file not in processed_files:\n        processed_files.append(new_file)\n    return processed_files\n\nprocessed = ["jan.csv", "feb.csv"]\nadd_if_new(processed, "mar.csv")\nadd_if_new(processed, "feb.csv")\nprint(processed)     # [\'jan.csv\', \'feb.csv\', \'mar.csv\']',
            },
            {
              t: 'p',
              h: 'The function modifies the list passed in (lists are mutable) <em>and</em> returns it. ➕ For very large collections of processed files, a <code>set</code> gives much faster membership checks.',
            },
          ],
          num: '8.7',
          sol: true,
        },
        {
          title: 'Assignment 2 — HackerRank practice',
          blocks: [
            {
              t: 'h4',
              h: '(a) HackerRank "Lists"',
            },
            {
              t: 'p',
              h: 'You receive <code>N</code> commands (one per line) and apply each to an initially empty list: <code>insert i e</code>, <code>print</code>, <code>remove e</code>, <code>append e</code>, <code>sort</code>, <code>pop</code>, <code>reverse</code>.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'N = int(input())\narr = []\n\nfor _ in range(N):\n    cmd, *args = input().split()\n    if cmd == "insert":\n        arr.insert(int(args[0]), int(args[1]))\n    elif cmd == "print":\n        print(arr)\n    elif cmd == "remove":\n        arr.remove(int(args[0]))\n    elif cmd == "append":\n        arr.append(int(args[0]))\n    elif cmd == "sort":\n        arr.sort()\n    elif cmd == "pop":\n        arr.pop()\n    elif cmd == "reverse":\n        arr.reverse()',
            },
            {
              t: 'p',
              h: 'Sample (12 commands: <code>insert 0 5</code>, <code>insert 1 10</code>, <code>insert 0 6</code>, <code>print</code>, <code>remove 6</code>, <code>append 9</code>, <code>append 1</code>, <code>sort</code>, <code>print</code>, <code>pop</code>, <code>reverse</code>, <code>print</code>) gives:',
            },
            {
              t: 'code',
              lang: 'text',
              code: '[6, 5, 10]\n[1, 5, 9, 10]\n[9, 5, 1]',
            },
            {
              t: 'h4',
              h: '(b) HackerRank "Find the Runner-Up Score"',
            },
            {
              t: 'p',
              h: 'Input: <code>n</code> on the first line, then <code>n</code> scores on the second line. Output: the <strong>second-highest distinct</strong> score.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'n = int(input())\nscores = list(map(int, input().split()))\n\nprint(sorted(set(scores))[-2])',
            },
            {
              t: 'p',
              h: 'For <code>2 3 6 6 5</code> the answer is <code>5</code>.',
            },
            {
              t: 'p',
              h: '⚠️ <strong>Duplicate trap:</strong> <code>sorted(scores)[-2]</code> would give <code>6</code> (the duplicate maximum). That is why you must remove duplicates (<code>set</code>) first, or skip values equal to the maximum.',
              k: 'warn',
            },
          ],
          num: '8.8',
          sol: true,
        },
        {
          title: 'Assignment 3 — LeetCode practice',
          blocks: [
            {
              t: 'p',
              h: '<strong>Move Zeroes</strong> — move all <code>0</code>s to the end, keep the order of other items, modify the list <strong>in place</strong>.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def move_zeroes(nums):\n    pos = 0                       # next position for a non-zero value\n    for n in nums:\n        if n != 0:\n            nums[pos] = n\n            pos += 1\n    for i in range(pos, len(nums)):\n        nums[i] = 0               # fill the rest with zeros\n\nnums = [0, 1, 0, 3, 12]\nmove_zeroes(nums)\nprint(nums)                       # [1, 3, 12, 0, 0]',
            },
            {
              t: 'p',
              h: 'Tested: <code>[0,0,1]</code> → <code>[1,0,0]</code>, <code>[1,2,3]</code> → <code>[1,2,3]</code>, <code>[0]</code> → <code>[0]</code>. ✅ <strong>Clarification:</strong> on LeetCode this problem\'s method returns nothing (<code>None</code>); the judge inspects the <strong>modified</strong> <code>nums</code>. The "Output" lines in the assignment show the list\'s final state.',
            },
            {
              t: 'p',
              h: '<strong>Find Largest Number (no <code>max()</code>/<code>sort()</code>)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def find_largest(nums):\n    largest = nums[0]             # assume the first is the largest\n    for n in nums[1:]:\n        if n > largest:\n            largest = n\n    return largest\n\nprint(find_largest([4, 8, 1, 9, 3]))     # 9\nprint(find_largest([100]))               # 100\nprint(find_largest([-5, -2, -10]))       # -2',
            },
            {
              t: 'p',
              h: "⚠️ Don't start with <code>largest = 0</code> — it fails for all-negative lists. ➕ An empty list would raise <code>IndexError</code>; real code should handle that case.",
              k: 'warn',
            },
          ],
          num: '8.9',
          sol: true,
        },
      ],
      takeaways: [
        'Lists are ordered, mutable, allow duplicates; indexes start at 0; slices exclude <code>stop</code>.',
        '<code>append</code> (one item) vs <code>extend</code> (each item of an iterable); <code>remove</code> (by value) vs <code>pop</code> (by position).',
        '<code>sort()</code> is in place and returns <code>None</code>; <code>sorted()</code> returns a new list; <code>[::-1]</code> reverses via slicing.',
        "Beware aliasing: <code>b = a</code> doesn't copy.",
      ],
    },
    {
      day: 9,
      title: 'Day 9 — List Comprehensions',
      question: 'How do I build/filter/transform lists concisely and readably?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>list comprehension</strong> builds a new list in a single, readable expression.',
            },
          ],
        },
        {
          title: 'Loop vs comprehension',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n\n# Traditional loop\nevens = []\nfor n in numbers:\n    if n % 2 == 0:\n        evens.append(n)\n\n# List comprehension — same result\nevens = [n for n in numbers if n % 2 == 0]\nprint(evens)        # [2, 4, 6, 8, 10]',
            },
          ],
          num: '9.1',
        },
        {
          title: 'Syntax — three parts',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: '[expression for item in iterable if condition]',
            },
            {
              t: 'table',
              head: ['Part', 'Meaning'],
              rows: [
                ['<strong>Expression</strong>', 'What is added to the new list (can transform the item)'],
                ['<strong>Loop</strong> (<code>for item in iterable</code>)', 'Where the values come from'],
                [
                  '<strong>Condition</strong> (optional <code>if</code>)',
                  'Which items are included (filter)',
                ],
              ],
            },
          ],
          num: '9.2',
        },
        {
          title: 'Examples from the lesson',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "# Squares\nnumbers = [1, 2, 3, 4, 5]\nsquares = [n**2 for n in numbers]               # [1, 4, 9, 16, 25]\n\n# Uppercase table names\ntables = ['customers', 'orders', 'products']\nupper_tables = [t.upper() for t in tables]      # ['CUSTOMERS', 'ORDERS', 'PRODUCTS']\n\n# Filter CSV files\nfiles = ['customers.csv', 'orders.csv', 'error.log', 'products.csv']\ncsv_files = [f for f in files if f.endswith('.csv')]\n# ['customers.csv', 'orders.csv', 'products.csv']",
            },
          ],
          num: '9.3',
        },
        {
          title: '➕ Important extra details',
          blocks: [
            {
              t: 'p',
              h: '<strong><code>if</code> at the end = filter; <code>if … else</code> at the front = transform.</strong> These are different:',
            },
            {
              t: 'code',
              lang: 'python',
              code: '# FILTER (keeps only some items): condition goes at the END\n[n for n in range(1, 6) if n % 2 == 0]              # [2, 4]\n\n# TRANSFORM with if/else (keeps all items): conditional expression goes at the FRONT\n[n if n % 2 == 0 else -n for n in range(1, 6)]      # [-1, 2, -3, 4, -5]',
            },
            {
              t: 'p',
              h: '<strong>Multiple loops</strong> read in the same order as nested <code>for</code> loops:',
            },
            {
              t: 'code',
              lang: 'python',
              code: '[[i, j] for i in range(2) for j in range(2)]\n# [[0, 0], [0, 1], [1, 0], [1, 1]]',
            },
            {
              t: 'p',
              h: '<strong>Other comprehensions exist too:</strong>',
            },
            {
              t: 'table',
              head: ['Kind', 'Syntax', 'Result'],
              rows: [
                ['List', '<code>[x for x in items]</code>', '<code>list</code>'],
                [
                  'Set',
                  '<code>{x % 3 for x in range(10)}</code>',
                  '<code>set</code> → <code>{0, 1, 2}</code>',
                ],
                ['Dict', '<code>{n: n*n for n in range(3)}</code>', '<code>{0: 0, 1: 1, 2: 4}</code>'],
                [
                  'Generator',
                  '<code>(x*x for x in items)</code>',
                  'lazy iterator (not a list) — memory-friendly for huge data',
                ],
              ],
            },
            {
              t: 'p',
              h: '<strong>Other facts</strong>',
            },
            {
              t: 'ul',
              items: [
                "A comprehension builds a <strong>new</strong> list; it doesn't modify the original.",
                'Variables used inside a comprehension are local to it (Python 3).',
                'Comprehensions are typically a bit faster than an equivalent <code>append</code> loop, but the real reason to use them is clarity.',
                "You can't use <code>break</code>/<code>continue</code> inside a comprehension, and you shouldn't use one just to run side effects (e.g. <code>[print(x) for x in items]</code>) — use a normal loop.",
              ],
            },
          ],
          num: '9.4',
        },
        {
          title: 'Assignment 1 — worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Rewrite as a comprehension</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'result = [x ** 2 for x in range(1, 11) if x % 2 != 0]\nprint(result)       # [1, 9, 25, 49, 81]',
            },
            {
              t: 'p',
              h: 'Three parts: expression <code>x ** 2</code>; loop <code>for x in range(1, 11)</code>; condition <code>if x % 2 != 0</code>.',
            },
            {
              t: 'p',
              h: '<em>Prefer a normal loop when:</em> the logic needs several statements, <code>try/except</code> error handling, logging, <code>break</code>/<code>continue</code>, or multiple nested conditions that would make a one-liner hard to read.',
            },
            {
              t: 'p',
              h: '<strong>Q2 — Basic practice</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n\nevens = [n for n in numbers if n % 2 == 0]   # [2, 4, 6, 8, 10]\nodds  = [n for n in numbers if n % 2 != 0]   # [1, 3, 5, 7, 9]\nsquares = [n ** 2 for n in numbers]          # [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\ncubes = [n ** 3 for n in numbers]            # [1, 8, 27, 64, 125, 216, 343, 512, 729, 1000]',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Strings</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "tables = [\"customers\", \"orders\", \"products\", \"returns\"]\n\nupper = [t.upper() for t in tables]      # ['CUSTOMERS', 'ORDERS', 'PRODUCTS', 'RETURNS']\nlong_names = [t for t in tables if len(t) > 7]   # ['customers', 'products']\nlengths = [len(t) for t in tables]       # [9, 6, 8, 7]",
            },
            {
              t: 'p',
              h: '(<code>returns</code> has exactly 7 characters, so it is <strong>not</strong> longer than 7.)',
            },
            {
              t: 'p',
              h: '<strong>Q4 — File filtering</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "files = [\"customers.csv\", \"orders.csv\", \"error.log\",\n         \"products.csv\", \"temp.txt\", \"sales.csv\"]\n\ncsv_files = [f for f in files if f.endswith(\".csv\")]\n# ['customers.csv', 'orders.csv', 'products.csv', 'sales.csv']\n\nnon_csv = [f for f in files if not f.endswith(\".csv\")]\n# ['error.log', 'temp.txt']\n\nno_ext = [f.rsplit(\".\", 1)[0] for f in files]\n# ['customers', 'orders', 'error', 'products', 'temp', 'sales']",
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> <code>f.split(".")[0]</code> also works here, but breaks for names with several dots (<code>data.v2.csv</code> → <code>data</code>). <code>rsplit(".", 1)[0]</code> splits only at the <strong>last</strong> dot; <code>pathlib.Path(f).stem</code> is the standard-library way.',
              k: 'clar',
            },
            {
              t: 'p',
              h: '<strong>Q5 — Reflection (model points)</strong> Comprehensions improve readability for simple filter/transform tasks that fit on one line, because the intent is visible at a glance. They hurt readability when they get long, deeply nested or contain complex conditions — a short loop is easier to read, debug and log. Shorter is <strong>not</strong> always better; in production Data Engineering, readable and maintainable code beats clever code.',
            },
          ],
          num: '9.5',
          sol: true,
        },
        {
          title: 'Assignment 2 — HackerRank practice',
          blocks: [
            {
              t: 'p',
              h: '<strong>List Comprehensions</strong> — read integers <code>x</code>, <code>y</code>, <code>z</code>, <code>n</code> (each on its own line) and print all <code>[i, j, k]</code> with <code>0 ≤ i ≤ x</code>, <code>0 ≤ j ≤ y</code>, <code>0 ≤ k ≤ z</code> and <code>i + j + k != n</code>, in increasing order:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'x = int(input())\ny = int(input())\nz = int(input())\nn = int(input())\n\nprint([[i, j, k]\n       for i in range(x + 1)\n       for j in range(y + 1)\n       for k in range(z + 1)\n       if i + j + k != n])',
            },
            {
              t: 'p',
              h: 'For <code>x=y=z=1, n=2</code>: <code>[[0, 0, 0], [0, 0, 1], [0, 1, 0], [1, 0, 0], [1, 1, 1]]</code>.',
            },
            {
              t: 'p',
              h: '<strong>Nested Lists</strong> — read <code>N</code>, then for each student a name line and a grade line; print the names of the students with the <strong>second lowest grade</strong>, alphabetically, one per line.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'n = int(input())\nstudents = []\nfor _ in range(n):\n    name = input()\n    score = float(input())\n    students.append([name, score])\n\nsecond_lowest = sorted({s[1] for s in students})[1]   # distinct grades, 2nd smallest\n\nfor name in sorted(s[0] for s in students if s[1] == second_lowest):\n    print(name)',
            },
            {
              t: 'p',
              h: '(For Harry 37.21, Berry 37.21, Tina 37.2, Akriti 41, Harsh 39 → <code>Berry</code>, <code>Harry</code>.)',
            },
          ],
          num: '9.6',
          sol: true,
        },
        {
          title: 'Assignment 3 — LeetCode "Missing Number"',
          blocks: [
            {
              t: 'p',
              h: 'The list has <code>n</code> numbers taken from <code>0…n</code> with exactly one missing. The sum of <code>0…n</code> is <code>n(n+1)/2</code>; subtract the actual sum.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def missing_number(nums):\n    n = len(nums)                       # n = how many numbers are in the list\n    expected_sum = n * (n + 1) // 2\n    return expected_sum - sum(nums)\n\nprint(missing_number([3, 0, 1]))                    # 2\nprint(missing_number([0, 1]))                       # 2\nprint(missing_number([9, 6, 4, 2, 3, 5, 7, 0, 1]))  # 8\nprint(missing_number([0]))                          # 1',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> in the hint, <code>n</code> is <strong><code>len(nums)</code></strong> (the top of the range <code>0…n</code>), not any value in the list. ➕ The XOR approach (<code>n ^ i ^ nums[i]</code> for all <code>i</code>) also works with O(1) extra space and no large sums. Data Engineering link: finding missing partitions/files/IDs in a sequence.',
              k: 'clar',
            },
          ],
          num: '9.7',
          sol: true,
        },
      ],
      takeaways: [
        '<code>[expression for item in iterable if condition]</code> — expression, loop, optional filter.',
        'Filter <code>if</code> goes at the end; <code>if/else</code> transformation goes at the front.',
        'Use comprehensions for simple transforms; use loops when logic gets complex.',
        'Missing number = expected sum − actual sum.',
      ],
    },
    {
      day: 10,
      title: 'Day 10 — Frequency Counting and <code>Counter</code>',
      question: 'How do I count, find duplicates and find the most common values?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: '<strong>Frequency counting</strong> = counting how many times each value appears. It underlies duplicate detection, most-common values, error-code analysis, majority-element questions and data-quality checks. 💡 <em>Interview signal:</em> "count occurrences", "most frequent", "duplicates", "majority" → think dictionary or <code>Counter</code>.',
            },
          ],
        },
        {
          title: 'Quick dictionary reminder',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "employee = {'name': 'Alice', 'country': 'US'}\nprint(employee)      # {'name': 'Alice', 'country': 'US'}",
            },
            {
              t: 'p',
              h: '<code>name</code> and <code>country</code> are <strong>keys</strong>; <code>Alice</code> and <code>US</code> are <strong>values</strong>. (Dictionaries are covered fully on Days 11–13.)',
            },
          ],
          num: '10.1',
        },
        {
          title: 'Manual counting with a dictionary',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "regions = ['US', 'EU', 'APAC', 'US', 'US', 'EU', 'APAC', 'US']\n\nfreq = {}\nfor region in regions:\n    freq[region] = freq.get(region, 0) + 1\n\nprint(freq)          # {'US': 4, 'EU': 2, 'APAC': 2}",
            },
            {
              t: 'p',
              h: 'How it works:',
            },
            {
              t: 'ol',
              items: [
                '<code>freq</code> starts empty.',
                "<code>freq.get(region, 0)</code> returns the current count, or <strong>0</strong> if the region hasn't been seen yet.",
                'Adding 1 and storing it back updates the count.',
              ],
            },
            {
              t: 'p',
              h: 'Why a dictionary? It maps each unique value (key) to its count (value), with fast lookup by key (average O(1)).',
            },
            {
              t: 'p',
              h: '➕ Alternative: <code>collections.defaultdict(int)</code> — missing keys start at 0 automatically.',
            },
          ],
          num: '10.2',
        },
        {
          title: '<code>Counter</code>',
          blocks: [
            {
              t: 'p',
              h: '<code>Counter</code> (from the <code>collections</code> module) counts the items of any iterable automatically.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "from collections import Counter\n\nregions = ['US', 'EU', 'APAC', 'US', 'US', 'EU', 'APAC', 'US']\ncounts = Counter(regions)\n\nprint(counts)     # Counter({'US': 4, 'EU': 2, 'APAC': 2})",
            },
            {
              t: 'p',
              h: '➕ <strong>Facts</strong>',
            },
            {
              t: 'ul',
              items: [
                '<code>Counter</code> is a <strong>subclass of <code>dict</code></strong>, so dictionary operations (<code>.items()</code>, <code>[key]</code>, <code>len()</code>) work.',
                "Looking up a missing key returns <strong>0</strong> instead of raising <code>KeyError</code>: <code>counts['XX']</code> → <code>0</code>.",
                "Counting works on strings too: <code>Counter(\"hello\")</code> → <code>Counter({'l': 2, 'h': 1, 'e': 1, 'o': 1})</code>.",
                "Other methods: <code>update()</code>, <code>subtract()</code>, <code>elements()</code>, and <code>+</code>/<code>-</code> between Counters (<code>Counter(a=2) + Counter(a=1, b=1)</code> → <code>Counter({'a': 3, 'b': 1})</code>).",
              ],
            },
          ],
          num: '10.3',
        },
        {
          title: '<code>most_common()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "print(counts.most_common(1))   # [('US', 4)]\nprint(counts.most_common(2))   # [('US', 4), ('EU', 2)]",
            },
            {
              t: 'ul',
              items: [
                'Returns a <strong>list of <code>(value, count)</code> tuples</strong>, highest count first.',
                '<code>most_common()</code> with no argument returns everything, sorted.',
                '➕ Items with equal counts appear in the order they were first encountered (Python 3.7+).',
              ],
            },
          ],
          num: '10.4',
        },
        {
          title: 'Finding duplicates',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: 'customer_ids = [101, 102, 103, 101, 105, 102, 106]\ncounts = Counter(customer_ids)\n\nfor customer_id, count in counts.items():\n    if count > 1:\n        print(customer_id)       # 101  then  102',
            },
            {
              t: 'p',
              h: 'Duplicate IDs (customer, order, transaction) are a serious data-quality problem before loading a warehouse.',
            },
            {
              t: 'p',
              h: '➕ One-line version: <code>[k for k, v in counts.items() if v &gt; 1]</code> → <code>[101, 102]</code>.',
            },
          ],
          num: '10.5',
        },
        {
          title: 'Most common error code',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "error_codes = ['404', '500', '404', '200', '404', '500']\ncounts = Counter(error_codes)\n\nprint(counts)                   # Counter({'404': 3, '500': 2, '200': 1})\nprint(counts.most_common(1))    # [('404', 3)]",
            },
          ],
          num: '10.6',
        },
        {
          title: 'Majority element (interview pattern)',
          blocks: [
            {
              t: 'p',
              h: 'An element that appears <strong>more than n/2 times</strong>:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'nums = [2, 2, 1, 1, 1, 2, 2]\ncounts = Counter(nums)\n\nfor num, count in counts.items():\n    if count > len(nums) / 2:\n        print(num)          # 2',
            },
            {
              t: 'p',
              h: '(<code>2</code> appears 4 times; <code>len(nums) / 2 = 3.5</code>.)',
            },
            {
              t: 'p',
              h: '➕ Advanced: the <strong>Boyer–Moore voting algorithm</strong> finds a majority element using O(1) extra memory (for problems that guarantee one exists).',
            },
          ],
          num: '10.7',
        },
        {
          title: 'What interviewers test',
          blocks: [
            {
              t: 'p',
              h: 'Choosing the right data structure, using dictionaries effectively, counting occurrences, finding duplicates and most-frequent values, and writing clean loop logic.',
            },
          ],
          num: '10.8',
        },
        {
          title: 'Assignment 1 — worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts</strong>',
            },
            {
              t: 'ul',
              items: [
                '<em>Frequency counting:</em> counting how many times each distinct value appears in a collection.',
                '<em>Why a dictionary:</em> unique keys map naturally to counts; lookups/updates are fast.',
                "<em><code>freq.get(value, 0)</code>:</em> returns the existing count of <code>value</code>, or <code>0</code> if it isn't in the dictionary yet — avoiding a <code>KeyError</code>.",
                '<em><code>Counter</code>:</em> a ready-made dict subclass that counts items for you and offers <code>most_common()</code>.',
                '<em>DE example:</em> counting job statuses, error codes, or file types in a log; finding duplicate IDs before a load.',
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Manual count</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "statuses = ['SUCCESS', 'FAILED', 'SUCCESS', 'RUNNING', 'SUCCESS', 'FAILED', 'SUCCESS']\n\nstatus_count = {}\nfor s in statuses:\n    status_count[s] = status_count.get(s, 0) + 1\n\nprint(status_count)    # {'SUCCESS': 4, 'FAILED': 2, 'RUNNING': 1}",
            },
            {
              t: 'p',
              h: '<strong>Q3 — With <code>Counter</code></strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "from collections import Counter\n\ncounts = Counter(statuses)\nprint(counts)                  # Counter({'SUCCESS': 4, 'FAILED': 2, 'RUNNING': 1})\nprint(counts.most_common(1))   # [('SUCCESS', 4)]\nprint(counts.most_common(2))   # [('SUCCESS', 4), ('FAILED', 2)]",
            },
            {
              t: 'p',
              h: "<strong>Q4 — Duplicates:</strong> prints <code>101</code> and <code>102</code> (code in §10.5). <strong>Q5 — Error code:</strong> counts <code>{'404': 3, '500': 2, '200': 1}</code>; most common <code>('404', 3)</code> — <code>counts.most_common(1)[0]</code> returns just the tuple. <strong>Bonus — Majority element:</strong> <code>2</code> (code in §10.7).",
            },
          ],
          num: '10.9',
          sol: true,
        },
        {
          title: 'Assignment 2 — HackerRank "Collections.Counter()" (shoe shop)',
          blocks: [
            {
              t: 'p',
              h: 'Input: number of shoes <code>X</code>; their sizes; number of customers <code>N</code>; then <code>N</code> lines of <code>size price</code>. A customer buys only if that size is still in stock. Print the total earnings.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'from collections import Counter\n\nx = int(input())\nsizes = Counter(map(int, input().split()))\nn = int(input())\n\nearnings = 0\nfor _ in range(n):\n    size, price = map(int, input().split())\n    if sizes[size] > 0:          # in stock (missing sizes return 0 with Counter)\n        earnings += price\n        sizes[size] -= 1         # one pair sold\n\nprint(earnings)',
            },
            {
              t: 'p',
              h: 'For the sample (sizes <code>2 3 4 5 6 8 7 6 5 18</code>; customers <code>6 55</code>, <code>6 45</code>, <code>6 55</code>, <code>4 40</code>, <code>18 60</code>, <code>10 50</code>) the answer is <strong>200</strong> (size 10 is not in stock). Notice how <code>Counter</code> returning <code>0</code> for missing keys makes the stock check simple.',
            },
          ],
          num: '10.10',
          sol: true,
        },
        {
          title: 'Assignment 3 — LeetCode "Running Sum of 1D Array"',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>running total / prefix sum</strong>: each element is the sum of everything up to that index.',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'def running_sum(nums):\n    running_total = 0\n    result = []\n    for n in nums:\n        running_total += n\n        result.append(running_total)\n    return result\n\nprint(running_sum([1, 2, 3, 4]))          # [1, 3, 6, 10]\nprint(running_sum([1, 1, 1, 1, 1]))       # [1, 2, 3, 4, 5]\nprint(running_sum([3, 1, 2, 10, 1]))      # [3, 4, 6, 16, 17]',
            },
            {
              t: 'p',
              h: '➕ Standard-library shortcut: <code>list(itertools.accumulate(nums))</code>. Prefix sums let you compute the sum of any range quickly: <code>sum(i..j) = prefix[j] - prefix[i-1]</code>. DE uses: cumulative revenue, records processed so far.',
            },
          ],
          num: '10.11',
          sol: true,
        },
      ],
      takeaways: [
        'Frequency counting = <code>dict</code> + <code>.get(key, 0) + 1</code>, or <code>Counter</code>.',
        '<code>most_common(n)</code> → list of <code>(value, count)</code>; duplicates → count &gt; 1; majority → count &gt; n/2.',
        'Running sum keeps a cumulative variable while looping.',
      ],
    },
    {
      day: 11,
      title: 'Day 11 — Dictionaries: Introduction',
      question: 'How do I store labelled data (configs, records) and look it up safely?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>dictionary</strong> (<code>dict</code>) stores data as <strong>key–value pairs</strong>. Lists identify items by position; dictionaries identify them by <strong>meaningful labels</strong>. 💡 Rule: use a dictionary when you want to store values <em>with names</em>.',
            },
            {
              t: 'code',
              lang: 'python',
              code: "job_config = {\n    'job_name': 'daily_customer_ingest',\n    'source': 's3://bucket/raw/',\n    'batch_size': 10000,\n    'active': True\n}\nprint(job_config)",
            },
            {
              t: 'code',
              lang: 'text',
              code: "{'job_name': 'daily_customer_ingest', 'source': 's3://bucket/raw/', 'batch_size': 10000, 'active': True}",
            },
            {
              t: 'p',
              h: '➕ <strong>Key facts</strong>',
            },
            {
              t: 'ul',
              items: [
                "<strong>Keys are unique.</strong> If you repeat a key, the last value wins: <code>{'a': 1, 'a': 2}</code> → <code>{'a': 2}</code>.",
                '<strong>Keys must be hashable (effectively immutable):</strong> <code>str</code>, <code>int</code>, <code>float</code>, <code>bool</code>, <code>tuple</code> of immutables are OK; a <code>list</code> or <code>dict</code> as a key raises <code>TypeError: unhashable type</code>. Values can be anything.',
                '<strong>Ordering:</strong> dictionaries keep <strong>insertion order</strong> (guaranteed since Python 3.7).',
                'Lookups, inserts and deletes by key are fast (average O(1)).',
                'Empty dict: <code>{}</code> or <code>dict()</code>.',
              ],
            },
          ],
        },
        {
          title: 'Accessing values',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "print(job_config['job_name'])    # daily_customer_ingest\nprint(job_config['source'])      # s3://bucket/raw/",
            },
          ],
          num: '11.1',
        },
        {
          title: 'Adding, updating and deleting',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "job_config = {'job_name': 'daily_customer_ingest', 'batch_size': 10000, 'active': True}\n\njob_config['region'] = 'us-east-1'     # add (new key)\njob_config['batch_size'] = 5000        # update (existing key)\ndel job_config['active']               # delete\n\nprint(job_config)\n# {'job_name': 'daily_customer_ingest', 'batch_size': 5000, 'region': 'us-east-1'}",
            },
            {
              t: 'p',
              h: "➕ Also: <code>pop(key)</code> removes and returns the value (<code>pop(key, default)</code> avoids an error if missing); <code>popitem()</code> removes the last inserted pair; <code>update({...})</code> merges another dict in; <code>clear()</code> empties; Python 3.9+ supports merging with <code>|</code> (<code>{'a': 1} | {'b': 2}</code> → <code>{'a': 1, 'b': 2}</code>). <code>del d[key]</code> raises <code>KeyError</code> if the key doesn't exist.",
            },
          ],
          num: '11.2',
        },
        {
          title: '<code>.get()</code> vs direct access <code>[]</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "config = {'env': 'prod'}\n\nprint(config['timeout'])          # KeyError: 'timeout'\nprint(config.get('timeout'))      # None\nprint(config.get('timeout', 300)) # 300",
            },
            {
              t: 'table',
              head: [
                '',
                '<code>d[key]</code>',
                '<code>d.get(key)</code>',
                '<code>d.get(key, default)</code>',
              ],
              rows: [
                ['Key exists', 'value', 'value', 'value'],
                [
                  'Key missing',
                  '<strong><code>KeyError</code></strong>',
                  '<code>None</code>',
                  '<code>default</code>',
                ],
              ],
            },
            {
              t: 'p',
              h: '✅ <strong>Clarifications (important nuances)</strong>',
              k: 'clar',
            },
            {
              t: 'ul',
              items: [
                "The default applies only when the key is <strong>absent</strong>. If the key exists with the value <code>None</code>, <code>get()</code> returns that <code>None</code>: <code>{'a': None}.get('a', 'x')</code> → <code>None</code>.",
                '<code>.get()</code> is ideal for <strong>optional</strong> keys. For <strong>required</strong> settings (e.g. <code>source_path</code>), silently substituting a default can hide a real problem — it is often better to let a <code>KeyError</code> happen (or validate explicitly and raise a clear error).',
                '<code>key in my_dict</code> checks <strong>keys</strong> only (not values).',
              ],
            },
          ],
          num: '11.3',
        },
        {
          title: '<code>keys()</code>, <code>values()</code>, <code>items()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "config = {'env': 'prod', 'region': 'us-east-1', 'batch_size': 10000}\n\nprint(config.keys())     # dict_keys(['env', 'region', 'batch_size'])\nprint(config.values())   # dict_values(['prod', 'us-east-1', 10000])\nprint(config.items())    # dict_items([('env', 'prod'), ('region', 'us-east-1'), ('batch_size', 10000)])",
            },
            {
              t: 'table',
              head: ['Method', 'Returns'],
              rows: [
                ['<code>keys()</code>', 'all keys'],
                ['<code>values()</code>', 'all values'],
                ['<code>items()</code>', 'all <code>(key, value)</code> pairs'],
                ['<code>get()</code>', 'a value, safely'],
              ],
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> these return <strong>view objects</strong> (<code>dict_keys</code>, <code>dict_values</code>, <code>dict_items</code>), not lists. A view is <em>live</em> — it reflects later changes to the dictionary. Wrap in <code>list(...)</code> if you need a real list.',
              k: 'clar',
            },
          ],
          num: '11.4',
        },
        {
          title: 'Looping through a dictionary',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "job_config = {'job_name': 'daily_customer_ingest', 'batch_size': 10000, 'region': 'us-east-1'}\n\nfor key, value in job_config.items():\n    print(f'{key} = {value}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'job_name = daily_customer_ingest\nbatch_size = 10000\nregion = us-east-1',
            },
            {
              t: 'ul',
              items: [
                '<code>for key in d:</code> loops over <strong>keys</strong> only; <code>.values()</code> loops over values; <code>.items()</code> gives both (the most common).',
                "⚠️ Don't add/remove keys while looping over the same dictionary — Python raises <code>RuntimeError: dictionary changed size during iteration</code>. Build a <strong>new</strong> dictionary instead.",
              ],
            },
          ],
          num: '11.5',
        },
        {
          title: 'Data Engineering examples',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "customer = {'customer_id': 101, 'name': 'Alice', 'country': 'US', 'purchase_amount': 250.75}\n\nprint(customer['customer_id'])                       # 101\nprint(customer['name'])                              # Alice\nprint(customer.get('email', 'email_not_available'))  # email_not_available",
            },
            {
              t: 'p',
              h: 'A dictionary can represent a <strong>single row/record</strong>, a <strong>job configuration</strong>, an <strong>API response</strong> or <strong>metadata</strong>.',
            },
          ],
          num: '11.6',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: '<strong>Q1 — Concepts (model points)</strong> A dictionary stores key–value pairs. A key is a unique label that points to a value. Choose a dictionary over a list when data has meaningful names or you look things up by a label (config, records). <code>d[key]</code> raises <code>KeyError</code> if the key is missing; <code>d.get(key)</code> returns <code>None</code> or a default. <code>keys()</code>, <code>values()</code>, <code>items()</code> return live view objects of keys, values, and <code>(key, value)</code> pairs.',
            },
            {
              t: 'p',
              h: '<strong>Q2 — Employee</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "employee = {'employee_id': 101, 'name': 'Alice', 'country': 'US', 'salary': 95000}\n\nprint(employee['name'])                          # Alice\nemployee['department'] = 'Data Engineering'\nemployee['salary'] = 105000\nprint(employee.get('email', 'Not Available'))    # Not Available\n\nfor key, value in employee.items():\n    print(f'{key} = {value}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'employee_id = 101\nname = Alice\ncountry = US\nsalary = 105000\ndepartment = Data Engineering',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Config lookup</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "config = {\n    'source': 's3://raw/customers/',\n    'target': 's3://processed/customers/',\n    'batch_size': 10000\n}\n\ndef get_config_value(config, key, default='Not Available'):\n    return config.get(key, default)\n\nprint(get_config_value(config, 'source'))        # s3://raw/customers/\nprint(get_config_value(config, 'batch_size'))    # 10000\nprint(get_config_value(config, 'region'))        # Not Available",
            },
            {
              t: 'p',
              h: '<em>Why <code>.get()</code> helps (model points):</em> missing keys are common in real systems; <code>.get()</code> lets the pipeline use a sensible default or handle the gap deliberately instead of crashing with <code>KeyError</code>. (Use it for optional values; validate required ones explicitly.)',
            },
            {
              t: 'p',
              h: '<strong>Bonus — Customer formatter</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "customer = {'customer_id': 501, 'name': 'Priya', 'country': 'IN', 'purchase_amount': 325.75}\n\nprint(f\"Customer {customer['customer_id']}: {customer['name']} from \"\n      f\"{customer['country']} purchased {customer['purchase_amount']}\")\n# Customer 501: Priya from IN purchased 325.75\n\nprint(customer.get('email', 'email_not_available'))   # email_not_available",
            },
            {
              t: 'p',
              h: '(Inside an f-string delimited by double quotes, use single quotes for dictionary keys.)',
            },
          ],
          num: '11.7',
          sol: true,
        },
      ],
      takeaways: [
        'Dict = unique, hashable keys → values; insertion-ordered; fast lookup.',
        'Add/update by assignment, delete with <code>del</code>/<code>pop</code>.',
        '<code>[]</code> raises <code>KeyError</code>; <code>.get()</code> is safe for optional keys.',
        '<code>keys()/values()/items()</code> return live views; loop with <code>.items()</code>.',
      ],
    },
    {
      day: 12,
      title: 'Day 12 — Dictionary Operations',
      question: 'How do I clean, convert, transform and count with dictionaries?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'Practical dictionary patterns used constantly in Data Engineering and interviews: looping, building dictionaries from lists, cleaning missing values, transforming values and counting.',
            },
          ],
        },
        {
          title: 'Looping with <code>.items()</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "employee = {'id': 101, 'name': 'Alice', 'country': 'US', 'role': 'Data Engineer'}\n\nfor key, value in employee.items():\n    print(f'{key}: {value}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'id: 101\nname: Alice\ncountry: US\nrole: Data Engineer',
            },
            {
              t: 'p',
              h: '<strong>Use <code>.items()</code> instead of <code>.keys()</code></strong> when you need the value as well as the key (with <code>.keys()</code> you would have to look each value up again).',
            },
          ],
          num: '12.1',
        },
        {
          title: 'Two lists → one dictionary: <code>dict(zip())</code>',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "columns = ['id', 'name', 'salary', 'region']\nvalues = [1001, 'Priya', 95000.0, 'IN']\n\nrecord = dict(zip(columns, values))\nprint(record)    # {'id': 1001, 'name': 'Priya', 'salary': 95000.0, 'region': 'IN'}",
            },
            {
              t: 'ul',
              items: [
                '<code>zip(a, b)</code> pairs items position-by-position; <code>dict()</code> turns the pairs into key→value.',
                "➕ <code>zip</code> <strong>stops at the shortest</strong> input: <code>dict(zip(['a','b','c'], [1, 2]))</code> → <code>{'a': 1, 'b': 2}</code> (silently dropping <code>'c'</code>). In Python 3.10+, <code>zip(..., strict=True)</code> raises <code>ValueError</code> if the lengths differ — useful for catching bad rows.",
                'DE use: column names + row values → a <strong>record</strong>. Many rows: <code>[dict(zip(cols, row)) for row in rows]</code> gives a list of records (the idea behind <code>csv.DictReader</code>).',
              ],
            },
          ],
          num: '12.2',
        },
        {
          title: 'Removing missing values (<code>None</code>)',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "raw = {'name': 'Alice', 'dept': None, 'role': 'DE', 'salary': None}\n\nclean = {}\nfor key, value in raw.items():\n    if value is not None:\n        clean[key] = value\n\nprint(clean)     # {'name': 'Alice', 'role': 'DE'}",
            },
            {
              t: 'p',
              h: '➕ Same thing as a <strong>dictionary comprehension</strong>:',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'clean = {k: v for k, v in raw.items() if v is not None}',
            },
            {
              t: 'h4',
              h: '<code>if value is not None</code> vs <code>if value</code>',
            },
            {
              t: 'ul',
              items: [
                '<code>value is not None</code> removes <strong>only</strong> <code>None</code> (the missing marker).',
                "<code>if value</code> removes everything <strong>falsy</strong>: <code>None</code>, <code>0</code>, <code>0.0</code>, <code>False</code>, <code>''</code>, <code>[]</code>, <code>{}</code>, <code>set()</code>.",
                '⚠️ So <code>if value</code> can wrongly drop valid data such as a quantity of <code>0</code>, a flag of <code>False</code>, or an intentionally empty string:',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "{k: v for k, v in {'a': 0, 'b': '', 'c': False, 'd': 1}.items() if v}   # {'d': 1}  ← lost a, b, c!",
            },
            {
              t: 'p',
              h: '(Use <code>is not None</code> — the correct, identity-based check from Day 3.)',
            },
          ],
          num: '12.3',
        },
        {
          title: 'Transforming values into a new dictionary',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "prices = {'basic': 100, 'standard': 200, 'premium': 300}\n\nprices_with_tax = {}\nfor plan, price in prices.items():\n    prices_with_tax[plan] = price * 1.18\n\nprint(prices_with_tax)    # {'basic': 118.0, 'standard': 236.0, 'premium': 354.0}\n\n# comprehension version\nprices_with_tax = {plan: price * 1.18 for plan, price in prices.items()}",
            },
            {
              t: 'p',
              h: '➕ Floating-point arithmetic can show tiny errors (e.g. <code>0.1 * 3</code> → <code>0.30000000000000004</code>); for exact currency use <code>decimal.Decimal</code> or <code>round()</code> for display. Building a <strong>new</strong> dictionary is also safer than editing one while looping over it.',
            },
          ],
          num: '12.4',
        },
        {
          title: 'Frequency counting with a dictionary',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "tools = ['aws', 'glue', 'aws', 'spark', 'glue', 'aws']\n\ncounts = {}\nfor tool in tools:\n    counts[tool] = counts.get(tool, 0) + 1\n\nprint(counts)     # {'aws': 3, 'glue': 2, 'spark': 1}",
            },
            {
              t: 'p',
              h: 'Same pattern counts words, error codes, duplicate IDs, event types, file extensions.',
            },
          ],
          num: '12.5',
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
                '<code>keys()</code> → the keys; <code>values()</code> → the values; <code>items()</code> → <code>(key, value)</code> pairs.',
                '<code>.items()</code> instead of <code>.keys()</code> when both key and value are needed.',
                '<code>dict(zip(columns, values))</code> turns separate column-name and value lists (CSV rows, DB rows, API data) into a structured record.',
                "<code>if value is not None</code> removes only <code>None</code>; <code>if value</code> also treats <code>0</code>, <code>False</code>, <code>''</code> (and empty collections) as missing.",
              ],
            },
            {
              t: 'p',
              h: '<strong>Q2 — Parts A–D</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "# A — remove None values\njob_info = {'job': 'ingest', 'owner': None, 'team': 'DE', 'priority': None}\nclean_job = {}\nfor k, v in job_info.items():\n    if v is not None:\n        clean_job[k] = v\nprint(clean_job)       # {'job': 'ingest', 'team': 'DE'}\n\n# B — two lists to dict\ncols = ['id', 'name', 'email']\nvals = [1001, 'Priya', 'priya@co.com']\nperson = dict(zip(cols, vals))\nprint(person)          # {'id': 1001, 'name': 'Priya', 'email': 'priya@co.com'}\n\n# C — loop\nfor k, v in person.items():\n    print(f'{k} = {v}')\n# id = 1001\n# name = Priya\n# email = priya@co.com\n\n# D — frequency count\ntools = ['aws', 'glue', 'aws', 'spark', 'glue', 'aws']\ncounts = {}\nfor t in tools:\n    counts[t] = counts.get(t, 0) + 1\nprint(counts)          # {'aws': 3, 'glue': 2, 'spark': 1}",
            },
            {
              t: 'p',
              h: '<strong>Q3 — Schema dictionary</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def build_schema(cols, types):\n    return dict(zip(cols, types))\n\nprint(build_schema(['id', 'name', 'amount', 'status'],\n                   ['int', 'str', 'float', 'str']))\n# {'id': 'int', 'name': 'str', 'amount': 'float', 'status': 'str'}",
            },
            {
              t: 'p',
              h: '<em>Why dictionaries for schema/config/metadata:</em> they label every item (column → type), allow instant lookup by name, are easy to extend and loop over, and map directly to JSON — so schemas and configuration can be passed around, validated and stored easily.',
            },
            {
              t: 'p',
              h: '<strong>Bonus — Clean job configuration</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "config = {'env': 'prod', 'region': 'us-east-1', 'database': None, 'table': 'customers'}\n\nclean_config = {}\nfor k, v in config.items():\n    if v is not None:\n        clean_config[k] = v\n\nprint(clean_config)    # {'env': 'prod', 'region': 'us-east-1', 'table': 'customers'}",
            },
            {
              t: 'p',
              h: '<em>Why clean before loading:</em> missing values can cause type errors, failed inserts, wrong aggregations and silent data-quality problems downstream.',
            },
          ],
          num: '12.6',
          sol: true,
        },
      ],
      takeaways: [
        '<code>.items()</code> for key+value loops; <code>dict(zip(keys, values))</code> builds records and schemas.',
        'Remove missing values with <code>is not None</code> (not plain truthiness).',
        'Build a new dictionary to transform or clean; <code>counts.get(k, 0) + 1</code> counts frequencies.',
      ],
    },
    {
      day: 13,
      title: 'Day 13 — Nested Dictionaries',
      question: 'How do I handle JSON / API / AWS responses with several levels?',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'A <strong>nested dictionary</strong> is a dictionary inside another dictionary (and often lists inside dictionaries too). They represent multi-level structured data: JSON, API responses, boto3 (AWS SDK) responses, Glue job metadata and configuration files. 💡 Rule: <em>data inside data</em> → nested structures.',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> the Day 13 lesson says Day 12 covered "dictionary comprehension". Day 12\'s lesson actually used loops; comprehensions are introduced in these notes (§12.3–12.4 and §9.4) so you have them for reference.',
              k: 'clar',
            },
          ],
        },
        {
          title: 'Structure and access',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "pipeline = {\n    'name': 'daily_customer_load',\n    'steps': {\n        'extract':   {'source': 's3', 'format': 'csv'},\n        'transform': {'engine': 'python', 'filter': 'active'},\n        'load':      {'target': 'redshift', 'mode': 'append'}\n    },\n    'owners': ['alice', 'bob']\n}\n\nprint(pipeline['name'])                          # daily_customer_load\nprint(pipeline['steps']['extract']['source'])    # s3\nprint(pipeline['owners'][0])                     # alice",
            },
            {
              t: 'p',
              h: 'Read access like a path — one key (or list index) per level, outer → inner: <code>pipeline → steps → extract → source</code>.',
            },
          ],
          num: '13.1',
        },
        {
          title: 'Traversing with nested loops',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "for step_name, step_config in pipeline['steps'].items():\n    print(f'Step: {step_name}')\n    for setting, value in step_config.items():\n        print(f'  {setting} = {value}')",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'Step: extract\n  source = s3\n  format = csv\nStep: transform\n  engine = python\n  filter = active\nStep: load\n  target = redshift\n  mode = append',
            },
          ],
          num: '13.2',
        },
        {
          title: 'Checking if a key exists',
          blocks: [
            {
              t: 'code',
              lang: 'python',
              code: "config = {'env': 'prod', 'region': 'us-east-1'}\n\nif 'region' in config:\n    print('Region found')            # Region found\nif 'timeout' not in config:\n    print('Timeout not found')       # Timeout not found",
            },
          ],
          num: '13.3',
        },
        {
          title: 'Safe nested access with <code>.get()</code>',
          blocks: [
            {
              t: 'p',
              h: 'Direct access fails if any level is missing:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(pipeline['steps']['validate']['source'])   # KeyError: 'validate'",
            },
            {
              t: 'p',
              h: 'Chained <code>.get()</code> with <code>{}</code> defaults:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "source = (\n    pipeline\n    .get('steps', {})\n    .get('validate', {})\n    .get('source', 'not_available')\n)\nprint(source)        # not_available",
            },
            {
              t: 'p',
              h: 'Each <code>.get(key, {})</code> returns an empty dict when the key is missing, so the next <code>.get()</code> still works; only the last call supplies the final default.',
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification — limits of chained <code>.get()</code>:</strong> the <code>{}</code> default is used only when the key is <strong>absent</strong>. If the key exists but holds <code>None</code> (very common in JSON <code>null</code>), <code>.get()</code> returns <code>None</code>, and the next <code>.get()</code> crashes:',
              k: 'clar',
            },
            {
              t: 'code',
              lang: 'python',
              code: "{'steps': None}.get('steps', {}).get('x')\n# AttributeError: 'NoneType' object has no attribute 'get'",
            },
            {
              t: 'p',
              h: 'A more robust reusable helper ➕:',
            },
            {
              t: 'code',
              lang: 'python',
              code: "def deep_get(data, *keys, default=None):\n    for key in keys:\n        if isinstance(data, dict) and key in data:\n            data = data[key]\n        else:\n            return default\n    return data\n\ndeep_get(pipeline, 'steps', 'validate', 'source', default='not_available')   # 'not_available'",
            },
            {
              t: 'p',
              h: 'Another option is <code>try: ... except (KeyError, TypeError): ...</code>.',
            },
          ],
          num: '13.4',
        },
        {
          title: 'JSON ↔ Python mapping ➕',
          blocks: [
            {
              t: 'table',
              head: ['JSON', 'Python'],
              rows: [
                ['object <code>{}</code>', '<code>dict</code>'],
                ['array <code>[]</code>', '<code>list</code>'],
                ['string', '<code>str</code>'],
                ['number', '<code>int</code> / <code>float</code>'],
                ['<code>true</code> / <code>false</code>', '<code>True</code> / <code>False</code>'],
                ['<code>null</code>', '<code>None</code>'],
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: "import json\n\ndata = json.loads('{\"a\": 1, \"b\": [true, null, 1.5], \"c\": {\"d\": \"x\"}}')\n# {'a': 1, 'b': [True, None, 1.5], 'c': {'d': 'x'}}\n\ntext = json.dumps(data)      # dict → JSON string",
            },
            {
              t: 'p',
              h: '<code>loads</code>/<code>dumps</code> work with strings; <code>load</code>/<code>dump</code> work with files. JSON keys are always strings (<code>json.dumps({1: \'a\'})</code> → <code>\'{"1": "a"}\'</code>) and tuples become arrays.',
            },
          ],
          num: '13.5',
        },
        {
          title: 'Data Engineering examples',
          blocks: [
            {
              t: 'p',
              h: '<strong>Customer JSON record</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "customer = {\n    'customer_id': 101,\n    'name': 'Alice',\n    'address': {'city': 'Atlanta', 'state': 'GA', 'country': 'US'},\n    'orders': [\n        {'order_id': 9001, 'amount': 250.75},\n        {'order_id': 9002, 'amount': 125.50}\n    ]\n}\n\nprint(customer['address']['city'])          # Atlanta\nprint(customer['orders'][0]['order_id'])    # 9001\nprint(customer['orders'][1]['amount'])      # 125.5",
            },
            {
              t: 'p',
              h: '<strong>Glue job metadata (lesson example)</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "glue_job = {\n    'JobName': 'customer_ingest_job',\n    'JobRun': {'Status': 'SUCCEEDED', 'StartedOn': '2026-06-01', 'ExecutionTime': 320},\n    'Arguments': {'--source_path': 's3://raw/customers/', '--target_path': 's3://processed/customers/'}\n}\nprint(glue_job['JobRun']['Status'])           # SUCCEEDED\nprint(glue_job['Arguments']['--source_path']) # s3://raw/customers/",
            },
            {
              t: 'p',
              h: "✅ <strong>Clarification — real boto3 shape:</strong> the lesson's dictionary is an <strong>illustrative simplification</strong>. In a real <code>glue.get_job_run(JobName=..., RunId=...)</code> response, the data sits inside a <code>'JobRun'</code> dictionary (including <code>'JobName'</code>), the status field is called <strong><code>JobRunState</code></strong> (values such as <code>STARTING</code>, <code>RUNNING</code>, <code>SUCCEEDED</code>, <code>FAILED</code>, <code>TIMEOUT</code>…), <code>StartedOn</code> is a Python <code>datetime</code> (not a string), <code>ExecutionTime</code> is in <strong>seconds</strong>, and the response also contains <code>'ResponseMetadata'</code>. Job <code>Arguments</code> keys do begin with <code>--</code>, as shown. The nested-dict access skill is exactly the same:",
              k: 'clar',
            },
            {
              t: 'code',
              lang: 'python',
              code: "state = response['JobRun']['JobRunState']",
            },
          ],
          num: '13.6',
        },
        {
          title: 'Assignment worked solutions',
          blocks: [
            {
              t: 'p',
              h: "<strong>Q1 — Concepts (model points)</strong> A nested dictionary holds dictionaries (and lists) as values. JSON maps directly onto dicts/lists, so API and AWS responses are naturally nested. Access deep values one key at a time (<code>d['a']['b']['c']</code>). A <code>KeyError</code> occurs if any key along the path is missing. Chained <code>.get(key, {})</code> avoids the error by supplying a safe default at each level (with the <code>None</code> caveat above).",
            },
            {
              t: 'p',
              h: '<strong>Q2 — Reading nested values</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "job_data = {\n    'glue_job': {\n        'name': 'customer_ingest',\n        'region': 'us-east-1',\n        'stats': {'rows_read': 500000, 'rows_written': 498750, 'duration_sec': 147}\n    }\n}\n\njob = job_data['glue_job']\nprint(job['name'])                                          # customer_ingest\nprint(job['region'])                                        # us-east-1\n\nrows_rejected = job['stats']['rows_read'] - job['stats']['rows_written']\nprint(rows_rejected)                                        # 1250\n\nprint(round(job['stats']['duration_sec'] / 60, 1))          # 2.5  (147 / 60 = 2.45)",
            },
            {
              t: 'p',
              h: '➕ <code>round(2.45, 1)</code> gives <code>2.5</code> here, but be aware Python\'s <code>round()</code> works on the stored binary value and uses "round half to even" for exact ties (<code>round(2.5)</code> → <code>2</code>, <code>round(3.5)</code> → <code>4</code>).',
            },
            {
              t: 'p',
              h: '<strong>Q3 — Customer API response</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "print(customer['name'])                                     # Alice\nprint(customer['address']['city'])                          # Atlanta\nprint(customer['orders'][0]['order_id'])                    # 9001\n\ntotal = sum(order['amount'] for order in customer['orders'])\nprint(total)                                                # 376.25",
            },
            {
              t: 'p',
              h: '<em>Why APIs return nested data:</em> one entity (customer) has related sub-entities (address, orders) of varying size; nesting keeps related data together in one response without repeating fields. Data Engineers must navigate it and often <strong>flatten</strong> it into tables.',
            },
            {
              t: 'p',
              h: '<strong>Q4 — Safe access</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "pipeline = {'steps': {'extract': {'source': 's3'}}}\n\nprint(pipeline.get('steps', {}).get('extract', {}).get('source', 'not_available'))    # s3\nprint(pipeline.get('steps', {}).get('validate', {}).get('source', 'not_available'))   # not_available",
            },
            {
              t: 'p',
              h: 'Safer because a missing field no longer crashes the whole pipeline; you decide the fallback or handle the gap explicitly.',
            },
            {
              t: 'p',
              h: '<strong>Bonus — Traverse a pipeline</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: "pipeline = {\n    'extract':   {'source': 's3', 'format': 'csv'},\n    'transform': {'engine': 'python', 'filter': 'active'},\n    'load':      {'target': 'redshift', 'mode': 'append'}\n}\n\nfor step, settings in pipeline.items():\n    print(step)\n    for key, value in settings.items():\n        print(f'  {key} = {value}')\n    print()",
            },
            {
              t: 'code',
              lang: 'text',
              code: 'extract\n  source = s3\n  format = csv\n\ntransform\n  engine = python\n  filter = active\n\nload\n  target = redshift\n  mode = append',
            },
            {
              t: 'p',
              h: '➕ <strong>Copying nested data:</strong> <code>dict.copy()</code> is shallow — inner dicts/lists are still shared. Use <code>copy.deepcopy(d)</code> for an independent copy.',
            },
          ],
          num: '13.7',
          sol: true,
        },
      ],
      takeaways: [
        'Nested dict = dict (and lists) inside dict; read like a path.',
        'JSON ↔ dict/list/str/number/bool/None.',
        'Direct access raises <code>KeyError</code>; chained <code>.get(key, {})</code> is safer, but beware <code>None</code> values — use a helper or <code>try/except</code> for robustness.',
        'Nested loops traverse config-style structures.',
      ],
    },
  ],
  extras: [
    {
      id: 'appendix-2',
      kind: 'appendix',
      title: 'Appendix — How to Use HackerRank and LeetCode',
      sections: [
        {
          title: '',
          blocks: [
            {
              t: 'p',
              h: 'Your code can be logically right and still fail on these platforms if you ignore how they handle input and output.',
            },
          ],
        },
        {
          title: 'A. HackerRank',
          blocks: [
            {
              t: 'p',
              h: 'HackerRank gives <strong>input on standard input</strong> and checks your <strong>printed output</strong> against the expected output <strong>character by character</strong>.',
            },
            {
              t: 'p',
              h: '<strong>Reading input — common patterns</strong>',
            },
            {
              t: 'code',
              lang: 'python',
              code: 'n = int(input())                          # one integer on a line\narr = list(map(int, input().split()))     # "2 3 6 6 5" → [2, 3, 6, 6, 5]\na, b = input().split()                    # two values on one line (as strings)\nfor _ in range(n):                        # n lines of input\n    line = input()',
            },
            {
              t: 'p',
              h: '➕ <code>map()</code> returns an iterator in Python 3 — wrap it in <code>list()</code> if you need to reuse it or index it.',
            },
            {
              t: 'p',
              h: '<strong>Rules</strong>',
            },
            {
              t: 'ol',
              items: [
                '<strong>Print only the expected answer</strong> — <code>print(result)</code>, not <code>print("The runner-up score is:", result)</code>.',
                '<strong>No hard-coded sample values</strong> in the submitted code (<code>scores = [2, 3, 6, 6, 5]</code>) — read them with <code>input()</code>. Use hard-coded lists only while testing locally.',
                '<strong>Read the problem carefully:</strong> what each input line contains, how many lines, and the exact output format (spaces, separators, order, one value per line or all on one line).',
                'No extra text, blank lines or debugging prints; ➕ <code>print(*my_list)</code> prints items space-separated without brackets.',
                'Process: read statement → study sample input/output → write logic → print only the answer → <strong>Run Code</strong> on the sample → <strong>Submit Code</strong> for the hidden tests.',
              ],
            },
          ],
          sol: true,
        },
        {
          title: 'B. LeetCode',
          blocks: [
            {
              t: 'table',
              head: ['Online editor / HackerRank', 'LeetCode'],
              rows: [
                [
                  'You create your own inputs, or read with <code>input()</code>',
                  'Inputs are passed to the function <strong>as parameters</strong>',
                ],
                ['You use <code>print()</code>', 'You <strong><code>return</code></strong> the answer'],
                ['You control all test cases', 'Hidden test cases check your solution'],
              ],
            },
            {
              t: 'p',
              h: '<strong>Steps</strong>',
            },
            {
              t: 'ol',
              items: [
                'Select <strong>Python3</strong> in the language dropdown first.',
                'Write your logic <strong>inside the provided function</strong> — keep the <code>class Solution:</code> / <code>def ...(self, ...)</code> structure.',
              ],
            },
            {
              t: 'code',
              lang: 'python',
              code: 'class Solution:\n    def twoSum(self, nums, target):\n        # your logic here\n        return result',
            },
            {
              t: 'ol',
              items: [
                '<strong>No <code>input()</code></strong>, and normally <strong>no <code>print()</code></strong> for the answer — use <code>return</code>.',
                '<strong>Run</strong> (sample tests) → fix errors → <strong>Submit</strong> (hidden tests).',
              ],
            },
            {
              t: 'p',
              h: '✅ <strong>Clarification:</strong> the rule "return, don\'t print" has an exception — some problems (e.g. <strong>Move Zeroes</strong>) say <em>"Do not return anything, modify <code>nums</code> in-place instead."</em> There the judge inspects the modified list, and the method returns <code>None</code>. Also note LeetCode method names use camelCase (<code>moveZeroes</code>, <code>missingNumber</code>, <code>runningSum</code>), whereas the assignments use snake_case (<code>move_zeroes</code>) for practice in VS Code.',
              k: 'clar',
            },
            {
              t: 'p',
              h: '<strong>Debugging:</strong> read the error and its line number; check spelling, indentation, and that you return the right value/type; compare against the examples and constraints.',
            },
          ],
          sol: true,
        },
      ],
    },
    {
      id: 'summary-2',
      kind: 'summary',
      title: 'Final Summary of Part 2',
      sections: [
        {
          title: 'A. What we learned, day by day',
          blocks: [
            {
              t: 'p',
              h: '<strong>Day 8 — Lists.</strong> Ordered, mutable collections allowing duplicates. Indexing from 0 (negative from the end), slicing <code>[start:stop:step]</code> (stop excluded; <code>[::-1]</code> reverses). Modify by assignment. Methods: <code>append</code> (one item), <code>extend</code> (each item of an iterable), <code>insert</code>, <code>remove</code> (by value, first match), <code>pop</code> (by position, returns the item), <code>sort</code> (in place, returns <code>None</code>) vs <code>sorted</code> (new list), <code>reverse</code>. Use <code>len</code>, <code>in</code>, loops. Aliasing (<code>b = a</code>) shares one list; <code>copy()</code> makes a shallow copy. Practised: HackerRank Lists, Runner-Up Score (remove duplicates!), LeetCode Move Zeroes (two-pointer, in place), Find Largest (no built-ins).',
            },
            {
              t: 'p',
              h: '<strong>Day 9 — List comprehensions.</strong> <code>[expression for item in iterable if condition]</code> builds new lists from loops in one readable line; trailing <code>if</code> filters; <code>x if cond else y</code> at the front transforms; multiple <code>for</code> clauses mimic nested loops; set/dict/generator comprehensions exist; readability beats brevity. Practised: even/odd/squares/cubes, string transforms, file filtering, HackerRank List Comprehensions and Nested Lists, LeetCode Missing Number (<code>n(n+1)//2 − sum</code>).',
            },
            {
              t: 'p',
              h: '<strong>Day 10 — Frequency counting.</strong> Count with <code>d[k] = d.get(k, 0) + 1</code> or <code>Counter</code>. <code>most_common(n)</code> returns <code>(value, count)</code> tuples; duplicates are counts &gt; 1; a majority element has a count &gt; n/2. <code>Counter</code> is a <code>dict</code> subclass returning <code>0</code> for missing keys. Practised: job-status counts, duplicate IDs, error codes, HackerRank shoe shop (<code>Counter</code> as inventory), LeetCode Running Sum (prefix sums).',
            },
            {
              t: 'p',
              h: '<strong>Day 11 — Dictionaries.</strong> Unique, hashable keys → values; insertion-ordered; fast lookup. Access <code>d[k]</code>; add/update <code>d[k] = v</code>; delete <code>del d[k]</code>/<code>pop</code>. <code>[]</code> raises <code>KeyError</code>; <code>.get(k, default)</code> is safe for optional keys. <code>keys()/values()/items()</code> give live views; loop with <code>.items()</code>.',
            },
            {
              t: 'p',
              h: '<strong>Day 12 — Dictionary operations.</strong> <code>dict(zip(cols, vals))</code> builds records/schemas; clean with <code>is not None</code> (not truthiness); transform values into a new dict; count frequencies; comprehensions as shortcuts.',
            },
            {
              t: 'p',
              h: '<strong>Day 13 — Nested dictionaries.</strong> Dicts/lists inside dicts model JSON, API, boto3 and Glue responses. Access with chained keys; traverse with nested loops; check keys with <code>in</code>; use chained <code>.get(k, {})</code> (mind <code>None</code> values) or a helper for safety; JSON ↔ Python mapping via the <code>json</code> module; <code>deepcopy</code> for independent copies.',
            },
            {
              t: 'p',
              h: '<strong>Appendix — Coding platforms.</strong> HackerRank: read with <code>input()</code>, print exactly the expected output, nothing extra. LeetCode: select Python3, write inside the given function, use parameters and <code>return</code> (or modify in place when told), no <code>input()</code>.',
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
                ['First / last item', '<code>lst[0]</code>, <code>lst[-1]</code>'],
                ['Slice', '<code>lst[1:3]</code>, <code>lst[::-1]</code>'],
                [
                  'Add one / many / at position',
                  '<code>lst.append(x)</code> / <code>lst.extend(it)</code> / <code>lst.insert(i, x)</code>',
                ],
                ['Remove by value / position', '<code>lst.remove(x)</code> / <code>lst.pop(i)</code>'],
                ['Sort', '<code>lst.sort()</code> (in place) / <code>sorted(lst)</code> (new)'],
                ['Membership', '<code>x in lst</code>, <code>k in d</code>'],
                ['Filter list', '<code>[x for x in lst if cond]</code>'],
                ['Transform list', '<code>[f(x) for x in lst]</code>'],
                ['Count items', '<code>Counter(lst)</code>; <code>d[k] = d.get(k, 0) + 1</code>'],
                ['Top-n frequent', '<code>Counter(lst).most_common(n)</code>'],
                ['Duplicates', '<code>[k for k, v in counts.items() if v &gt; 1]</code>'],
                ['Dict access', '<code>d[k]</code> (error if missing) / <code>d.get(k, default)</code>'],
                [
                  'Add/update/delete',
                  '<code>d[k] = v</code> / <code>d[k] = v</code> / <code>del d[k]</code>',
                ],
                ['Loop dict', '<code>for k, v in d.items():</code>'],
                ['Lists → dict', '<code>dict(zip(keys, values))</code>'],
                ['Clean <code>None</code>s', '<code>{k: v for k, v in d.items() if v is not None}</code>'],
                [
                  'Nested access',
                  "<code>d['a']['b']</code> or <code>d.get('a', {}).get('b', default)</code>",
                ],
                ['Running total', '<code>total += n; out.append(total)</code>'],
                ['Missing number', '<code>n*(n+1)//2 - sum(nums)</code> with <code>n = len(nums)</code>'],
              ],
            },
          ],
        },
        {
          title: 'C. Key Data Engineering patterns from Part 2',
          blocks: [
            {
              t: 'ol',
              items: [
                'Process a list of files/tables with <code>for</code> loops; track processed files (list/set).',
                'Filter and standardise names/columns with list comprehensions.',
                'Count job statuses, error codes and duplicates with <code>Counter</code>.',
                'Represent a record, schema or configuration as a dictionary.',
                'Build records from column names + values: <code>dict(zip(...))</code>.',
                'Clean incomplete records by removing <code>None</code> values.',
                'Read nested JSON/API/AWS responses safely and traverse config-driven pipelines.',
                'Detect missing files/IDs (sum formula) and compute cumulative metrics (running sum).',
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
                [
                  '<code>IndexError: list index out of range</code>',
                  'Index beyond list length (or <code>pop()</code> on empty list)',
                  'Check <code>len()</code>; guard empty lists',
                ],
                [
                  '<code>ValueError: list.remove(x): x not in list</code>',
                  "Removing a value that's absent",
                  'Check <code>x in lst</code> first',
                ],
                [
                  '<code>lst = lst.sort()</code> gives <code>None</code>',
                  '<code>sort()</code> returns <code>None</code>',
                  'Use <code>lst.sort()</code> alone, or <code>sorted(lst)</code>',
                ],
                [
                  '<code>append</code> vs <code>extend</code> confusion',
                  '<code>append</code> adds one object (nested list)',
                  'Use <code>extend</code> for many items',
                ],
                [
                  'Changing one list changes another',
                  'Aliasing (<code>b = a</code>)',
                  '<code>a.copy()</code> / <code>list(a)</code> / <code>deepcopy</code>',
                ],
                ['Wrong runner-up score', 'Duplicates of the max', '<code>sorted(set(scores))[-2]</code>'],
                [
                  '<code>KeyError</code>',
                  'Missing dictionary key',
                  '<code>.get()</code>, <code>in</code>, or validate required keys',
                ],
                [
                  'Chained <code>.get()</code> → <code>AttributeError</code>',
                  'Intermediate value is <code>None</code> / not a dict',
                  '<code>deep_get</code> helper or <code>try/except</code>',
                ],
                [
                  '<code>RuntimeError: dictionary changed size during iteration</code>',
                  'Adding/removing keys while looping',
                  'Loop over a copy or build a new dict',
                ],
                [
                  "<code>if value</code> drops valid <code>0</code> / <code>False</code> / <code>''</code>",
                  'Truthiness ≠ missing',
                  'Use <code>is not None</code>',
                ],
                [
                  '<code>zip</code> silently drops data',
                  'Lists of different length',
                  'Check lengths or <code>strict=True</code> (3.10+)',
                ],
                ['HackerRank wrong answer', 'Extra text / wrong format', 'Print only the expected output'],
                [
                  'LeetCode rejected',
                  '<code>print()</code>/<code>input()</code>, wrong language',
                  'Select Python3, <code>return</code> the result',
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
                'Index and slice a list (including negative indexes and <code>[::-1]</code>)',
                'Explain <code>append</code> vs <code>extend</code>, <code>remove</code> vs <code>pop</code>, <code>sort</code> vs <code>sorted</code>',
                'Write a list comprehension with a filter and with a transformation',
                'Count frequencies manually and with <code>Counter</code>; use <code>most_common</code>',
                'Find duplicates and a majority element',
                'Create, read, update, delete dictionary entries; use <code>.get()</code> correctly',
                'Loop with <code>.items()</code>; build a dict with <code>dict(zip())</code>',
                'Remove <code>None</code> values using <code>is not None</code>',
                'Read and safely traverse a nested dictionary / JSON structure',
                'Submit a solution correctly on HackerRank and LeetCode',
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
                  '<code>extend()</code> adds items "from another list"',
                  'It accepts any iterable (a string adds each character)',
                ],
                [
                  'Day 13 lesson: Day 12 taught "dictionary comprehension"',
                  'Day 12 used loops only; comprehensions are covered here as enrichment',
                ],
                [
                  '<code>keys()</code>/<code>values()</code>/<code>items()</code> "return" keys/values/pairs',
                  'They return live <strong>view objects</strong>, not lists',
                ],
                [
                  '<code>.get(key, default)</code> presented as always safer',
                  'Default applies only when the key is absent; stored <code>None</code> is returned; required config should be validated, not silently defaulted',
                ],
                [
                  'Chained <code>.get(..., {})</code> is "safe"',
                  'Fails with <code>AttributeError</code> if an intermediate value is <code>None</code>/not a dict',
                ],
                [
                  'Glue metadata example (<code>Status</code>, top-level <code>JobName</code>, string date)',
                  'Illustrative only; real boto3 <code>get_job_run</code> uses <code>JobRun</code> → <code>JobRunState</code>, <code>datetime</code> objects, plus <code>ResponseMetadata</code>',
                ],
                [
                  'Missing Number hint: "<code>n * (n + 1) // 2</code>"',
                  '<code>n</code> is <code>len(nums)</code>, the top of the range <code>0…n</code>',
                ],
                [
                  'Move Zeroes / LeetCode "return the answer"',
                  'In-place problems return <code>None</code>; the judge checks the modified list',
                ],
                [
                  'Runner-up score via sorting',
                  'Must remove duplicates first (<code>sorted(set(...))[-2]</code>)',
                ],
                [
                  '"Filenames without extensions" via <code>split(\'.\')[0]</code> (common approach)',
                  "Breaks on multi-dot names; use <code>rsplit('.', 1)[0]</code> or <code>Path.stem</code>",
                ],
                [
                  'Sorting ascending <em>and</em> descending from one list',
                  '<code>sort()</code> mutates the list and returns <code>None</code>; use <code>sorted()</code> for both',
                ],
                [
                  '"<code>Counter</code> automatically counts"',
                  'It is a <code>dict</code> subclass; missing keys return <code>0</code>; equal counts keep first-seen order',
                ],
                ['List comprehensions "fewer lines"', 'Shorter ≠ better; use loops for complex logic'],
                [
                  '<code>round(147/60, 1)</code>',
                  'Works (2.5) but <code>round()</code> uses binary floats and half-to-even rules — be careful in financial code',
                ],
              ],
            },
            {
              t: 'p',
              h: '<em>End of Part 2 — next up: Part 3. Keep going, one day at a time. 🚀</em>',
            },
          ],
        },
      ],
    },
  ],
  carryIdeas: [
    'Process a list of files/tables with <code>for</code> loops; track processed files (list/set).',
    'Filter and standardise names/columns with list comprehensions.',
    'Count job statuses, error codes and duplicates with <code>Counter</code>.',
  ],
};
