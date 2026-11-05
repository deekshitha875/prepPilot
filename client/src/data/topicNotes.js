export const TOPIC_CATEGORIES = [
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    icon: '🧠',
    color: '#F59E0B',
    topics: ['Arrays','Strings','Linked List','Stack','Queue','Binary Search','Two Pointers','Sliding Window','Recursion','Backtracking','Sorting','Trees','BST','Heap','Trie','Graphs','Dynamic Programming','Greedy','Bit Manipulation'],
  },
  {
    id: 'core',
    label: 'Core CS Subjects',
    icon: '🎓',
    color: '#60A5FA',
    topics: ['DBMS','SQL','Operating Systems','Computer Networks','OOP'],
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    icon: '💻',
    color: '#4ADE80',
    topics: ['Python','Java','C++','JavaScript'],
  },
];

export const NOTES = {

  'Arrays': {
    color: '#F59E0B',
    tagline: 'Most asked topic in every placement interview',
    subtopics: [
      {
        name: '1. Introduction to Arrays',
        theory: 'An array is a collection of elements stored at contiguous memory locations. Elements are accessed using an index starting from 0. Arrays have a fixed size in most languages. The key advantage is O(1) access time using index.',
        points: [
          'Declare: int arr[5] = {1,2,3,4,5} in C++; arr = [1,2,3,4,5] in Python',
          'Access: arr[0] = 1 → O(1)',
          'Insertion at end: O(1). Insertion at middle: O(n) due to shifting',
          'Deletion: O(n) because remaining elements must be shifted',
          'Memory: all elements stored consecutively in RAM',
        ],
      },
      {
        name: '2. Prefix Sum',
        theory: 'Prefix sum is a technique where you precompute cumulative sums so that any range sum query can be answered in O(1) instead of O(n). Build prefix array once in O(n), then answer queries instantly.',
        points: [
          'prefix[i] = arr[0] + arr[1] + ... + arr[i]',
          'Sum from index L to R = prefix[R] - prefix[L-1]',
          'Build in O(n), query in O(1)',
          'Used in: subarray sum, range queries, equilibrium index',
          'Example: arr=[1,2,3,4,5] → prefix=[1,3,6,10,15] → sum(1,3) = prefix[3]-prefix[0] = 10-1 = 9',
        ],
      },
      {
        name: '3. Two Pointer Technique',
        theory: 'Use two pointers (left and right) that move toward each other or in the same direction. Works best on SORTED arrays. Reduces O(n²) brute force to O(n).',
        points: [
          'Opposite ends: lo=0, hi=n-1, move based on condition',
          'Same direction: slow and fast pointer',
          'Classic: Two Sum in sorted array, 3Sum, Container With Most Water',
          'For 3Sum: fix one element, two-pointer the rest',
          'Remove duplicates from sorted array using slow/fast pointer',
        ],
      },
      {
        name: '4. Sliding Window',
        theory: 'Maintain a "window" of elements and slide it across the array. For fixed-size windows: add right element, remove left element. For variable windows: expand right, shrink left when condition breaks.',
        points: [
          'Fixed window of size k: sum of every subarray of size k in O(n)',
          'Variable window: longest subarray with sum ≤ k',
          'Track window state with HashMap or simple counter',
          'Pattern: expand right pointer always, shrink left when invalid',
          'Used in: max sum subarray of size k, longest substring problems',
        ],
      },
      {
        name: '5. Sorting-Based Problems',
        theory: 'Many array problems become simple after sorting. Merge intervals, finding pairs, 3Sum — all rely on sorting first then applying two pointers or greedy.',
        points: [
          'Sort + Two Pointer = O(n log n) for pair/triplet problems',
          'Merge Intervals: sort by start time, merge overlapping',
          'Next Permutation: find rightmost descent, swap, reverse suffix',
          'Dutch National Flag: partition 0s, 1s, 2s in O(n) one pass',
          'Kadane\'s Algorithm: max subarray sum in O(n)',
        ],
      },
      {
        name: '6. Important Algorithms to Know',
        theory: 'These algorithms appear repeatedly in placement interviews and must be coded from memory.',
        points: [
          'Kadane\'s Algorithm: track localMax and globalMax',
          'Moore\'s Voting: find majority element in O(n) O(1) space',
          'Floyd\'s Cycle Detection: slow/fast pointer',
          'Partition algorithm: used in QuickSort and QuickSelect',
          'Binary Search on sorted rotated array',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Striver\'s Array Series (Best for Placements)', url: 'https://www.youtube.com/watch?v=37E9ckMDdTk' },
      { type: 'youtube', label: 'Abdul Bari — Arrays Introduction', url: 'https://www.youtube.com/watch?v=uXEYuDwm7e4' },
      { type: 'youtube', label: 'NeetCode — Array Problems', url: 'https://www.youtube.com/watch?v=KLlXCFG5TnA' },
      { type: 'notes', label: 'GeeksForGeeks — Array Data Structure', url: 'https://www.geeksforgeeks.org/array-data-structure/' },
      { type: 'notes', label: 'Striver\'s A2Z DSA Sheet — Arrays', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/' },
      { type: 'notes', label: 'W3Schools — Arrays', url: 'https://www.w3schools.com/python/python_arrays.asp' },
      { type: 'practice', label: 'LeetCode — Array Problems', url: 'https://leetcode.com/tag/array/' },
    ],
  },

  'Strings': {
    color: '#F59E0B',
    tagline: 'Arrays of characters with clever tricks',
    subtopics: [
      {
        name: '1. String Basics',
        theory: 'A string is a sequence of characters. In Python and Java, strings are immutable — you cannot change individual characters. Always use StringBuilder in Java or list in Python for building strings in loops.',
        points: [
          'Python: strings are immutable. Use list then "".join(list)',
          'Java: String is immutable. Use StringBuilder for O(1) amortized append',
          'C++: std::string is mutable, supports [] access',
          'charAt(i) - \'a\' gives 0-25 index for lowercase letters',
          'ASCII: \'a\'=97, \'A\'=65, \'0\'=48',
        ],
      },
      {
        name: '2. Palindrome',
        theory: 'A palindrome reads the same forward and backward. Two approaches: two pointers from both ends (O(n) time O(1) space), or expand from center for finding all palindromic substrings.',
        points: [
          'Two pointer: lo=0, hi=n-1, check arr[lo]==arr[hi], move inward',
          'Expand from center: for each index, expand outward while chars match',
          'Even-length palindromes: expand from (i, i+1)',
          'Odd-length palindromes: expand from (i, i)',
          'DP approach: dp[i][j] = true if s[i..j] is palindrome',
        ],
      },
      {
        name: '3. Anagram Detection',
        theory: 'Two strings are anagrams if they have same characters with same frequency. Use a frequency array of size 26 for lowercase English — faster than HashMap.',
        points: [
          'Method 1: Sort both strings, compare — O(n log n)',
          'Method 2: Frequency array of size 26 — O(n)',
          'Count chars in s1, subtract chars in s2, check all zeros',
          'Group Anagrams: use sorted string as HashMap key',
          'Check anagram in sliding window: maintain frequency of window',
        ],
      },
      {
        name: '4. Pattern Matching',
        theory: 'Finding a pattern string inside a text. Naive approach is O(n*m). KMP algorithm does it in O(n+m) using a failure function.',
        points: [
          'Naive: check pattern at each position — O(n*m)',
          'KMP: precompute LPS (Longest Proper Prefix which is Suffix) array',
          'Rabin-Karp: rolling hash for O(n+m) average',
          'Z-algorithm: also O(n+m), simpler to implement',
          'Built-in: Python str.find(), Java str.indexOf()',
        ],
      },
      {
        name: '5. Sliding Window on Strings',
        theory: 'Most hard string problems use sliding window. The key is maintaining a window of valid characters using two HashMaps — one for requirement, one for current window.',
        points: [
          'Minimum Window Substring: need map vs have map, formed count',
          'Longest Substring Without Repeating: set + two pointers',
          'Longest Repeating Character Replacement: max_freq + window_size',
          'Find All Anagrams: fixed window, compare frequency arrays',
          'Shrink left pointer when window becomes invalid',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Striver — String Problems (A2Z Series)', url: 'https://www.youtube.com/watch?v=ximgPCga9qk' },
      { type: 'youtube', label: 'NeetCode — String Problems Explained', url: 'https://www.youtube.com/watch?v=UUeMrfImZyc' },
      { type: 'notes', label: 'GFG — String Data Structure', url: 'https://www.geeksforgeeks.org/string-data-structure/' },
      { type: 'notes', label: 'KMP Algorithm — GFG', url: 'https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/' },
      { type: 'practice', label: 'LeetCode — String Problems', url: 'https://leetcode.com/tag/string/' },
    ],
  },

  'Linked List': {
    color: '#F59E0B',
    tagline: 'Dynamic data structure using pointers',
    subtopics: [
      {
        name: '1. What is a Linked List?',
        theory: 'A linked list is a linear data structure where elements (nodes) are stored in non-contiguous memory locations. Each node contains data and a pointer to the next node. Unlike arrays, no random access but O(1) insertion at head.',
        points: [
          'Singly LL: each node has data + next pointer',
          'Doubly LL: each node has data + next + prev pointer',
          'Circular LL: last node points back to head',
          'No index access — must traverse from head: O(n)',
          'Insert at head: O(1). Insert at tail: O(n) without tail pointer',
        ],
      },
      {
        name: '2. Fast & Slow Pointer (Floyd\'s Algorithm)',
        theory: 'Use two pointers — slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at middle. If there\'s a cycle, fast and slow will meet inside the cycle.',
        points: [
          'Find middle: slow=1 step, fast=2 steps, when fast is null → slow is middle',
          'Detect cycle: if slow==fast at any point → cycle exists',
          'Find cycle start: after meeting, move slow to head, both move 1 step, they meet at cycle start',
          'Find kth from end: move fast k steps ahead, then both move together',
          'Palindrome LL: find middle, reverse second half, compare',
        ],
      },
      {
        name: '3. Reversing a Linked List',
        theory: 'Reversing requires tracking three pointers: prev (starts null), curr (starts at head), next (temp). Iteratively change each node\'s next pointer to point backward.',
        points: [
          'prev=null, curr=head',
          'In each step: next=curr.next, curr.next=prev, prev=curr, curr=next',
          'After loop: prev is new head',
          'Reverse in groups of k: count k nodes, reverse that group, recurse',
          'Recursive reverse: reverse(head.next), head.next.next=head, head.next=null',
        ],
      },
      {
        name: '4. Dummy Head Node Technique',
        theory: 'Create a dummy node before the actual head. This eliminates edge cases when head itself needs to be modified (deleted, merged, etc.). The answer is always dummy.next.',
        points: [
          'dummy = new Node(0); dummy.next = head',
          'Simplifies: merge two lists, remove nth from end, add numbers',
          'At end: return dummy.next as new head',
          'Avoids null pointer exceptions when deleting head',
          'Used in almost all "modify linked list" problems',
        ],
      },
      {
        name: '5. LRU Cache Design',
        theory: 'LRU (Least Recently Used) Cache is a classic design problem using HashMap + Doubly Linked List. HashMap gives O(1) access, DLL maintains order of usage.',
        points: [
          'HashMap: key → node in DLL',
          'DLL: most recent at head, least recent at tail',
          'get(key): if exists, move to head, return value. Else return -1',
          'put(key,val): if exists update and move to head. Else add to head, if capacity full remove tail',
          'All operations O(1)',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Striver — Linked List Full Series', url: 'https://www.youtube.com/watch?v=Nq7ok-OyEpg' },
      { type: 'youtube', label: 'Abdul Bari — Linked List', url: 'https://www.youtube.com/watch?v=R9PTBwOzceo' },
      { type: 'notes', label: 'GFG — Linked List Data Structure', url: 'https://www.geeksforgeeks.org/linked-list-data-structure/' },
      { type: 'notes', label: 'Visualgo — LL Visualization', url: 'https://visualgo.net/en/list' },
      { type: 'practice', label: 'LeetCode — Linked List', url: 'https://leetcode.com/tag/linked-list/' },
    ],
  },

  'Dynamic Programming': {
    color: '#F59E0B',
    tagline: 'The most important and feared topic — master it',
    subtopics: [
      {
        name: '1. What is Dynamic Programming?',
        theory: 'DP is an optimization technique for problems with overlapping subproblems and optimal substructure. Instead of recomputing same subproblems, store results (memoization or tabulation). DP = smart recursion.',
        points: [
          'Overlapping subproblems: same subproblem solved multiple times (e.g., Fibonacci)',
          'Optimal substructure: optimal solution built from optimal subsolutions',
          'Top-down (memoization): recursion + cache (HashMap/array)',
          'Bottom-up (tabulation): fill dp table iteratively from base case',
          'Always start with recursion, then add memoization',
        ],
      },
      {
        name: '2. 1D Dynamic Programming',
        theory: 'Problems where dp[i] depends on dp[i-1] or dp[i-2]. Classic examples: Fibonacci, Climbing Stairs, House Robber, Coin Change.',
        points: [
          'Fibonacci: dp[i] = dp[i-1] + dp[i-2], base: dp[0]=0, dp[1]=1',
          'Climbing Stairs: dp[i] = dp[i-1] + dp[i-2] (1 or 2 steps)',
          'House Robber: dp[i] = max(dp[i-1], dp[i-2] + arr[i])',
          'Coin Change: dp[amount] = min coins. dp[i] = min(dp[i-coin]+1) for each coin',
          'Space optimization: often only need last 1 or 2 values',
        ],
      },
      {
        name: '3. 2D Dynamic Programming',
        theory: 'Problems where dp[i][j] depends on previous rows/columns. Used for string/grid problems like LCS, Edit Distance, Unique Paths.',
        points: [
          'Unique Paths: dp[i][j] = dp[i-1][j] + dp[i][j-1]',
          'LCS: if s1[i]==s2[j] → dp[i][j]=dp[i-1][j-1]+1, else max(dp[i-1][j], dp[i][j-1])',
          'Edit Distance: dp[i][j] = min(insert, delete, replace) operations',
          'Minimum Path Sum: dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])',
          'dp[i][j] represents: answer for first i chars of s1 and j chars of s2',
        ],
      },
      {
        name: '4. Knapsack Pattern (Subset DP)',
        theory: 'The 0/1 knapsack pattern: for each item, decide include or exclude. This pattern covers Coin Change, Partition Equal Subset Sum, Target Sum, etc.',
        points: [
          '0/1 Knapsack: dp[i][w] = max value using first i items with capacity w',
          'Include: dp[i-1][w-weight[i]] + value[i]. Exclude: dp[i-1][w]',
          'Coin Change (unbounded): items can be reused',
          'Partition Equal Subset: find if subset with sum = totalSum/2 exists',
          'Target Sum: count subsets with given sum difference',
        ],
      },
      {
        name: '5. How to Approach Any DP Problem',
        theory: 'Follow this 5-step framework for any DP problem in interviews.',
        points: [
          'Step 1: Identify it\'s DP (optimal answer, choices at each step)',
          'Step 2: Define state — what parameters change? dp[i], dp[i][j]',
          'Step 3: Write recurrence relation',
          'Step 4: Identify base cases',
          'Step 5: Code top-down first, convert to bottom-up if needed',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Striver — DP Series (Best on YouTube)', url: 'https://www.youtube.com/watch?v=FfXoiwwnxFw' },
      { type: 'youtube', label: 'Aditya Verma — DP Playlist', url: 'https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go' },
      { type: 'youtube', label: 'NeetCode — DP Problems', url: 'https://www.youtube.com/watch?v=oBt53YbR9Kk' },
      { type: 'notes', label: 'GFG — Dynamic Programming', url: 'https://www.geeksforgeeks.org/dynamic-programming/' },
      { type: 'notes', label: 'Striver DP Sheet — All Problems', url: 'https://takeuforward.org/dynamic-programming/striver-dp-series-dynamic-programming-problems/' },
      { type: 'practice', label: 'LeetCode — DP Problems', url: 'https://leetcode.com/tag/dynamic-programming/' },
    ],
  },

  'Trees': {
    color: '#F59E0B',
    tagline: 'Hierarchical structure — foundation for graphs and heaps',
    subtopics: [
      {
        name: '1. Tree Basics',
        theory: 'A tree is a hierarchical data structure with nodes connected by edges. The top node is called root. Nodes with no children are called leaves. Height = longest path from root to leaf.',
        points: [
          'Binary Tree: each node has at most 2 children (left and right)',
          'Height of tree: max depth from root to any leaf',
          'Depth of node: distance from root to that node',
          'Level: depth + 1. Root is at level 1',
          'Full BT: every node has 0 or 2 children',
          'Complete BT: all levels filled except possibly last (left to right)',
          'Perfect BT: all internal nodes have 2 children, all leaves at same level',
        ],
      },
      {
        name: '2. Tree Traversals',
        theory: 'There are 4 ways to traverse a binary tree. Each has different use cases. All are O(n) time O(h) space where h is height.',
        points: [
          'Inorder (Left→Root→Right): gives SORTED sequence for BST',
          'Preorder (Root→Left→Right): used for copying/serializing tree',
          'Postorder (Left→Right→Root): used for deleting tree, evaluating expression tree',
          'Level Order: BFS using queue, processes level by level',
          'Morris Traversal: inorder without extra space O(1)',
        ],
      },
      {
        name: '3. Recursion on Trees',
        theory: 'Almost all tree problems use recursion. The key insight: think about what a single node needs from its left and right subtrees. Trust the recursion to handle the rest.',
        points: [
          'Max depth: 1 + max(left_depth, right_depth)',
          'Diameter: at each node, left_height + right_height. Track global max',
          'Check balanced: abs(left_height - right_height) <= 1 at every node',
          'Mirror/invert: swap left and right at every node',
          'Path sum: subtract current value, check if leaf with sum==0',
        ],
      },
      {
        name: '4. LCA (Lowest Common Ancestor)',
        theory: 'LCA of two nodes p and q is the deepest node that is ancestor of both. Classic recursive solution: if root is null, p, or q → return root. Recurse on both sides. If both return non-null → root is LCA.',
        points: [
          'If root==null or root==p or root==q → return root',
          'left = LCA(root.left, p, q)',
          'right = LCA(root.right, p, q)',
          'If both left and right non-null → root is LCA',
          'Else return whichever is non-null',
        ],
      },
      {
        name: '5. Serialize and Deserialize',
        theory: 'Convert tree to string and back. Used in system design and competitive programming. Preorder traversal with null markers is the cleanest approach.',
        points: [
          'Serialize: preorder traversal, write values with comma separator, "null" for nulls',
          'Deserialize: use a queue of tokens, recursively build tree',
          'Any traversal works as long as you include nulls to mark structure',
          'BFS/level order approach is also valid',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Striver — Binary Tree Series', url: 'https://www.youtube.com/watch?v=_ANrF3FJm7I' },
      { type: 'youtube', label: 'Abdul Bari — Trees', url: 'https://www.youtube.com/watch?v=qH6yxkw0u78' },
      { type: 'notes', label: 'GFG — Binary Tree', url: 'https://www.geeksforgeeks.org/binary-tree-data-structure/' },
      { type: 'notes', label: 'Visualgo — BST Visualization', url: 'https://visualgo.net/en/bst' },
      { type: 'practice', label: 'LeetCode — Tree Problems', url: 'https://leetcode.com/tag/tree/' },
    ],
  },

  'Graphs': {
    color: '#F59E0B',
    tagline: 'Real-world networks — cities, web, social media',
    subtopics: [
      {
        name: '1. Graph Representation',
        theory: 'A graph is a set of vertices (nodes) connected by edges. Can be directed or undirected, weighted or unweighted. Two ways to store: Adjacency Matrix (O(V²) space) or Adjacency List (O(V+E) space).',
        points: [
          'Adjacency Matrix: grid[i][j]=1 if edge exists. Good for dense graphs',
          'Adjacency List: list of neighbors for each node. Good for sparse graphs',
          'Directed: edges have direction (one way). Undirected: edges are bidirectional',
          'Weighted: edges have a cost/weight',
          'Degree: number of edges connected to a node',
        ],
      },
      {
        name: '2. BFS (Breadth First Search)',
        theory: 'BFS explores nodes level by level using a queue. It guarantees shortest path in an unweighted graph. Time: O(V+E), Space: O(V).',
        points: [
          'Use queue. Push start node, mark visited',
          'While queue not empty: dequeue node, process, enqueue unvisited neighbors',
          'Shortest path in unweighted graph: BFS distance from source',
          'Level order traversal of tree is BFS',
          'Used in: shortest path, connected components, bipartite check',
        ],
      },
      {
        name: '3. DFS (Depth First Search)',
        theory: 'DFS explores as far as possible along each branch before backtracking. Uses recursion or explicit stack. Time: O(V+E), Space: O(V).',
        points: [
          'Recursive: visit node, mark visited, recurse on unvisited neighbors',
          'Iterative: use explicit stack instead of recursion',
          'Used for: cycle detection, topological sort, connected components',
          'Directed graph cycle: use visited + in-stack (recursion stack)',
          'Undirected graph cycle: if neighbor is visited and not parent → cycle',
        ],
      },
      {
        name: '4. Topological Sort',
        theory: 'Linear ordering of vertices such that for every directed edge u→v, u comes before v. Only possible for DAG (Directed Acyclic Graph). Two algorithms: DFS-based and Kahn\'s (BFS-based).',
        points: [
          'Kahn\'s Algorithm: track in-degree of each node',
          'Start with all nodes having in-degree 0, add to queue',
          'Process queue: dequeue, add to result, reduce neighbor in-degrees',
          'If neighbor in-degree becomes 0, add to queue',
          'If result size < V → cycle exists (not a DAG)',
          'Use case: course scheduling, build dependencies',
        ],
      },
      {
        name: '5. Dijkstra\'s Shortest Path',
        theory: 'Find shortest path from source to all nodes in weighted graph with non-negative weights. Uses min-heap (priority queue). Time: O((V+E) log V).',
        points: [
          'dist[] array initialized to infinity, dist[src]=0',
          'Min-heap stores (distance, node)',
          'Pop minimum, update neighbors if shorter path found',
          'If dist[u] + weight(u,v) < dist[v] → update dist[v]',
          'FAILS with negative weights — use Bellman-Ford for that',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Striver — Graph Series (Complete)', url: 'https://www.youtube.com/watch?v=M3KZW7946t8' },
      { type: 'youtube', label: 'Abdul Bari — Graph Algorithms', url: 'https://www.youtube.com/watch?v=09_LlHjoEiY' },
      { type: 'notes', label: 'GFG — Graph Data Structure', url: 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/' },
      { type: 'notes', label: 'CP-Algorithms — Graphs', url: 'https://cp-algorithms.com/graph/bfs.html' },
      { type: 'practice', label: 'LeetCode — Graph Problems', url: 'https://leetcode.com/tag/graph/' },
    ],
  },

  'DBMS': {
    color: '#60A5FA',
    tagline: 'Database concepts asked in every company interview',
    subtopics: [
      {
        name: '1. What is DBMS?',
        theory: 'A Database Management System (DBMS) is software that manages databases. It provides an interface to store, retrieve, and manage data. Examples: MySQL, PostgreSQL, Oracle. RDBMS uses tables with rows and columns.',
        points: [
          'DBMS vs File System: DBMS handles concurrency, security, integrity, redundancy',
          'Schema: structure/definition of database (tables, columns, types)',
          'Instance: actual data stored in database at a given time',
          'Data Independence: ability to change schema without changing programs',
          'Types: Relational (MySQL), Document (MongoDB), Key-Value (Redis)',
        ],
      },
      {
        name: '2. ACID Properties',
        theory: 'ACID ensures database transactions are processed reliably. Every transaction must satisfy all four properties to maintain data integrity.',
        points: [
          'Atomicity: transaction is all or nothing. Either fully completed or fully rolled back',
          'Consistency: database must be in valid state before and after transaction',
          'Isolation: concurrent transactions execute as if sequential. No interference',
          'Durability: once committed, changes persist even after system failure',
          'Example: Bank transfer — debit and credit must both succeed or both fail (Atomicity)',
        ],
      },
      {
        name: '3. Normalization',
        theory: 'Normalization reduces data redundancy and dependency by organizing data into tables. Each normal form removes a specific type of anomaly.',
        points: [
          '1NF: each column has atomic (single) values, no repeating groups',
          '2NF: 1NF + no partial dependency (non-key attribute depends on whole primary key)',
          '3NF: 2NF + no transitive dependency (non-key attribute depends on another non-key)',
          'BCNF: 3NF + every determinant is a candidate key',
          'Denormalization: intentionally add redundancy for performance (joins are slow)',
        ],
      },
      {
        name: '4. Keys in DBMS',
        theory: 'Keys uniquely identify records in a table and establish relationships between tables.',
        points: [
          'Primary Key: uniquely identifies each row, cannot be null',
          'Foreign Key: references primary key of another table, maintains referential integrity',
          'Candidate Key: minimal set of attributes that can uniquely identify a row',
          'Super Key: set of attributes that uniquely identifies rows (can have extra attributes)',
          'Composite Key: primary key made of multiple columns',
        ],
      },
      {
        name: '5. Indexing',
        theory: 'An index is a data structure that improves the speed of data retrieval. Like a book\'s index — instead of reading every page, jump directly to relevant page.',
        points: [
          'B+ Tree index: good for range queries (BETWEEN, >, <). Default in most databases',
          'Hash index: good for equality queries (=). O(1) lookup',
          'Clustered index: data rows physically sorted by index key (one per table)',
          'Non-clustered index: separate structure pointing to data rows (multiple per table)',
          'Too many indexes slow down INSERT/UPDATE — use wisely',
        ],
      },
      {
        name: '6. Transactions & Concurrency',
        theory: 'Multiple transactions running simultaneously can cause problems. Isolation levels control how much they interfere with each other.',
        points: [
          'Dirty Read: reading uncommitted data from another transaction',
          'Non-repeatable Read: reading same row twice gets different values',
          'Phantom Read: query returns different rows on second read due to another transaction',
          'Isolation Levels: Read Uncommitted → Read Committed → Repeatable Read → Serializable',
          'Deadlock: T1 holds X wants Y, T2 holds Y wants X → both wait forever',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Gate Smashers — DBMS Full Course', url: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y' },
      { type: 'youtube', label: 'Sanchit Jain — DBMS for Placements', url: 'https://www.youtube.com/watch?v=kBdlM6hNDAE' },
      { type: 'notes', label: 'GFG — DBMS Complete Notes', url: 'https://www.geeksforgeeks.org/dbms/' },
      { type: 'notes', label: 'JavaTPoint — DBMS Tutorial', url: 'https://www.javatpoint.com/dbms-tutorial' },
      { type: 'notes', label: 'W3Schools — SQL Tutorial', url: 'https://www.w3schools.com/sql/' },
    ],
  },

  'Operating Systems': {
    color: '#60A5FA',
    tagline: 'Core CS subject in every placement written test',
    subtopics: [
      {
        name: '1. OS Basics & Process Management',
        theory: 'An OS manages hardware resources and provides services to programs. A process is a program in execution. Each process has its own memory space, while threads share memory within a process.',
        points: [
          'Process: program in execution with its own PCB, memory, resources',
          'Thread: lightweight process sharing memory and resources of parent process',
          'PCB (Process Control Block): stores PID, state, PC, registers, memory maps',
          'Process states: New → Ready → Running → Waiting → Terminated',
          'Context Switch: saving state of current process and loading state of next process',
        ],
      },
      {
        name: '2. CPU Scheduling Algorithms',
        theory: 'OS decides which process gets CPU using scheduling algorithms. Goal: maximize CPU utilization, minimize waiting time and turnaround time.',
        points: [
          'FCFS: First Come First Served — simple but causes convoy effect',
          'SJF: Shortest Job First — optimal for average waiting time but needs future knowledge',
          'Round Robin: each process gets time quantum, then goes back to queue. Fair',
          'Priority Scheduling: highest priority runs first. Can cause starvation',
          'MLFQ: Multiple Level Feedback Queue — combines RR and priority',
        ],
      },
      {
        name: '3. Deadlock',
        theory: 'Deadlock: set of processes each waiting for resource held by another. All 4 conditions must hold simultaneously.',
        points: [
          'Mutual Exclusion: resource can\'t be shared simultaneously',
          'Hold and Wait: process holds resource while waiting for another',
          'No Preemption: resource can\'t be forcibly taken from process',
          'Circular Wait: P1 waits for P2, P2 waits for P3, P3 waits for P1',
          "Prevention: break any one condition. Banker's Algorithm for avoidance",
          'Detection: Resource Allocation Graph. Recovery: kill processes or preempt resources',
        ],
      },
      {
        name: '4. Memory Management',
        theory: 'OS manages RAM allocation between processes. Paging and segmentation are the two main techniques.',
        points: [
          'Paging: divide memory into fixed-size frames, process into pages. No external fragmentation',
          'Segmentation: divide by logical sections (code, data, stack). No internal fragmentation',
          'Virtual Memory: use disk as extension of RAM. Allows programs larger than physical memory',
          'Demand Paging: load page only when accessed (page fault occurs)',
          'Page Table: maps virtual page numbers to physical frame numbers',
        ],
      },
      {
        name: '5. Page Replacement Algorithms',
        theory: 'When a page fault occurs and RAM is full, OS must replace a page. Different algorithms to decide which page to replace.',
        points: [
          'FIFO: replace oldest page in memory. Simple but Belady\'s anomaly possible',
          'LRU: replace least recently used page. Best in practice, requires hardware support',
          'Optimal: replace page not used for longest time in future. Theoretical best',
          'LFU: replace least frequently used page',
          'Clock Algorithm: approximation of LRU, used in real systems',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Gate Smashers — OS Full Course', url: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p' },
      { type: 'youtube', label: 'Sanchit Jain — OS for Interviews', url: 'https://www.youtube.com/watch?v=z2r-p7xc7c4' },
      { type: 'notes', label: 'GFG — Operating Systems', url: 'https://www.geeksforgeeks.org/operating-systems/' },
      { type: 'notes', label: 'JavaTPoint — OS Tutorial', url: 'https://www.javatpoint.com/os-tutorial' },
    ],
  },

  'Computer Networks': {
    color: '#60A5FA',
    tagline: 'How data travels across the internet',
    subtopics: [
      {
        name: '1. OSI Model (7 Layers)',
        theory: 'OSI model divides network communication into 7 abstract layers. Each layer has specific functions and communicates with layers above and below it.',
        points: [
          'Layer 7 — Application: HTTP, FTP, DNS, SMTP (user-facing protocols)',
          'Layer 6 — Presentation: encryption, compression, format conversion (SSL/TLS)',
          'Layer 5 — Session: manages sessions between applications',
          'Layer 4 — Transport: end-to-end communication, TCP/UDP, ports',
          'Layer 3 — Network: routing, IP addressing, packet forwarding',
          'Layer 2 — Data Link: MAC addressing, framing, error detection (Ethernet)',
          'Layer 1 — Physical: bits transmitted over physical medium (cables, WiFi)',
        ],
      },
      {
        name: '2. TCP vs UDP',
        theory: 'TCP and UDP are transport layer protocols with very different characteristics. Choose based on whether you need reliability or speed.',
        points: [
          'TCP: reliable, ordered, connection-oriented. Uses 3-way handshake',
          'TCP: acknowledgments, retransmission, flow control, congestion control',
          'UDP: unreliable, connectionless, no handshake. Just fire and forget',
          'TCP use cases: HTTP, email, file transfer (accuracy needed)',
          'UDP use cases: video streaming, gaming, DNS (speed needed)',
          'TCP header: 20 bytes. UDP header: 8 bytes',
        ],
      },
      {
        name: '3. HTTP & HTTPS',
        theory: 'HTTP (HyperText Transfer Protocol) is the foundation of web communication. HTTPS adds encryption via TLS/SSL layer.',
        points: [
          'HTTP is stateless: each request is independent, server remembers nothing',
          'Methods: GET (retrieve), POST (create), PUT (update), DELETE (remove), PATCH (partial update)',
          'Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error',
          'HTTPS = HTTP + TLS. Uses asymmetric key exchange, then symmetric encryption',
          'HTTP/2: multiplexing, header compression, server push, binary protocol',
        ],
      },
      {
        name: '4. DNS (Domain Name System)',
        theory: 'DNS translates human-readable domain names (google.com) to IP addresses (142.250.80.46). It\'s a distributed hierarchical system.',
        points: [
          'Hierarchy: Root → TLD (.com, .in) → Authoritative Name Server',
          'Recursive query: DNS resolver queries multiple servers on your behalf',
          'Iterative query: each server tells you who to ask next',
          'DNS caching: TTL (Time To Live) controls how long records are cached',
          'Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (name server)',
        ],
      },
      {
        name: '5. REST API Design',
        theory: 'REST (Representational State Transfer) is an architectural style for building web APIs. It uses HTTP methods and stateless communication.',
        points: [
          'Stateless: server stores no client state between requests',
          'Resource-based: URL represents resource (/users/123), method represents action',
          'GET /users — list all users',
          'POST /users — create new user',
          'PUT /users/123 — update user 123',
          'DELETE /users/123 — delete user 123',
          'JSON is standard data format. Use proper status codes',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Gate Smashers — Computer Networks', url: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_' },
      { type: 'youtube', label: 'Kunal Kushwaha — Networking Basics', url: 'https://www.youtube.com/watch?v=IPvYjXCsTg8' },
      { type: 'notes', label: 'GFG — Computer Networks', url: 'https://www.geeksforgeeks.org/computer-network-tutorials/' },
      { type: 'notes', label: 'JavaTPoint — CN Tutorial', url: 'https://www.javatpoint.com/computer-network-tutorial' },
    ],
  },

  'OOP': {
    color: '#60A5FA',
    tagline: 'Foundation of software engineering',
    subtopics: [
      {
        name: '1. The 4 Pillars of OOP',
        theory: 'Object-Oriented Programming organizes code around objects (data + behavior). The 4 pillars are the core concepts tested in every interview.',
        points: [
          'Encapsulation: bundle data and methods, hide internal state. Use private fields with getters/setters',
          'Abstraction: hide complex implementation, show only necessary interface. Abstract classes and interfaces',
          'Inheritance: child class acquires properties of parent. Promotes code reuse. "is-a" relationship',
          'Polymorphism: same interface, different behavior. One method name, multiple implementations',
          'Real example: Animal → Dog, Cat inherit from Animal but make their own sound()',
        ],
      },
      {
        name: '2. Polymorphism in Depth',
        theory: 'Two types: Compile-time (method overloading — resolved at compile time) and Runtime (method overriding — resolved at runtime using virtual functions).',
        points: [
          'Overloading: same method name, different parameters. add(int,int) vs add(double,double)',
          'Overriding: child class provides specific implementation of parent\'s method',
          'Virtual functions (C++): enable runtime polymorphism using vtable',
          '@Override annotation in Java ensures you\'re actually overriding',
          'Dynamic dispatch: which method to call is decided at runtime based on object type',
        ],
      },
      {
        name: '3. Abstract Class vs Interface',
        theory: 'Both are used for abstraction but have key differences. Use abstract class when classes are closely related. Use interface when unrelated classes should share a contract.',
        points: [
          'Abstract class: can have method implementations, constructors, member variables',
          'Interface: pure contract, all methods are abstract by default (Java 8+ allows default methods)',
          'A class can implement multiple interfaces but extend only one abstract class',
          'Abstract class: "is-a" relationship. Interface: "can-do" relationship',
          'Example: Vehicle (abstract class), Flyable (interface), Airplane extends Vehicle implements Flyable',
        ],
      },
      {
        name: '4. SOLID Principles',
        theory: 'SOLID is a set of 5 design principles that make code maintainable, scalable, and easy to understand. Important for system design interviews.',
        points: [
          'S — Single Responsibility: class should have only one reason to change (Logger only logs)',
          'O — Open/Closed: open for extension, closed for modification (add new shape without changing area calculator)',
          'L — Liskov Substitution: subclass should be substitutable for its parent class',
          'I — Interface Segregation: don\'t force classes to implement unused methods',
          'D — Dependency Inversion: depend on abstractions not concretions',
        ],
      },
      {
        name: '5. Design Patterns',
        theory: 'Design patterns are reusable solutions to commonly occurring problems. Know Singleton, Factory, Observer, and Strategy for interviews.',
        points: [
          'Singleton: only one instance exists. Private constructor, static getInstance()',
          'Factory: create objects without specifying exact class. Use when object type determined at runtime',
          'Observer: one-to-many dependency. Subject notifies all observers when state changes',
          'Strategy: define family of algorithms, make them interchangeable. E.g., sorting strategies',
          'Decorator: add behavior dynamically without modifying original class',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Kunal Kushwaha — OOP Full Course', url: 'https://www.youtube.com/watch?v=BSVKUk58K6U' },
      { type: 'youtube', label: 'Derek Banas — Design Patterns', url: 'https://www.youtube.com/watch?v=vNHpsC5ng_E' },
      { type: 'notes', label: 'GFG — OOP Concepts', url: 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/' },
      { type: 'notes', label: 'Refactoring.Guru — Design Patterns', url: 'https://refactoring.guru/design-patterns' },
    ],
  },

  'Python': {
    color: '#4ADE80',
    tagline: 'Most popular language for interviews and data science',
    subtopics: [
      {
        name: '1. Python Basics for DSA',
        theory: 'Python is the preferred language for coding interviews at most companies because of clean syntax. Key data structures are built-in and optimized.',
        points: [
          'list: dynamic array. append O(1), pop O(1), insert/delete O(n)',
          'dict: hash map. get/set O(1) average',
          'set: hash set. add/remove/in O(1) average',
          'tuple: immutable list. hashable, can be dict key',
          '"in" operator: O(n) for list, O(1) for set/dict — always use set for lookups',
        ],
      },
      {
        name: '2. Essential Python for Coding Interviews',
        theory: 'These Python-specific features will make your interview code cleaner and faster to write.',
        points: [
          'List comprehension: [x*2 for x in arr if x>0] — cleaner than loop',
          'enumerate: for i, val in enumerate(arr) — index and value together',
          'zip: for a, b in zip(list1, list2) — parallel iteration',
          'sorted(arr, key=lambda x: x[1]) — sort by custom key',
          'collections.Counter(arr) — frequency map in one line',
          'collections.defaultdict(int) — dict that returns 0 for missing keys',
          'collections.deque — O(1) append and popleft. Use as queue',
        ],
      },
      {
        name: '3. heapq — Priority Queue in Python',
        theory: 'Python\'s heapq is a min-heap. For max-heap, negate values. Used for Top K problems, Dijkstra, and scheduling.',
        points: [
          'heapq.heappush(heap, val) — push with O(log n)',
          'heapq.heappop(heap) — pop minimum with O(log n)',
          'heap[0] — peek minimum without removing, O(1)',
          'Max heap: push negative values (-val), negate when popped',
          'heapq.nlargest(k, arr) — top K largest elements',
          'heapq.heapify(arr) — convert list to heap in O(n)',
        ],
      },
      {
        name: '4. Python Tricks for Clean Code',
        theory: 'Python-specific patterns that experienced interviewers appreciate.',
        points: [
          'float("inf") for infinity, float("-inf") for negative infinity',
          'a, b = b, a — swap without temp variable',
          'arr[::-1] — reverse list in one line',
          'dict.get(key, 0) — get with default, avoids KeyError',
          '@functools.lru_cache(maxsize=None) — automatic memoization',
          'any(condition for x in arr) — returns True if any match',
          'all(condition for x in arr) — returns True if all match',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Corey Schafer — Python Tutorial', url: 'https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU' },
      { type: 'youtube', label: 'Tech With Tim — Python for DSA', url: 'https://www.youtube.com/watch?v=pkYVOmU3MgA' },
      { type: 'notes', label: 'Python Official Docs', url: 'https://docs.python.org/3/tutorial/' },
      { type: 'notes', label: 'W3Schools — Python', url: 'https://www.w3schools.com/python/' },
      { type: 'notes', label: 'Real Python — Interview Prep', url: 'https://realpython.com/' },
    ],
  },

  'Java': {
    color: '#4ADE80',
    tagline: 'Most used language in product companies',
    subtopics: [
      {
        name: '1. Java Collections for DSA',
        theory: 'Java has a rich Collections framework. Knowing which class to use for each problem is crucial for writing clean interview code.',
        points: [
          'ArrayList: dynamic array. get O(1), add O(1) amortized, remove O(n)',
          'LinkedList: doubly linked list. addFirst/removeLast O(1). Use as Deque',
          'HashMap: hash map. get/put O(1) average',
          'HashSet: hash set. add/contains O(1) average',
          'TreeMap: sorted map. get/put O(log n). Use when ordering needed',
          'PriorityQueue: min-heap by default. offer/poll O(log n)',
          'ArrayDeque: stack and queue. push/pop/offer/poll O(1)',
        ],
      },
      {
        name: '2. Important Java Syntax for Interviews',
        theory: 'These Java patterns come up repeatedly in coding interviews.',
        points: [
          'int[] arr = new int[n] — array of zeros',
          'Arrays.sort(arr) — O(n log n)',
          'Arrays.fill(arr, 0) — fill array with value',
          'Collections.sort(list) — sort ArrayList',
          'Math.max(a,b), Math.min(a,b), Math.abs(x)',
          'Integer.MAX_VALUE, Integer.MIN_VALUE — for initialization',
          'Character.isLetter(c), Character.toLowerCase(c)',
          'String.charAt(i), String.substring(l,r), String.split(",")',
          'StringBuilder sb = new StringBuilder(); sb.append("x"); sb.toString()',
        ],
      },
      {
        name: '3. Stack and Queue in Java',
        theory: 'For Stack and Queue in interviews, always use Deque backed by ArrayDeque — it\'s faster than Stack class (which is legacy).',
        points: [
          'Stack: Deque<Integer> stack = new ArrayDeque<>();',
          'Push: stack.push(x) or stack.offerFirst(x)',
          'Pop: stack.pop() or stack.pollFirst()',
          'Peek: stack.peek() or stack.peekFirst()',
          'Queue: Deque<Integer> queue = new ArrayDeque<>();',
          'Enqueue: queue.offer(x)',
          'Dequeue: queue.poll()',
          'Peek front: queue.peek()',
        ],
      },
      {
        name: '4. Comparator in Java',
        theory: 'Comparator is used to define custom sorting logic. Essential for interval problems, custom priority queues, and more.',
        points: [
          'Lambda comparator: Collections.sort(list, (a,b) -> a[0] - b[0])',
          'Sort 2D array by second element: Arrays.sort(arr, (a,b) -> a[1]-b[1])',
          'Max heap: PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder())',
          'Custom object: new PriorityQueue<>((a,b) -> a.dist - b.dist)',
          'Comparator.comparing(): Comparator.comparing(Person::getName)',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Kunal Kushwaha — Java Full Course', url: 'https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ' },
      { type: 'youtube', label: 'Striver — Java for DSA', url: 'https://www.youtube.com/watch?v=rZ41y93P2Qo' },
      { type: 'notes', label: 'W3Schools — Java', url: 'https://www.w3schools.com/java/' },
      { type: 'notes', label: 'GFG — Java Collections', url: 'https://www.geeksforgeeks.org/collections-in-java-2/' },
    ],
  },

  'SQL': {
    color: '#60A5FA',
    tagline: 'Essential for every developer and data role',
    subtopics: [
      {
        name: '1. SQL Basics',
        theory: 'SQL (Structured Query Language) is used to interact with relational databases. Every developer must know SQL for interviews and daily work.',
        points: [
          'SELECT col1, col2 FROM table WHERE condition',
          'ORDER BY col ASC/DESC — sort results',
          'LIMIT n — return only n rows',
          'DISTINCT — remove duplicates',
          'AS — alias for column or table name',
          'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER',
        ],
      },
      {
        name: '2. JOINs Explained',
        theory: 'JOINs combine rows from two or more tables based on a related column. Most important SQL concept for interviews.',
        points: [
          'INNER JOIN: only rows where condition matches in BOTH tables',
          'LEFT JOIN: all rows from left table + matching rows from right (null if no match)',
          'RIGHT JOIN: all rows from right table + matching rows from left',
          'FULL OUTER JOIN: all rows from both tables (null where no match)',
          'SELF JOIN: join table with itself. Used for manager-employee type queries',
          'CROSS JOIN: cartesian product — every row of left with every row of right',
        ],
      },
      {
        name: '3. Aggregate Functions & GROUP BY',
        theory: 'Aggregate functions compute a single result from multiple rows. GROUP BY groups rows with same values.',
        points: [
          'COUNT(*) — count all rows. COUNT(col) — count non-null values',
          'SUM(col), AVG(col), MAX(col), MIN(col)',
          'GROUP BY col — group rows by unique values of col',
          'HAVING — filter groups (like WHERE but for groups)',
          'Example: SELECT dept, COUNT(*) FROM emp GROUP BY dept HAVING COUNT(*) > 5',
          'Execution order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
        ],
      },
      {
        name: '4. Window Functions',
        theory: 'Window functions perform calculations across rows related to current row WITHOUT collapsing them like GROUP BY does.',
        points: [
          'ROW_NUMBER(): unique sequential number for each row',
          'RANK(): same rank for ties, skips numbers (1,1,3)',
          'DENSE_RANK(): same rank for ties, no skip (1,1,2)',
          'LAG(col, n): value n rows before current',
          'LEAD(col, n): value n rows after current',
          'SUM/AVG OVER (PARTITION BY col ORDER BY col) — running total/average',
          'Example: SELECT name, salary, RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rank',
        ],
      },
      {
        name: '5. CTEs and Subqueries',
        theory: 'CTEs (Common Table Expressions) make complex queries readable. Subqueries are queries inside queries.',
        points: [
          'CTE: WITH cte_name AS (SELECT ...) SELECT * FROM cte_name',
          'Multiple CTEs: WITH cte1 AS (...), cte2 AS (...) SELECT ...',
          'Subquery in WHERE: SELECT * FROM emp WHERE salary > (SELECT AVG(salary) FROM emp)',
          'Correlated subquery: inner query depends on outer query (runs for each row)',
          'Subquery in FROM: treat result as a temporary table',
        ],
      },
    ],
    resources: [
      { type: 'youtube', label: 'Ankit Bansal — SQL for Interviews', url: 'https://www.youtube.com/playlist?list=PLBTZqjSKn0IeKBQDjLmzisazhqQy4iGkb' },
      { type: 'youtube', label: 'techTFQ — SQL Window Functions', url: 'https://www.youtube.com/watch?v=Ww71knvhQ-s' },
      { type: 'notes', label: 'W3Schools — SQL (Best for Beginners)', url: 'https://www.w3schools.com/sql/' },
      { type: 'notes', label: 'Mode Analytics — SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
      { type: 'practice', label: 'LeetCode — SQL Problems', url: 'https://leetcode.com/problemset/database/' },
    ],
  },

  'Stack': { color: '#F59E0B', tagline: 'LIFO — critical for bracket, NGE, and span problems', subtopics: [{ name: '1. Stack Basics', theory: 'A stack is a linear data structure following LIFO (Last In First Out). Think of a stack of plates — you add on top and remove from top.', points: ['Push: add to top — O(1)', 'Pop: remove from top — O(1)', 'Peek/Top: view top without removing — O(1)', 'isEmpty: check if empty — O(1)', 'Applications: function call stack, undo/redo, expression evaluation, backtracking'] }, { name: '2. Monotonic Stack', theory: 'A stack that maintains elements in increasing or decreasing order. Key technique for Next Greater Element, Stock Span, Largest Rectangle in Histogram.', points: ['Monotonic increasing: pop elements greater than current before pushing', 'Monotonic decreasing: pop elements smaller than current before pushing', 'Next Greater Element: for each element, pop stack while stack top < current, current is NGE of popped elements', 'Stock span problem: count consecutive days with price ≤ today', 'Largest Rectangle: for each bar, find left and right boundaries using monotonic stack'] }], resources: [{ type: 'youtube', label: 'Striver — Stack Problems', url: 'https://www.youtube.com/watch?v=TI1skVc_YLU' }, { type: 'notes', label: 'GFG — Stack Data Structure', url: 'https://www.geeksforgeeks.org/stack-data-structure/' }, { type: 'practice', label: 'LeetCode — Stack Problems', url: 'https://leetcode.com/tag/stack/' }] },

  'Heap': { color: '#F59E0B', tagline: 'Get min/max instantly — Top K problems', subtopics: [{ name: '1. Heap Basics', theory: 'A heap is a complete binary tree stored as an array. Min-heap: parent ≤ children. Max-heap: parent ≥ children. Root is always minimum (min-heap) or maximum (max-heap).', points: ['Parent of i: (i-1)/2. Left child: 2i+1. Right child: 2i+2', 'Insert: add at end, bubble up — O(log n)', 'Delete min/max: remove root, put last element at root, sink down — O(log n)', 'Get min/max: look at root — O(1)', 'Build heap from array: O(n) using heapify from bottom'] }, { name: '2. Top K Pattern', theory: 'For Top K Largest: use min-heap of size K. Counterintuitive but correct — when heap exceeds K, remove minimum, leaving K largest.', points: ['Top K Largest: min-heap of size K', 'Top K Smallest: max-heap of size K', 'K Closest Points: min-heap by distance', 'Kth Largest Element: maintain min-heap of size K', 'Running Median: max-heap (lower half) + min-heap (upper half), keep sizes balanced'] }], resources: [{ type: 'youtube', label: 'Striver — Heap Playlist', url: 'https://www.youtube.com/watch?v=AE5I0xACpZs' }, { type: 'notes', label: 'GFG — Heap Data Structure', url: 'https://www.geeksforgeeks.org/heap-data-structure/' }, { type: 'practice', label: 'LeetCode — Heap Problems', url: 'https://leetcode.com/tag/heap-priority-queue/' }] },

  'Binary Search': { color: '#F59E0B', tagline: 'Halve search space — O(log n) magic', subtopics: [{ name: '1. Binary Search Template', theory: 'Binary search works on sorted arrays. Each step eliminates half the search space. Most common bug: infinite loop due to wrong lo/hi update.', points: ['lo=0, hi=n-1. mid = lo + (hi-lo)/2 (prevents overflow)', 'If arr[mid]==target → found', 'If arr[mid] < target → lo = mid+1 (search right half)', 'If arr[mid] > target → hi = mid-1 (search left half)', 'Loop condition: while(lo <= hi)'] }, { name: '2. Binary Search on Answer', theory: 'The most powerful pattern: binary search on the answer space (not the array). If you can check "is X a valid answer?" in O(n), then binary search gives O(n log n) overall.', points: ['Identify: can we binary search on the answer?', 'Define predicate: f(x) = true/false for given answer x', 'Property: f is monotone — false for all x below threshold, true for all above', 'Find minimum x where f(x)=true → binary search', 'Examples: Koko Eating Bananas, Capacity to Ship Packages, Split Array Largest Sum'] }], resources: [{ type: 'youtube', label: 'Striver — Binary Search Series', url: 'https://www.youtube.com/watch?v=_NT69eLpqks' }, { type: 'notes', label: 'GFG — Binary Search', url: 'https://www.geeksforgeeks.org/binary-search/' }, { type: 'practice', label: 'LeetCode — Binary Search', url: 'https://leetcode.com/tag/binary-search/' }] },

  'Backtracking': { color: '#F59E0B', tagline: 'Explore all possibilities, undo wrong choices', subtopics: [{ name: '1. Backtracking Template', theory: 'Backtracking = DFS on decision tree. At each step: make a choice, recurse, undo the choice. Prune early when current path can never lead to solution.', points: ['Template: choose → explore → unchoose', 'If goal reached → add result to answer list', 'For each possible choice: add to state, recurse, remove from state', 'Pruning: check constraints BEFORE recursing to avoid unnecessary work', 'Time: depends on problem, usually O(n! ) for permutations, O(2^n) for subsets'] }, { name: '2. Common Backtracking Problems', theory: 'Three main categories: subsets, permutations, combinations. Each has a specific template.', points: ['Subsets: at each index, include or exclude element. 2^n possibilities', 'Permutations: for each position, try each unused element. n! possibilities', 'Combination Sum: pick elements with repetition allowed. Track remaining sum', 'N-Queens: place queen row by row. Check column and diagonal conflicts', 'Sudoku: for each empty cell, try 1-9. Check row/col/box constraints'] }], resources: [{ type: 'youtube', label: 'Striver — Recursion & Backtracking', url: 'https://www.youtube.com/watch?v=yVdKa8dnKiE' }, { type: 'notes', label: 'GFG — Backtracking', url: 'https://www.geeksforgeeks.org/backtracking-algorithms/' }, { type: 'practice', label: 'LeetCode — Backtracking', url: 'https://leetcode.com/tag/backtracking/' }] },

  'Greedy': { color: '#F59E0B', tagline: 'Make locally optimal choice at each step', subtopics: [{ name: '1. Greedy Approach', theory: 'Greedy algorithms make the best available choice at each step without considering the future. Works when local optimum leads to global optimum. Hard to prove but easy to code.', points: ['Interval scheduling: sort by END time, greedily pick non-overlapping intervals', 'Activity Selection: pick activity finishing earliest', 'Fractional Knapsack: sort by value/weight ratio, take greedily', 'Jump Game: track maximum reachable index, if current pos > max → stuck', 'Minimum Platforms: sort arrivals and departures, count overlaps'] }], resources: [{ type: 'youtube', label: 'Striver — Greedy Algorithms', url: 'https://www.youtube.com/watch?v=Jh-M8Ih-AMs' }, { type: 'notes', label: 'GFG — Greedy Algorithms', url: 'https://www.geeksforgeeks.org/greedy-algorithms/' }, { type: 'practice', label: 'LeetCode — Greedy Problems', url: 'https://leetcode.com/tag/greedy/' }] },

  'Sorting': { color: '#F59E0B', tagline: 'Know every algorithm — be ready to implement', subtopics: [{ name: '1. Sorting Algorithms Comparison', theory: 'Know all sorting algorithms for theory questions. For implementation, Merge Sort and Quick Sort are most commonly asked.', points: ['Bubble Sort: O(n²) — repeatedly swap adjacent out-of-order elements', 'Selection Sort: O(n²) — find min, place at front', 'Insertion Sort: O(n²) avg, O(n) best — like sorting playing cards', 'Merge Sort: O(n log n) stable — divide, sort halves, merge', 'Quick Sort: O(n log n) avg, O(n²) worst — partition around pivot', 'Heap Sort: O(n log n), O(1) space — in-place using heap', 'Counting Sort: O(n+k) — only for integers in known range'] }, { name: '2. Merge Sort Implementation', theory: 'Merge sort uses divide and conquer. Split array in half, recursively sort each half, then merge them back in sorted order.', points: ['Base case: array of size 0 or 1 is already sorted', 'Divide: find mid = (lo+hi)/2, recurse on [lo,mid] and [mid+1,hi]', 'Merge: compare front of both halves, take smaller, advance that pointer', 'Used for linked lists (preferred over quicksort)', 'Also used to count inversions in array'] }], resources: [{ type: 'youtube', label: 'Abdul Bari — Sorting Algorithms', url: 'https://www.youtube.com/watch?v=pkkFqlG0Cf4' }, { type: 'notes', label: 'Visualgo — Sorting Visualization', url: 'https://visualgo.net/en/sorting' }, { type: 'notes', label: 'GFG — Sorting Algorithms', url: 'https://www.geeksforgeeks.org/sorting-algorithms/' }] },

  'Recursion': { color: '#F59E0B', tagline: 'Think small — trust the recursion', subtopics: [{ name: '1. How to Think Recursively', theory: 'Recursion solves a problem by breaking it into smaller versions of the same problem. Key: trust that recursion correctly solves smaller subproblems. Just define base case and recursive case.', points: ['Base case: simplest input that can be answered directly (n==0, n==1, null)', 'Recursive case: break problem, call recursively on smaller input', 'Trust the recursion: assume recursion(n-1) works correctly', 'Draw recursion tree to understand time complexity', 'Time = number of nodes × work per node'] }, { name: '2. Recursion to Memoization to DP', theory: 'Most DP problems start as recursion, then get optimized. Step 1: write recursive solution. Step 2: add memoization (cache). Step 3: convert to iterative tabulation.', points: ['Pure recursion: often O(2^n) due to repeated work', 'Memoization: cache results in HashMap. O(n) unique subproblems = O(n)', 'Example: fib(n) = fib(n-1) + fib(n-2) → O(2^n) → with memo O(n)', 'Identify: if same function call appears multiple times in recursion tree → memoize', '@lru_cache in Python, HashMap in Java/C++'] }], resources: [{ type: 'youtube', label: 'Striver — Recursion Series', url: 'https://www.youtube.com/watch?v=yVdKa8dnKiE' }, { type: 'notes', label: 'GFG — Recursion', url: 'https://www.geeksforgeeks.org/recursion/' }] },

  'Bit Manipulation': { color: '#F59E0B', tagline: 'Binary tricks — O(1) solutions', subtopics: [{ name: '1. Bitwise Operators', theory: 'Operate directly on binary representations of numbers. Extremely fast (single CPU instruction). Common in competitive programming and some interview questions.', points: ['AND (&): 1 only if both bits are 1. Used to check/clear bits', 'OR (|): 1 if either bit is 1. Used to set bits', 'XOR (^): 1 if bits are different. Key: a^a=0, a^0=a', 'NOT (~): flip all bits', 'Left shift (<<n): multiply by 2^n', 'Right shift (>>n): divide by 2^n', 'n & (n-1): removes lowest set bit. n & (-n): isolates lowest set bit'] }, { name: '2. Common Bit Tricks', theory: 'These tricks appear repeatedly in interviews and competitive programming.', points: ['Check if odd: n & 1 == 1', 'Check if power of 2: n & (n-1) == 0', 'Count set bits: while(n) { count += n&1; n>>=1; } OR __builtin_popcount(n)', 'Find single number: XOR all numbers. Duplicates cancel out', 'Swap without temp: a^=b; b^=a; a^=b', 'Generate all subsets: bitmask from 0 to 2^n-1'] }], resources: [{ type: 'youtube', label: 'Striver — Bit Manipulation', url: 'https://www.youtube.com/watch?v=5rtVTYAk9KQ' }, { type: 'notes', label: 'GFG — Bit Manipulation', url: 'https://www.geeksforgeeks.org/bits-manipulation-important-tactics/' }] },

  'Two Pointers': { color: '#F59E0B', tagline: 'Reduce O(n²) to O(n)', subtopics: [{ name: '1. Two Pointer Patterns', theory: 'Use two index variables to traverse array efficiently. Works on sorted arrays for pair/triplet finding. Also used for fast/slow pointer in linked lists.', points: ['Opposite ends: lo=0, hi=n-1. Move based on comparison with target', 'If sum < target: lo++ (need larger). If sum > target: hi-- (need smaller)', '3Sum: fix outer element, two-pointer inner. Sort first', 'Remove duplicates: slow writes, fast reads', 'Partition: lo tracks position of smaller elements'] }], resources: [{ type: 'youtube', label: 'NeetCode — Two Pointers', url: 'https://www.youtube.com/watch?v=UUeMrfImZyc' }, { type: 'notes', label: 'GFG — Two Pointer Technique', url: 'https://www.geeksforgeeks.org/two-pointers-technique/' }] },

  'Sliding Window': { color: '#F59E0B', tagline: 'O(n) for subarray/substring problems', subtopics: [{ name: '1. Sliding Window Technique', theory: 'Maintain a window of elements and slide it across. Two types: fixed size and variable size. Key: instead of recomputing from scratch, add new element on right and remove old element on left.', points: ['Fixed window: sum = sum + arr[right] - arr[right-k]', 'Variable window: expand right always. Shrink left when window becomes invalid', 'Track window state: HashMap for frequency, int for sum', 'Valid condition: all required chars present, or sum ≤ k, etc.', 'Pattern: two pointers (left, right) + window state tracker'] }], resources: [{ type: 'youtube', label: 'NeetCode — Sliding Window', url: 'https://www.youtube.com/watch?v=jM2dhDPYMQM' }, { type: 'notes', label: 'GFG — Sliding Window', url: 'https://www.geeksforgeeks.org/window-sliding-technique/' }] },

  'Trie': { color: '#F59E0B', tagline: 'Prefix tree for autocomplete and spell check', subtopics: [{ name: '1. Trie Structure & Implementation', theory: 'A Trie (prefix tree) stores strings character by character. Each node represents a character. Efficient for prefix search, autocomplete, and spell checking.', points: ['Node: children[26] array (or HashMap) + boolean isEnd', 'Insert: for each char, create node if not exists, mark last node isEnd=true', 'Search word: traverse chars, if any missing → false. Check isEnd at last', 'Search prefix: same as search word but don\'t check isEnd', 'All operations: O(m) where m = length of word'] }], resources: [{ type: 'youtube', label: 'Striver — Trie Data Structure', url: 'https://www.youtube.com/watch?v=dxml8HijpXs' }, { type: 'notes', label: 'GFG — Trie', url: 'https://www.geeksforgeeks.org/trie-insert-and-search/' }] },

  'BST': { color: '#F59E0B', tagline: 'Sorted tree — inorder gives sorted output', subtopics: [{ name: '1. BST Properties and Operations', theory: 'A BST is a binary tree where left subtree has smaller values and right subtree has larger values. Inorder traversal gives sorted sequence.', points: ['Left subtree values < root value < right subtree values', 'Inorder: always gives sorted ascending sequence', 'Search: O(log n) balanced, O(n) skewed', 'Min value: go left until null. Max value: go right until null', 'BST to sorted array: inorder traversal', 'Validate BST: pass min and max bounds down recursively (not just parent comparison)'] }], resources: [{ type: 'youtube', label: 'Striver — BST Series', url: 'https://www.youtube.com/watch?v=p7-9UvDQZ3w' }, { type: 'notes', label: 'GFG — BST', url: 'https://www.geeksforgeeks.org/binary-search-tree-data-structure/' }] },

  'C++': { color: '#4ADE80', tagline: 'High performance — preferred in competitive programming', subtopics: [{ name: '1. C++ STL for DSA', theory: 'C++ Standard Template Library provides ready-made implementations of common data structures and algorithms.', points: ['vector<int>: dynamic array. push_back O(1)', 'stack<int>: LIFO. push/pop/top', 'queue<int>: FIFO. push/pop/front', 'priority_queue<int>: max-heap by default', 'priority_queue<int, vector<int>, greater<int>>: min-heap', 'map<int,int>: sorted map O(log n)', 'unordered_map<int,int>: hash map O(1)', 'set<int>: sorted set. insert/find O(log n)', 'unordered_set<int>: hash set O(1)'] }, { name: '2. Important C++ Patterns', theory: 'These patterns help write clean and efficient C++ code in interviews.', points: ['auto: let compiler infer type — auto it = map.find(x)', 'Range-based for: for(auto& x : vec)', 'sort(vec.begin(), vec.end()) — ascending', 'sort with comparator: sort(v.begin(), v.end(), [](auto& a, auto& b){ return a[0]<b[0]; })', 'reverse(vec.begin(), vec.end())', '__builtin_popcount(n) — count set bits O(1)', 'INT_MAX, INT_MIN for initialization'] }], resources: [{ type: 'youtube', label: 'Love Babbar — C++ for DSA', url: 'https://www.youtube.com/watch?v=WQoB2z67hvY' }, { type: 'notes', label: 'W3Schools — C++', url: 'https://www.w3schools.com/cpp/' }, { type: 'notes', label: 'cppreference — STL', url: 'https://en.cppreference.com/w/' }] },

  'JavaScript': { color: '#4ADE80', tagline: 'Language of the web — essential for full stack', subtopics: [{ name: '1. JavaScript for DSA', theory: 'JavaScript has built-in array methods that make DSA code cleaner. Know these for LeetCode and interviews.', points: ['Array: push/pop O(1). shift/unshift O(n)', 'Set: new Set(arr). has/add/delete O(1)', 'Map: new Map(). get/set/has O(1)', 'Sorting: arr.sort((a,b) => a-b) — ascending', 'Spread: [...arr] to copy, Math.max(...arr)', 'Destructuring: const [a,b] = arr; const {x,y} = obj'] }, { name: '2. Key JavaScript Concepts for Interviews', theory: 'These concepts are tested in frontend and full-stack interviews.', points: ['Closures: function remembers its lexical scope even when called outside', 'Promises: handle async operations. then/catch/finally', 'async/await: cleaner syntax for promises', 'Event loop: call stack → microtask queue → task queue', 'var vs let vs const: var is function-scoped, let/const block-scoped', 'Arrow functions: don\'t have their own this'] }], resources: [{ type: 'youtube', label: 'Akshay Saini — Namaste JavaScript', url: 'https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP' }, { type: 'notes', label: 'MDN Web Docs — JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' }, { type: 'notes', label: 'javascript.info — The Modern JS Tutorial', url: 'https://javascript.info/' }] },
};
