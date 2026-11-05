// PrepPilot — Complete Role Roadmaps
// 11 unique roles, 400+ curated problems
// Sources: Striver A2Z, NeetCode 150, GFG Must Do, LeetCode Top Interview 150

const lc = (title, slug, diff, mustDo=false) => ({
  title, url:`https://leetcode.com/problems/${slug}/`, difficulty:diff, platform:'leetcode', mustDo
});
const gfg = (title, slug, diff, mustDo=false) => ({
  title, url:`https://www.geeksforgeeks.org/problems/${slug}/1`, difficulty:diff, platform:'gfg', mustDo
});

// ─── SHARED PROBLEM SETS (reused across roles) ───────────────────

const CORE_DSA_ARRAYS = [
  lc('Two Sum','two-sum','Easy',true),
  lc('Best Time to Buy and Sell Stock','best-time-to-buy-and-sell-stock','Easy',true),
  lc('Contains Duplicate','contains-duplicate','Easy',true),
  lc('Maximum Subarray','maximum-subarray','Medium',true),
  lc('Product of Array Except Self','product-of-array-except-self','Medium',true),
  lc('3Sum','3sum','Medium',true),
  lc('Container With Most Water','container-with-most-water','Medium',true),
  lc('Trapping Rain Water','trapping-rain-water','Hard',true),
  lc('Merge Intervals','merge-intervals','Medium',true),
  lc('Next Permutation','next-permutation','Medium',true),
  lc('Sort Colors','sort-colors','Medium',true),
  lc('Find the Duplicate Number','find-the-duplicate-number','Medium',true),
  lc('Missing Number','missing-number','Easy',true),
  lc('Jump Game','jump-game','Medium',true),
  lc('Rotate Array','rotate-array','Medium',false),
];

const CORE_DSA_STRINGS = [
  lc('Valid Anagram','valid-anagram','Easy',true),
  lc('Valid Palindrome','valid-palindrome','Easy',true),
  lc('Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters','Medium',true),
  lc('Minimum Window Substring','minimum-window-substring','Hard',true),
  lc('Group Anagrams','group-anagrams','Medium',true),
  lc('Longest Palindromic Substring','longest-palindromic-substring','Medium',true),
  lc('Valid Parentheses','valid-parentheses','Easy',true),
  lc('Decode Ways','decode-ways','Medium',false),
  lc('Word Break','word-break','Medium',true),
];

const CORE_LINKED_LIST = [
  lc('Reverse Linked List','reverse-linked-list','Easy',true),
  lc('Merge Two Sorted Lists','merge-two-sorted-lists','Easy',true),
  lc('Linked List Cycle','linked-list-cycle','Easy',true),
  lc('Remove Nth Node From End','remove-nth-node-from-end-of-list','Medium',true),
  lc('Reorder List','reorder-list','Medium',true),
  lc('LRU Cache','lru-cache','Medium',true),
  lc('Merge K Sorted Lists','merge-k-sorted-lists','Hard',true),
];

const CORE_TREES = [
  lc('Maximum Depth of Binary Tree','maximum-depth-of-binary-tree','Easy',true),
  lc('Invert Binary Tree','invert-binary-tree','Easy',true),
  lc('Balanced Binary Tree','balanced-binary-tree','Easy',true),
  lc('Diameter of Binary Tree','diameter-of-binary-tree','Easy',true),
  lc('Binary Tree Level Order Traversal','binary-tree-level-order-traversal','Medium',true),
  lc('Lowest Common Ancestor','lowest-common-ancestor-of-a-binary-tree','Medium',true),
  lc('Binary Tree Maximum Path Sum','binary-tree-maximum-path-sum','Hard',true),
  lc('Serialize and Deserialize Binary Tree','serialize-and-deserialize-binary-tree','Hard',false),
  lc('Validate BST','validate-binary-search-tree','Medium',true),
  lc('Kth Smallest in BST','kth-smallest-element-in-a-bst','Medium',true),
];

const CORE_GRAPHS = [
  lc('Number of Islands','number-of-islands','Medium',true),
  lc('Clone Graph','clone-graph','Medium',true),
  lc('Course Schedule','course-schedule','Medium',true),
  lc('Course Schedule II','course-schedule-ii','Medium',true),
  lc('Network Delay Time','network-delay-time','Medium',true),
  lc('Word Ladder','word-ladder','Hard',false),
  gfg('Dijkstra Shortest Path','implementing-dijkstra-set-1-adjacency-matrix','Medium',true),
  gfg('Topological Sort','topological-sort','Medium',true),
];

const CORE_DP = [
  lc('Climbing Stairs','climbing-stairs','Easy',true),
  lc('House Robber','house-robber','Medium',true),
  lc('Coin Change','coin-change','Medium',true),
  lc('Longest Common Subsequence','longest-common-subsequence','Medium',true),
  lc('Partition Equal Subset Sum','partition-equal-subset-sum','Medium',true),
  lc('Edit Distance','edit-distance','Hard',false),
  gfg('0/1 Knapsack','0-1-knapsack-problem0945','Medium',true),
];

const SQL_BASIC = [
  lc('Customers Who Never Order','customers-who-never-order','Easy',true),
  lc('Employees Earning More Than Managers','employees-earning-more-than-their-managers','Easy',true),
  lc('Duplicate Emails','duplicate-emails','Easy',true),
  lc('Rising Temperature','rising-temperature','Easy',true),
  lc('Second Highest Salary','second-highest-salary','Medium',true),
  lc('Rank Scores','rank-scores','Medium',true),
  lc('Consecutive Numbers','consecutive-numbers','Medium',true),
  lc('Department Highest Salary','department-highest-salary','Medium',true),
  lc('Department Top Three Salaries','department-top-three-salaries','Hard',true),
  lc('Trips and Users','trips-and-users','Hard',false),
];

const JS_PROBLEMS = [
  lc('Debounce','debounce','Medium',true),
  lc('Throttle','throttle','Medium',true),
  lc('Memoize','memoize','Medium',true),
  lc('Event Emitter','event-emitter','Medium',true),
  lc('Flatten Deeply Nested Array','flatten-deeply-nested-array','Medium',true),
  lc('Function Composition','function-composition','Easy',true),
  lc('Curry','curry','Medium',false),
  lc('Compact Object','compact-object','Medium',false),
  lc('Promise Chaining','promise-chaining','Easy',false),
];

export const ROLE_ROADMAPS = {

  // ─────────────────────────────────────────────────────────────────
  // 1. SDE
  // ─────────────────────────────────────────────────────────────────
  sde: {
    label: 'Software Development Engineer',
    phases:[
      { id:'p1', label:'Phase 1 — Foundations', color:'#4ADE80', weeks:'1-3',
        topics:[
          { id:'complexity', label:'Time & Space Complexity', icon:'⏱️', difficulty:'easy', estimatedHours:4,
            subtopics:['Big O notation','Best/Average/Worst case','Amortized analysis','Recursion tree'],
            resources:[
              {type:'youtube',label:'Abdul Bari — Complexity Analysis',url:'https://www.youtube.com/watch?v=9TlHvipP5yA'},
              {type:'notes',label:'GFG — Asymptotic Analysis',url:'https://www.geeksforgeeks.org/analysis-of-algorithms-set-1-asymptotic-analysis/'},
            ], problems:[] },
          { id:'arrays', label:'Arrays', icon:'📦', difficulty:'easy', estimatedHours:12,
            subtopics:['Two Pointers','Prefix Sum','Sliding Window','Kadane\'s','Dutch National Flag','Quick Select'],
            resources:[
              {type:'youtube',label:'Striver — Arrays Complete (A2Z)',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'},
              {type:'notes',label:'GFG — Array Data Structure',url:'https://www.geeksforgeeks.org/array-data-structure/'},
            ],
            problems:[...CORE_DSA_ARRAYS,
              lc('Maximum Product Subarray','maximum-product-subarray','Medium',true),
              lc('Set Matrix Zeroes','set-matrix-zeroes','Medium',false),
              lc('Spiral Matrix','spiral-matrix','Medium',false),
              lc('Insert Interval','insert-interval','Medium',true),
              lc('Jump Game II','jump-game-ii','Medium',true),
              lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
              lc('Subarray Sum Equals K','subarray-sum-equals-k','Medium',true),
              lc('Longest Consecutive Sequence','longest-consecutive-sequence','Medium',true),
              gfg('Rotate Array by N','rotate-array-by-n-elements-1587115621','Easy',false),
            ]},
          { id:'strings', label:'Strings', icon:'🔤', difficulty:'easy', estimatedHours:8,
            subtopics:['Palindrome','Anagram','Sliding Window','KMP Pattern Matching'],
            resources:[
              {type:'youtube',label:'Striver — Strings Series',url:'https://www.youtube.com/watch?v=ximgPCga9qk'},
            ],
            problems:[...CORE_DSA_STRINGS,
              lc('Palindromic Substrings','palindromic-substrings','Medium',true),
              lc('Longest Repeating Character Replacement','longest-repeating-character-replacement','Medium',true),
              lc('Find All Anagrams in a String','find-all-anagrams-in-a-string','Medium',true),
              lc('Reverse Words in a String','reverse-words-in-a-string','Medium',false),
              lc('Count and Say','count-and-say','Medium',false),
              gfg('Longest Common Prefix','longest-common-prefix-in-an-array','Easy',false),
            ]},
        ]},
      { id:'p2', label:'Phase 2 — Linear Structures', color:'#F59E0B', weeks:'4-7',
        topics:[
          { id:'ll', label:'Linked List', icon:'🔗', difficulty:'medium', estimatedHours:10,
            subtopics:['Fast & Slow pointer','Reverse LL','Cycle detection','Merge lists','Dummy head'],
            resources:[
              {type:'youtube',label:'Striver — Linked List Full Series',url:'https://www.youtube.com/watch?v=Nq7ok-OyEpg'},
              {type:'notes',label:'GFG — Linked List',url:'https://www.geeksforgeeks.org/linked-list-data-structure/'},
            ],
            problems:[...CORE_LINKED_LIST,
              lc('Linked List Cycle II','linked-list-cycle-ii','Medium',true),
              lc('Middle of the Linked List','middle-of-the-linked-list','Easy',true),
              lc('Palindrome Linked List','palindrome-linked-list','Easy',false),
              lc('Add Two Numbers','add-two-numbers','Medium',true),
              lc('Reverse Nodes in k-Group','reverse-nodes-in-k-group','Hard',false),
              gfg('Intersection of Two Linked Lists','intersection-of-two-linked-lists','Medium',true),
            ]},
          { id:'stack', label:'Stack', icon:'📚', difficulty:'medium', estimatedHours:8,
            subtopics:['Monotonic stack','NGE','Expression evaluation','Min stack'],
            resources:[
              {type:'youtube',label:'Striver — Stack & Queue',url:'https://www.youtube.com/watch?v=TI1skVc_YLU'},
            ],
            problems:[
              lc('Valid Parentheses','valid-parentheses','Easy',true),
              lc('Min Stack','min-stack','Medium',true),
              lc('Daily Temperatures','daily-temperatures','Medium',true),
              lc('Largest Rectangle in Histogram','largest-rectangle-in-histogram','Hard',true),
              lc('Next Greater Element II','next-greater-element-ii','Medium',true),
              lc('Decode String','decode-string','Medium',true),
              lc('Evaluate Reverse Polish Notation','evaluate-reverse-polish-notation','Medium',false),
              lc('Remove K Digits','remove-k-digits','Medium',true),
              gfg('Stock Span Problem','stock-span-problem-1587115621','Medium',true),
            ]},
          { id:'queue', label:'Queue & Deque', icon:'🚌', difficulty:'medium', estimatedHours:5,
            subtopics:['BFS using queue','Sliding window max','Monotonic deque'],
            resources:[],
            problems:[
              lc('Sliding Window Maximum','sliding-window-maximum','Hard',true),
              lc('Rotting Oranges','rotting-oranges','Medium',true),
              lc('Task Scheduler','task-scheduler','Medium',true),
              gfg('First non-repeating char in stream','first-non-repeating-character-in-a-stream-1587115620','Medium',true),
            ]},
          { id:'binsearch', label:'Binary Search', icon:'🔍', difficulty:'medium', estimatedHours:8,
            subtopics:['Classic template','Rotated array','BS on answer','Lower/upper bound'],
            resources:[
              {type:'youtube',label:'Striver — Binary Search Series',url:'https://www.youtube.com/watch?v=_NT69eLpqks'},
            ],
            problems:[
              lc('Binary Search','binary-search','Easy',true),
              lc('Search a 2D Matrix','search-a-2d-matrix','Medium',true),
              lc('Koko Eating Bananas','koko-eating-bananas','Medium',true),
              lc('Find Peak Element','find-peak-element','Medium',true),
              lc('Search in Rotated Sorted Array','search-in-rotated-sorted-array','Medium',true),
              lc('Find Minimum in Rotated Sorted Array','find-minimum-in-rotated-sorted-array','Medium',true),
              lc('Median of Two Sorted Arrays','median-of-two-sorted-arrays','Hard',true),
              lc('Capacity To Ship Packages','capacity-to-ship-packages-within-d-days','Medium',true),
              gfg('Aggressive Cows','aggressive-cows','Hard',true),
              gfg('Allocate Minimum Pages','allocate-minimum-number-of-pages0937','Hard',true),
            ]},
        ]},
      { id:'p3', label:'Phase 3 — Trees & Graphs', color:'#60A5FA', weeks:'8-12',
        topics:[
          { id:'trees', label:'Binary Trees', icon:'🌳', difficulty:'medium', estimatedHours:12,
            subtopics:['All traversals','Height/Diameter/LCA','Path Sum','Serialization','Views'],
            resources:[
              {type:'youtube',label:'Striver — Binary Tree Series',url:'https://www.youtube.com/watch?v=_ANrF3FJm7I'},
            ],
            problems:[...CORE_TREES,
              lc('Binary Tree Right Side View','binary-tree-right-side-view','Medium',true),
              lc('Path Sum II','path-sum-ii','Medium',true),
              lc('Construct Binary Tree from Preorder+Inorder','construct-binary-tree-from-preorder-and-inorder-traversal','Medium',true),
              lc('Flatten Binary Tree to Linked List','flatten-binary-tree-to-linked-list','Medium',true),
              lc('Symmetric Tree','symmetric-tree','Easy',false),
              gfg('Vertical Order Traversal','print-a-binary-tree-in-vertical-order','Medium',true),
              gfg('Top View of Binary Tree','top-view-of-binary-tree','Medium',true),
            ]},
          { id:'heap', label:'Heap / Priority Queue', icon:'⛰️', difficulty:'medium', estimatedHours:7,
            subtopics:['Min/Max heap','Top K pattern','Running median','K-way merge'],
            resources:[
              {type:'youtube',label:'Striver — Heap Series',url:'https://www.youtube.com/watch?v=AE5I0xACpZs'},
            ],
            problems:[
              lc('Kth Largest Element','kth-largest-element-in-an-array','Medium',true),
              lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
              lc('Find Median from Data Stream','find-median-from-data-stream','Hard',true),
              lc('K Closest Points to Origin','k-closest-points-to-origin','Medium',true),
              lc('Merge K Sorted Lists','merge-k-sorted-lists','Hard',true),
              lc('Task Scheduler','task-scheduler','Medium',true),
              lc('Reorganize String','reorganize-string','Medium',false),
            ]},
          { id:'graphs', label:'Graphs', icon:'🕸️', difficulty:'hard', estimatedHours:16,
            subtopics:['BFS/DFS','Topo sort','Union-Find','Dijkstra','Cycle detection','MST'],
            resources:[
              {type:'youtube',label:'Striver — Graphs Complete (BEST)',url:'https://www.youtube.com/watch?v=M3KZW7946t8'},
              {type:'notes',label:'GFG — Graph Algorithms',url:'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/'},
            ],
            problems:[...CORE_GRAPHS,
              lc('Max Area of Island','max-area-of-island','Medium',true),
              lc('Pacific Atlantic Water Flow','pacific-atlantic-water-flow','Medium',true),
              lc('Rotting Oranges','rotting-oranges','Medium',true),
              lc('Redundant Connection','redundant-connection','Medium',true),
              lc('Is Graph Bipartite','is-graph-bipartite','Medium',true),
              lc('Path With Minimum Effort','path-with-minimum-effort','Medium',true),
              lc('Alien Dictionary','alien-dictionary','Hard',true),
              gfg('Bellman Ford','distance-from-the-source-bellman-ford-algorithm','Medium',true),
              gfg('Floyd Warshall','implementing-floyd-warshall2042','Medium',false),
              gfg('MST Prim\'s','minimum-spanning-tree','Medium',true),
              gfg('Detect Cycle Directed','detect-cycle-in-a-directed-graph','Medium',true),
            ]},
        ]},
      { id:'p4', label:'Phase 4 — Advanced DSA', color:'#A78BFA', weeks:'13-17',
        topics:[
          { id:'dp', label:'Dynamic Programming', icon:'💡', difficulty:'hard', estimatedHours:20,
            subtopics:['1D DP','2D DP','Knapsack','Interval DP','DP on subsequences'],
            resources:[
              {type:'youtube',label:'Striver — DP Series (MUST WATCH)',url:'https://www.youtube.com/watch?v=FfXoiwwnxFw'},
              {type:'youtube',label:'Aditya Verma — DP (Best for Knapsack)',url:'https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go'},
            ],
            problems:[...CORE_DP,
              lc('House Robber II','house-robber-ii','Medium',true),
              lc('Coin Change II','coin-change-ii','Medium',true),
              lc('Longest Increasing Subsequence','longest-increasing-subsequence','Medium',true),
              lc('Unique Paths','unique-paths','Medium',true),
              lc('Minimum Path Sum','minimum-path-sum','Medium',true),
              lc('Decode Ways','decode-ways','Medium',true),
              lc('Word Break','word-break','Medium',true),
              lc('Palindromic Substrings','palindromic-substrings','Medium',true),
              lc('Longest Palindromic Subsequence','longest-palindromic-subsequence','Medium',true),
              lc('Best Time Buy Sell with Cooldown','best-time-to-buy-and-sell-stock-with-cooldown','Medium',true),
              lc('Burst Balloons','burst-balloons','Hard',false),
              gfg('Matrix Chain Multiplication','matrix-chain-multiplication0415','Hard',true),
              gfg('Unbounded Knapsack','knapsack-with-duplicate-items4201','Medium',true),
            ]},
          { id:'backtrack', label:'Backtracking', icon:'🔄', difficulty:'hard', estimatedHours:8,
            subtopics:['Subsets','Permutations','Combination Sum','N-Queens','Sudoku'],
            resources:[
              {type:'youtube',label:'Striver — Recursion & Backtracking',url:'https://www.youtube.com/watch?v=yVdKa8dnKiE'},
            ],
            problems:[
              lc('Subsets','subsets','Medium',true), lc('Subsets II','subsets-ii','Medium',true),
              lc('Permutations','permutations','Medium',true),
              lc('Combination Sum','combination-sum','Medium',true),
              lc('Letter Combinations of Phone Number','letter-combinations-of-a-phone-number','Medium',true),
              lc('Generate Parentheses','generate-parentheses','Medium',true),
              lc('N-Queens','n-queens','Hard',true),
              lc('Word Search','word-search','Medium',true),
              lc('Palindrome Partitioning','palindrome-partitioning','Medium',true),
            ]},
          { id:'greedy', label:'Greedy', icon:'🏃', difficulty:'medium', estimatedHours:6,
            subtopics:['Interval scheduling','Activity selection','Jump game'],
            resources:[{type:'youtube',label:'Striver — Greedy',url:'https://www.youtube.com/watch?v=Jh-M8Ih-AMs'}],
            problems:[
              lc('Jump Game','jump-game','Medium',true), lc('Jump Game II','jump-game-ii','Medium',true),
              lc('Gas Station','gas-station','Medium',true),
              lc('Non-overlapping Intervals','non-overlapping-intervals','Medium',true),
              lc('Partition Labels','partition-labels','Medium',true),
              lc('Merge Intervals','merge-intervals','Medium',true),
              gfg('Activity Selection','activity-selection-1587115620','Easy',true),
              gfg('Fractional Knapsack','fractional-knapsack-1587115620','Medium',true),
              gfg('Minimum Platforms','minimum-platforms-1587115620','Medium',true),
            ]},
          { id:'trie', label:'Trie', icon:'🌐', difficulty:'medium', estimatedHours:4,
            subtopics:['Insert/Search/Prefix','Wildcard matching'],
            resources:[{type:'youtube',label:'Striver — Trie',url:'https://www.youtube.com/watch?v=dxml8HijpXs'}],
            problems:[
              lc('Implement Trie','implement-trie-prefix-tree','Medium',true),
              lc('Design Add and Search Words','design-add-and-search-words-data-structure','Medium',true),
              gfg('Maximum XOR','maximum-xor-of-two-numbers-in-an-array4508','Medium',true),
            ]},
          { id:'bit', label:'Bit Manipulation', icon:'⚡', difficulty:'medium', estimatedHours:4,
            subtopics:['AND/OR/XOR tricks','Count set bits','Power of 2','Bitmask subsets'],
            resources:[{type:'youtube',label:'Striver — Bit Manipulation',url:'https://www.youtube.com/watch?v=5rtVTYAk9KQ'}],
            problems:[
              lc('Single Number','single-number','Easy',true), lc('Missing Number','missing-number','Easy',true),
              lc('Number of 1 Bits','number-of-1-bits','Easy',true),
              lc('Sum of Two Integers','sum-of-two-integers','Medium',true),
              lc('Counting Bits','counting-bits','Easy',false),
            ]},
        ]},
      { id:'p5', label:'Phase 5 — Core CS', color:'#F87171', weeks:'18-22',
        topics:[
          { id:'oop', label:'OOP', icon:'🧩', difficulty:'easy', estimatedHours:6,
            subtopics:['4 Pillars','SOLID','Design Patterns (Singleton, Factory, Observer)'],
            resources:[
              {type:'youtube',label:'Kunal Kushwaha — OOP',url:'https://www.youtube.com/watch?v=BSVKUk58K6U'},
              {type:'notes',label:'Refactoring.Guru — Design Patterns',url:'https://refactoring.guru/design-patterns'},
            ], problems:[]},
          { id:'dbms', label:'DBMS', icon:'🗄️', difficulty:'medium', estimatedHours:8,
            subtopics:['ER Model','Normalization (1NF-BCNF)','ACID','Indexing','Concurrency','CAP theorem'],
            resources:[
              {type:'youtube',label:'Gate Smashers — DBMS',url:'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y'},
              {type:'notes',label:'GFG — DBMS',url:'https://www.geeksforgeeks.org/dbms/'},
            ],
            problems:[...SQL_BASIC]},
          { id:'os', label:'Operating Systems', icon:'💻', difficulty:'medium', estimatedHours:8,
            subtopics:['Process vs Thread','Scheduling','Deadlock','Paging','Virtual Memory','Semaphores'],
            resources:[
              {type:'youtube',label:'Gate Smashers — OS',url:'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p'},
              {type:'notes',label:'GFG — OS',url:'https://www.geeksforgeeks.org/operating-systems/'},
            ], problems:[]},
          { id:'cn', label:'Computer Networks', icon:'🌐', difficulty:'medium', estimatedHours:6,
            subtopics:['OSI Model','TCP/IP','TCP vs UDP','HTTP/HTTPS','DNS','3-way handshake','REST'],
            resources:[
              {type:'youtube',label:'Gate Smashers — CN',url:'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_'},
              {type:'notes',label:'GFG — CN',url:'https://www.geeksforgeeks.org/computer-network-tutorials/'},
            ], problems:[]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 2. FULL STACK DEVELOPER
  // ─────────────────────────────────────────────────────────────────
  fullstack: {
    label: 'Full Stack Developer',
    phases:[
      { id:'p1', label:'Phase 1 — Core DSA', color:'#4ADE80', weeks:'1-3',
        topics:[
          { id:'arrays_fs', label:'Arrays & Hashing', icon:'📦', difficulty:'easy', estimatedHours:8,
            subtopics:['Two pointers','Sliding window','Prefix sum','HashMap patterns'],
            resources:[{type:'youtube',label:'Striver A2Z',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[...CORE_DSA_ARRAYS.slice(0,10),
              lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
              lc('Subarray Sum Equals K','subarray-sum-equals-k','Medium',true),
              lc('Longest Consecutive Sequence','longest-consecutive-sequence','Medium',true),
            ]},
          { id:'ll_stack_fs', label:'Linked List & Stack', icon:'🔗', difficulty:'medium', estimatedHours:6,
            subtopics:['Reversal','Cycle detection','Monotonic stack','NGE'],
            resources:[{type:'youtube',label:'Striver LL+Stack',url:'https://www.youtube.com/watch?v=Nq7ok-OyEpg'}],
            problems:[...CORE_LINKED_LIST.slice(0,5),
              lc('Valid Parentheses','valid-parentheses','Easy',true),
              lc('Min Stack','min-stack','Medium',true),
              lc('Daily Temperatures','daily-temperatures','Medium',true),
            ]},
          { id:'trees_fs', label:'Trees & Graphs', icon:'🌳', difficulty:'medium', estimatedHours:8,
            subtopics:['BFS/DFS','Level order','Topo sort'],
            resources:[{type:'youtube',label:'Striver Trees',url:'https://www.youtube.com/watch?v=_ANrF3FJm7I'}],
            problems:[...CORE_TREES.slice(0,6), ...CORE_GRAPHS.slice(0,5)]},
          { id:'dp_fs', label:'Dynamic Programming', icon:'💡', difficulty:'hard', estimatedHours:8,
            subtopics:['1D DP','2D DP','Knapsack'],
            resources:[{type:'youtube',label:'Striver DP',url:'https://www.youtube.com/watch?v=FfXoiwwnxFw'}],
            problems:[...CORE_DP,
              lc('House Robber II','house-robber-ii','Medium',true),
              lc('Unique Paths','unique-paths','Medium',true),
              lc('Word Break','word-break','Medium',true),
            ]},
        ]},
      { id:'p2', label:'Phase 2 — JavaScript Mastery', color:'#F59E0B', weeks:'4-7',
        topics:[
          { id:'js_core', label:'JavaScript Core', icon:'🟡', difficulty:'medium', estimatedHours:14,
            subtopics:['Closures & lexical scope','Event loop & call stack','Promises & async/await','Prototypal inheritance','this binding','ES6+ features','Higher-order functions (map/filter/reduce)'],
            resources:[
              {type:'youtube',label:'Akshay Saini — Namaste JavaScript (MUST WATCH)',url:'https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP'},
              {type:'notes',label:'javascript.info — Complete JS Tutorial',url:'https://javascript.info/'},
              {type:'notes',label:'MDN Web Docs',url:'https://developer.mozilla.org/en-US/docs/Web/JavaScript'},
            ],
            problems:[...JS_PROBLEMS]},
          { id:'react', label:'React.js', icon:'⚛️', difficulty:'medium', estimatedHours:16,
            subtopics:['Components & Props','useState/useEffect/useContext','Custom hooks','React Router v6','Redux/Zustand','Performance (useMemo, useCallback)','React Query'],
            resources:[
              {type:'youtube',label:'Chai aur Code — React Complete',url:'https://www.youtube.com/watch?v=FxgM9k1rg0Q'},
              {type:'notes',label:'React Official Docs',url:'https://react.dev/'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — Backend', color:'#60A5FA', weeks:'8-11',
        topics:[
          { id:'nodejs', label:'Node.js & Express', icon:'🟩', difficulty:'medium', estimatedHours:12,
            subtopics:['Event loop','Express middleware','JWT Auth','REST API design','File uploads','Error handling','Rate limiting'],
            resources:[
              {type:'youtube',label:'Thapa Technical — Node.js',url:'https://www.youtube.com/watch?v=yxnQ9EMMLTk'},
              {type:'notes',label:'Express.js Docs',url:'https://expressjs.com/'},
            ], problems:[]},
          { id:'db_fs', label:'Databases (SQL + MongoDB)', icon:'🗄️', difficulty:'medium', estimatedHours:10,
            subtopics:['MongoDB CRUD & Aggregation','PostgreSQL basics','SQL JOINs','Indexing','Mongoose ODM'],
            resources:[
              {type:'youtube',label:'Ankit Bansal — SQL',url:'https://www.youtube.com/playlist?list=PLBTZqjSKn0IeKBQDjLmzisazhqQy4iGkb'},
              {type:'notes',label:'W3Schools SQL',url:'https://www.w3schools.com/sql/'},
            ],
            problems:[...SQL_BASIC.slice(0,7)]},
        ]},
      { id:'p4', label:'Phase 4 — System Design', color:'#A78BFA', weeks:'12-14',
        topics:[
          { id:'sd', label:'System Design', icon:'🏗️', difficulty:'hard', estimatedHours:14,
            subtopics:['Scalability','Load balancing','Caching (Redis)','CAP theorem','Message queues','Microservices','Design URL shortener','Design Twitter','Design WhatsApp'],
            resources:[
              {type:'youtube',label:'Gaurav Sen — System Design',url:'https://www.youtube.com/watch?v=xpDnVSmNFX0'},
              {type:'notes',label:'System Design Primer',url:'https://github.com/donnemartin/system-design-primer'},
            ], problems:[]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 3. FRONTEND DEVELOPER
  // ─────────────────────────────────────────────────────────────────
  frontend: {
    label: 'Frontend Developer',
    phases:[
      { id:'p1', label:'Phase 1 — DSA Basics', color:'#4ADE80', weeks:'1-3',
        topics:[
          { id:'dsa_fe', label:'Essential DSA', icon:'💻', difficulty:'medium', estimatedHours:12,
            subtopics:['Arrays','Strings','Hashing','Stack','Binary Search','Recursion basics'],
            resources:[{type:'youtube',label:'Striver A2Z Basics',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[
              lc('Two Sum','two-sum','Easy',true), lc('Valid Palindrome','valid-palindrome','Easy',true),
              lc('Valid Anagram','valid-anagram','Easy',true), lc('Group Anagrams','group-anagrams','Medium',true),
              lc('Valid Parentheses','valid-parentheses','Easy',true), lc('Min Stack','min-stack','Medium',true),
              lc('Maximum Subarray','maximum-subarray','Medium',true), lc('Binary Search','binary-search','Easy',true),
              lc('Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters','Medium',true),
              lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
              lc('LRU Cache','lru-cache','Medium',true), lc('Climbing Stairs','climbing-stairs','Easy',true),
              lc('House Robber','house-robber','Medium',true),
            ]},
        ]},
      { id:'p2', label:'Phase 2 — JavaScript Deep Dive', color:'#F59E0B', weeks:'4-7',
        topics:[
          { id:'js_fe', label:'JavaScript Mastery', icon:'🟡', difficulty:'medium', estimatedHours:16,
            subtopics:['Closures','Event loop','Promises/async-await','Prototypal inheritance','DOM manipulation','Event delegation','this binding','ES6+ (destructuring, modules, generators)'],
            resources:[
              {type:'youtube',label:'Akshay Saini — Namaste JavaScript',url:'https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP'},
              {type:'notes',label:'javascript.info',url:'https://javascript.info/'},
            ],
            problems:[...JS_PROBLEMS,
              lc('Flatten Deeply Nested Array','flatten-deeply-nested-array','Medium',true),
              lc('Chunk Array','chunk-array','Easy',false),
              lc('Array Prototype Last','array-prototype-last','Easy',false),
            ]},
          { id:'css_html', label:'HTML & CSS Concepts', icon:'🎨', difficulty:'easy', estimatedHours:8,
            subtopics:['Semantic HTML','CSS Box Model','Flexbox','CSS Grid','Responsive design (media queries)','CSS animations','Accessibility (a11y)','BEM naming'],
            resources:[
              {type:'notes',label:'MDN Web Docs — HTML',url:'https://developer.mozilla.org/en-US/docs/Web/HTML'},
              {type:'notes',label:'CSS-Tricks — Flexbox Guide',url:'https://css-tricks.com/snippets/css/a-guide-to-flexbox/'},
              {type:'youtube',label:'Kevin Powell — CSS Mastery',url:'https://www.youtube.com/@KevinPowell'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — React & Frameworks', color:'#60A5FA', weeks:'8-12',
        topics:[
          { id:'react_fe', label:'React.js Complete', icon:'⚛️', difficulty:'medium', estimatedHours:18,
            subtopics:['JSX & Components','useState/useEffect/useRef','useContext/useReducer','Custom hooks','React Router v6','Redux Toolkit','Performance optimization','Testing (Jest, RTL)'],
            resources:[
              {type:'youtube',label:'Chai aur Code — React',url:'https://www.youtube.com/watch?v=FxgM9k1rg0Q'},
              {type:'notes',label:'React Official Docs',url:'https://react.dev/'},
            ], problems:[]},
          { id:'ts_fe', label:'TypeScript', icon:'🔷', difficulty:'medium', estimatedHours:8,
            subtopics:['Types & Interfaces','Generics','Utility types (Partial, Pick, Omit)','Type narrowing','Declaration files'],
            resources:[
              {type:'notes',label:'TypeScript Official Docs',url:'https://www.typescriptlang.org/docs/'},
              {type:'youtube',label:'Jack Herrington — TypeScript',url:'https://www.youtube.com/watch?v=nViEqpgwxHE'},
            ], problems:[]},
        ]},
      { id:'p4', label:'Phase 4 — Performance & Architecture', color:'#A78BFA', weeks:'13-15',
        topics:[
          { id:'perf_fe', label:'Web Performance & Architecture', icon:'⚡', difficulty:'hard', estimatedHours:10,
            subtopics:['Core Web Vitals (LCP, CLS, FID)','Code splitting & lazy loading','Virtual DOM','Browser rendering pipeline','Service workers & PWA','Web security (XSS, CSRF, CSP)','Micro-frontend architecture'],
            resources:[
              {type:'notes',label:'web.dev — Performance',url:'https://web.dev/performance/'},
              {type:'youtube',label:'Fireship — Web Performance',url:'https://www.youtube.com/watch?v=0fONene3OIA'},
            ], problems:[]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 4. BACKEND DEVELOPER
  // ─────────────────────────────────────────────────────────────────
  backend: {
    label: 'Backend Developer',
    phases:[
      { id:'p1', label:'Phase 1 — Strong DSA Foundation', color:'#4ADE80', weeks:'1-4',
        topics:[
          { id:'dsa_be', label:'Core DSA', icon:'💻', difficulty:'medium', estimatedHours:14,
            subtopics:['Arrays','Strings','Hashing','Trees','Graphs','Dynamic Programming'],
            resources:[{type:'youtube',label:'Striver A2Z DSA',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[...CORE_DSA_ARRAYS.slice(0,10), ...CORE_TREES.slice(0,5), ...CORE_GRAPHS.slice(0,5), ...CORE_DP.slice(0,5)]},
          { id:'system_thinking', label:'System Thinking & Design', icon:'🧠', difficulty:'hard', estimatedHours:10,
            subtopics:['REST vs GraphQL','Caching strategies','Database indexing','Message queues','Event-driven architecture'],
            resources:[
              {type:'youtube',label:'Gaurav Sen — System Design',url:'https://www.youtube.com/watch?v=xpDnVSmNFX0'},
              {type:'notes',label:'System Design Primer',url:'https://github.com/donnemartin/system-design-primer'},
            ], problems:[]},
        ]},
      { id:'p2', label:'Phase 2 — Backend Stack', color:'#F59E0B', weeks:'5-8',
        topics:[
          { id:'node_be', label:'Node.js & Express / Backend Framework', icon:'🟩', difficulty:'medium', estimatedHours:14,
            subtopics:['Node.js internals (event loop, streams)','Express.js middleware pipeline','Authentication (JWT, OAuth, Passport.js)','Role-based access control (RBAC)','File handling','WebSockets (Socket.io)','Background jobs (BullMQ)'],
            resources:[
              {type:'youtube',label:'Thapa Technical — Node.js',url:'https://www.youtube.com/watch?v=yxnQ9EMMLTk'},
              {type:'youtube',label:'Traversy Media — Express Complete',url:'https://www.youtube.com/watch?v=L72fhGm1tfE'},
            ], problems:[]},
          { id:'db_be', label:'Databases Deep Dive', icon:'🗄️', difficulty:'hard', estimatedHours:14,
            subtopics:['SQL (PostgreSQL) — advanced queries','MongoDB aggregation pipeline','Redis (caching, pub/sub, queues)','Database replication & sharding','Connection pooling','ORMs (Sequelize, Prisma)','Database migrations'],
            resources:[
              {type:'youtube',label:'Ankit Bansal — SQL Advanced',url:'https://www.youtube.com/playlist?list=PLBTZqjSKn0IeKBQDjLmzisazhqQy4iGkb'},
              {type:'notes',label:'PostgreSQL Docs',url:'https://www.postgresql.org/docs/'},
            ],
            problems:[...SQL_BASIC,
              lc('Human Traffic of Stadium','human-traffic-of-stadium','Hard',false),
              lc('Count Salary Categories','count-salary-categories','Medium',false),
            ]},
        ]},
      { id:'p3', label:'Phase 3 — APIs & Architecture', color:'#60A5FA', weeks:'9-12',
        topics:[
          { id:'api_be', label:'API Design & Architecture', icon:'📡', difficulty:'hard', estimatedHours:12,
            subtopics:['REST best practices (versioning, status codes, pagination)','GraphQL (schema, resolvers, mutations)','gRPC basics','API documentation (Swagger/OpenAPI)','Rate limiting & throttling','API security (CORS, Helmet, input validation)'],
            resources:[
              {type:'notes',label:'REST API Design Best Practices',url:'https://www.restapitutorial.com/'},
              {type:'notes',label:'GraphQL Official Docs',url:'https://graphql.org/learn/'},
            ], problems:[]},
          { id:'devops_be', label:'DevOps for Backend', icon:'🚀', difficulty:'medium', estimatedHours:8,
            subtopics:['Docker (containers, Dockerfile, docker-compose)','CI/CD basics (GitHub Actions)','Linux commands for backend','Nginx as reverse proxy','Environment management','Logging & monitoring (Winston, Prometheus)'],
            resources:[
              {type:'youtube',label:'TechWorld with Nana — Docker',url:'https://www.youtube.com/watch?v=3c-iBn73dDE'},
              {type:'notes',label:'Docker Official Docs',url:'https://docs.docker.com/'},
            ], problems:[]},
        ]},
      { id:'p4', label:'Phase 4 — Scalability & Performance', color:'#A78BFA', weeks:'13-15',
        topics:[
          { id:'scale_be', label:'Scalability & High Performance', icon:'📈', difficulty:'hard', estimatedHours:12,
            subtopics:['Horizontal vs vertical scaling','Load balancing algorithms','Database read replicas','Caching layers (CDN, Redis, in-memory)','Async processing & job queues','Microservices architecture','Service mesh (basics)'],
            resources:[
              {type:'youtube',label:'Exponent — Backend System Design',url:'https://www.youtube.com/watch?v=M4lR_Va97cQ'},
              {type:'notes',label:'ByteByteGo',url:'https://bytebytego.com/'},
            ], problems:[]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 5. DATA ANALYST
  // ─────────────────────────────────────────────────────────────────
  data_analyst: {
    label: 'Data Analyst',
    phases:[
      { id:'p1', label:'Phase 1 — SQL Mastery', color:'#4ADE80', weeks:'1-5',
        topics:[
          { id:'sql_basic_da', label:'SQL Fundamentals', icon:'📊', difficulty:'easy', estimatedHours:10,
            subtopics:['SELECT/WHERE/ORDER BY/LIMIT','JOINs (all types)','GROUP BY + HAVING','Subqueries','NULL handling','CASE WHEN'],
            resources:[
              {type:'youtube',label:'Ankit Bansal — SQL Complete',url:'https://www.youtube.com/playlist?list=PLBTZqjSKn0IeKBQDjLmzisazhqQy4iGkb'},
              {type:'notes',label:'W3Schools SQL',url:'https://www.w3schools.com/sql/'},
              {type:'notes',label:'Mode Analytics SQL Tutorial',url:'https://mode.com/sql-tutorial/'},
            ],
            problems:[
              lc('Combine Two Tables','combine-two-tables','Easy',true),
              lc('Customers Who Never Order','customers-who-never-order','Easy',true),
              lc('Duplicate Emails','duplicate-emails','Easy',true),
              lc('Rising Temperature','rising-temperature','Easy',true),
              lc('Employees Earning More Than Managers','employees-earning-more-than-their-managers','Easy',true),
              lc('Big Countries','big-countries','Easy',false),
              lc('Classes More Than 5 Students','classes-more-than-5-students','Easy',false),
              lc('Not Boring Movies','not-boring-movies','Easy',false),
              lc('Second Highest Salary','second-highest-salary','Medium',true),
              lc('Nth Highest Salary','nth-highest-salary','Medium',true),
            ]},
          { id:'sql_adv_da', label:'Advanced SQL & Window Functions', icon:'🪟', difficulty:'hard', estimatedHours:12,
            subtopics:['CTEs (WITH clause)','ROW_NUMBER() / RANK() / DENSE_RANK()','LAG() / LEAD()','Running total with SUM() OVER','Pivoting','Self joins','Performance & indexing'],
            resources:[
              {type:'youtube',label:'techTFQ — Window Functions Masterclass',url:'https://www.youtube.com/watch?v=Ww71knvhQ-s'},
              {type:'notes',label:'Mode Analytics — Window Functions',url:'https://mode.com/sql-tutorial/sql-window-functions/'},
            ],
            problems:[
              lc('Rank Scores','rank-scores','Medium',true),
              lc('Consecutive Numbers','consecutive-numbers','Medium',true),
              lc('Department Highest Salary','department-highest-salary','Medium',true),
              lc('Department Top Three Salaries','department-top-three-salaries','Hard',true),
              lc('Trips and Users','trips-and-users','Hard',true),
              lc('Human Traffic of Stadium','human-traffic-of-stadium','Hard',false),
              lc('Count Salary Categories','count-salary-categories','Medium',true),
              lc('Find Median Given Frequency','find-median-given-frequency-of-numbers','Hard',false),
            ]},
        ]},
      { id:'p2', label:'Phase 2 — Python & Data Analysis', color:'#F59E0B', weeks:'6-10',
        topics:[
          { id:'python_da', label:'Python for Data Analysis', icon:'🐍', difficulty:'medium', estimatedHours:10,
            subtopics:['Data types, lists, dicts','Functions & comprehensions','File I/O (CSV, JSON, Excel)','Error handling'],
            resources:[
              {type:'youtube',label:'Corey Schafer — Python Tutorial',url:'https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU'},
              {type:'notes',label:'W3Schools Python',url:'https://www.w3schools.com/python/'},
            ], problems:[]},
          { id:'pandas_da', label:'Pandas & NumPy', icon:'🐼', difficulty:'medium', estimatedHours:14,
            subtopics:['DataFrame creation & manipulation','Indexing (loc, iloc)','GroupBy & pivot tables','Merging DataFrames','Handling missing values','NumPy vectorized operations','Matplotlib & Seaborn visualization'],
            resources:[
              {type:'youtube',label:'Corey Schafer — Pandas',url:'https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS'},
              {type:'notes',label:'Pandas Docs',url:'https://pandas.pydata.org/docs/'},
            ], problems:[]},
          { id:'stats_da', label:'Statistics & Probability', icon:'📈', difficulty:'medium', estimatedHours:12,
            subtopics:['Descriptive statistics','Normal distribution','Hypothesis testing','Correlation','Regression basics','A/B testing','Probability distributions'],
            resources:[
              {type:'youtube',label:'StatQuest — Statistics',url:'https://www.youtube.com/c/joshstarmer'},
              {type:'notes',label:'Khan Academy Statistics',url:'https://www.khanacademy.org/math/statistics-probability'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — BI Tools & DSA', color:'#60A5FA', weeks:'11-13',
        topics:[
          { id:'bi_da', label:'Business Intelligence & Visualization', icon:'📉', difficulty:'medium', estimatedHours:10,
            subtopics:['Power BI basics','Tableau fundamentals','Excel advanced (VLOOKUP, pivot tables, macros)','Dashboard design principles','KPI metrics & storytelling with data'],
            resources:[
              {type:'youtube',label:'Chandoo — Excel for Data Analysis',url:'https://www.youtube.com/@chandoo_'},
              {type:'notes',label:'Tableau Learning',url:'https://www.tableau.com/learn/training'},
            ], problems:[]},
          { id:'dsa_da', label:'DSA for Analyst Interviews', icon:'💻', difficulty:'medium', estimatedHours:8,
            subtopics:['Arrays & Hashing','Sorting','Binary Search','Sliding Window'],
            resources:[{type:'youtube',label:'Striver Arrays',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[
              lc('Two Sum','two-sum','Easy',true),
              lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
              lc('Subarray Sum Equals K','subarray-sum-equals-k','Medium',true),
              lc('Sliding Window Maximum','sliding-window-maximum','Hard',true),
              lc('Find Median from Data Stream','find-median-from-data-stream','Hard',true),
              lc('Maximum Subarray','maximum-subarray','Medium',true),
              lc('Group Anagrams','group-anagrams','Medium',false),
            ]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 6. DATA SCIENTIST
  // ─────────────────────────────────────────────────────────────────
  data_scientist: {
    label: 'Data Scientist',
    phases:[
      { id:'p1', label:'Phase 1 — Mathematics Foundation', color:'#4ADE80', weeks:'1-4',
        topics:[
          { id:'math_ds', label:'Linear Algebra & Calculus', icon:'📐', difficulty:'hard', estimatedHours:14,
            subtopics:['Vectors & Matrices','Matrix multiplication','Eigenvalues/Eigenvectors (PCA)','Gradients & partial derivatives','Chain rule (backpropagation basis)','Optimization (gradient descent)'],
            resources:[
              {type:'youtube',label:'3Blue1Brown — Linear Algebra',url:'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab'},
              {type:'notes',label:'Khan Academy Linear Algebra',url:'https://www.khanacademy.org/math/linear-algebra'},
            ], problems:[]},
          { id:'stats_ds', label:'Statistics & Probability', icon:'📊', difficulty:'hard', estimatedHours:14,
            subtopics:['Bayes theorem','MLE & MAP','Hypothesis testing','Confidence intervals','Distributions (Normal, Poisson, Binomial)','CLT','A/B testing design'],
            resources:[
              {type:'youtube',label:'StatQuest — Complete Statistics',url:'https://www.youtube.com/c/joshstarmer'},
            ], problems:[]},
        ]},
      { id:'p2', label:'Phase 2 — Python & ML', color:'#F59E0B', weeks:'5-10',
        topics:[
          { id:'python_ds', label:'Python for ML', icon:'🐍', difficulty:'medium', estimatedHours:10,
            subtopics:['NumPy','Pandas','Matplotlib/Seaborn','Scikit-learn API pattern','Data preprocessing','Feature engineering'],
            resources:[
              {type:'youtube',label:'Sentdex — Python ML',url:'https://www.youtube.com/@sentdex'},
              {type:'notes',label:'Scikit-learn Docs',url:'https://scikit-learn.org/stable/'},
            ], problems:[]},
          { id:'ml_ds', label:'Machine Learning Algorithms', icon:'🤖', difficulty:'hard', estimatedHours:20,
            subtopics:['Linear & Logistic Regression','Decision Trees & Random Forest','SVM','K-Means Clustering','KNN','Naive Bayes','Gradient Boosting (XGBoost)','Bias-Variance tradeoff','Cross-validation','Feature selection'],
            resources:[
              {type:'youtube',label:'StatQuest — ML Algorithms',url:'https://www.youtube.com/c/joshstarmer'},
              {type:'youtube',label:'Krish Naik — ML Complete',url:'https://www.youtube.com/@krishnaik06'},
              {type:'notes',label:'Scikit-learn User Guide',url:'https://scikit-learn.org/stable/user_guide.html'},
            ], problems:[]},
          { id:'dl_ds', label:'Deep Learning Basics', icon:'🧠', difficulty:'hard', estimatedHours:14,
            subtopics:['Neural Networks basics','Backpropagation','CNNs (image classification)','RNNs/LSTMs (sequence data)','Transfer learning','PyTorch/TensorFlow basics'],
            resources:[
              {type:'youtube',label:'3Blue1Brown — Neural Networks',url:'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi'},
              {type:'notes',label:'Fast.ai — Practical Deep Learning',url:'https://course.fast.ai/'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — SQL & DSA', color:'#60A5FA', weeks:'11-13',
        topics:[
          { id:'sql_ds', label:'SQL for Data Science', icon:'📋', difficulty:'medium', estimatedHours:8,
            subtopics:['Complex JOINs','Window functions','CTEs','Subqueries','Database for ML pipelines'],
            resources:[{type:'notes',label:'W3Schools SQL',url:'https://www.w3schools.com/sql/'}],
            problems:[...SQL_BASIC.slice(0,8)]},
          { id:'dsa_ds', label:'DSA for Data Science Interviews', icon:'💻', difficulty:'medium', estimatedHours:8,
            subtopics:['Arrays','Hashing','Trees','DP basics'],
            resources:[{type:'youtube',label:'Striver A2Z',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[
              lc('Two Sum','two-sum','Easy',true), lc('Group Anagrams','group-anagrams','Medium',true),
              lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
              lc('Find Median from Data Stream','find-median-from-data-stream','Hard',true),
              lc('Subarray Sum Equals K','subarray-sum-equals-k','Medium',true),
              lc('Climbing Stairs','climbing-stairs','Easy',true), lc('Coin Change','coin-change','Medium',true),
            ]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 7. DATA ENGINEER
  // ─────────────────────────────────────────────────────────────────
  data_engineer: {
    label: 'Data Engineer',
    phases:[
      { id:'p1', label:'Phase 1 — SQL & Python Mastery', color:'#4ADE80', weeks:'1-5',
        topics:[
          { id:'sql_de', label:'Advanced SQL', icon:'📊', difficulty:'medium', estimatedHours:14,
            subtopics:['Complex JOINs','Window functions','CTEs & Recursive CTEs','Query optimization','Partitioning','Stored procedures','Indexing strategies'],
            resources:[
              {type:'youtube',label:'techTFQ — SQL for Data Engineering',url:'https://www.youtube.com/watch?v=Ww71knvhQ-s'},
              {type:'notes',label:'Mode Analytics SQL',url:'https://mode.com/sql-tutorial/'},
            ],
            problems:[...SQL_BASIC,
              lc('Human Traffic of Stadium','human-traffic-of-stadium','Hard',false),
              lc('Count Salary Categories','count-salary-categories','Medium',true),
            ]},
          { id:'python_de', label:'Python for Data Engineering', icon:'🐍', difficulty:'medium', estimatedHours:12,
            subtopics:['Pandas & NumPy','File formats (CSV, JSON, Parquet, Avro)','Database connectors (psycopg2, SQLAlchemy)','Data validation (pydantic, Great Expectations)','Concurrency (threading, asyncio)'],
            resources:[
              {type:'notes',label:'Pandas Docs',url:'https://pandas.pydata.org/docs/'},
            ], problems:[]},
        ]},
      { id:'p2', label:'Phase 2 — Big Data Stack', color:'#F59E0B', weeks:'6-10',
        topics:[
          { id:'spark_de', label:'Apache Spark', icon:'⚡', difficulty:'hard', estimatedHours:16,
            subtopics:['Spark architecture (Driver, Executors)','RDDs vs DataFrames vs Datasets','Spark SQL','Transformations vs Actions','Partitioning & shuffling','SparkML basics','PySpark'],
            resources:[
              {type:'youtube',label:'Databricks — Spark for Beginners',url:'https://www.youtube.com/watch?v=_C8kWso4ne4'},
              {type:'notes',label:'Spark Official Docs',url:'https://spark.apache.org/docs/latest/'},
            ], problems:[]},
          { id:'pipeline_de', label:'Data Pipelines & ETL', icon:'🔧', difficulty:'hard', estimatedHours:14,
            subtopics:['ETL vs ELT','Apache Airflow DAGs','Data warehousing (Snowflake, BigQuery, Redshift)','Data lakehouse (Delta Lake, Apache Iceberg)','dbt (data build tool)','Stream processing (Kafka, Flink basics)'],
            resources:[
              {type:'youtube',label:'Data with Marc — Airflow',url:'https://www.youtube.com/@DataWithMarc'},
              {type:'notes',label:'Apache Airflow Docs',url:'https://airflow.apache.org/docs/'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — DSA & Cloud', color:'#60A5FA', weeks:'11-13',
        topics:[
          { id:'dsa_de', label:'DSA for Data Engineering', icon:'💻', difficulty:'medium', estimatedHours:10,
            subtopics:['Arrays & Hashing','Sliding Window','Sorting','Graphs (BFS/DFS)'],
            resources:[],
            problems:[
              lc('Two Sum','two-sum','Easy',true), lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
              lc('Subarray Sum Equals K','subarray-sum-equals-k','Medium',true),
              lc('Sliding Window Maximum','sliding-window-maximum','Hard',true),
              lc('Find Median from Data Stream','find-median-from-data-stream','Hard',true),
              lc('Number of Islands','number-of-islands','Medium',true),
              lc('Course Schedule','course-schedule','Medium',true),
              lc('Longest Consecutive Sequence','longest-consecutive-sequence','Medium',true),
            ]},
          { id:'cloud_de', label:'Cloud Platforms (AWS/GCP/Azure)', icon:'☁️', difficulty:'medium', estimatedHours:12,
            subtopics:['AWS S3, Glue, Redshift, Lambda','GCP BigQuery, Dataflow, Pub/Sub','Azure Data Factory, Synapse','Cloud storage design patterns','Cost optimization for big data'],
            resources:[
              {type:'notes',label:'AWS Well-Architected Framework',url:'https://aws.amazon.com/architecture/well-architected/'},
              {type:'notes',label:'GCP Data Engineering',url:'https://cloud.google.com/learn/training'},
            ], problems:[]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 8. CYBERSECURITY ANALYST
  // ─────────────────────────────────────────────────────────────────
  cybersecurity: {
    label: 'Cybersecurity Analyst',
    phases:[
      { id:'p1', label:'Phase 1 — Networking & OS Foundations', color:'#4ADE80', weeks:'1-4',
        topics:[
          { id:'net_cs', label:'Networking Deep Dive', icon:'🌐', difficulty:'medium', estimatedHours:14,
            subtopics:['OSI Model (security at each layer)','TCP/IP, DNS, DHCP, ARP','Firewalls & IDS/IPS','VPNs & tunneling','Network scanning (Nmap)','Packet analysis (Wireshark)','Subnetting & CIDR'],
            resources:[
              {type:'youtube',label:'Professor Messer — CompTIA Security+',url:'https://www.youtube.com/@professormesser'},
              {type:'notes',label:'GFG — Computer Networks',url:'https://www.geeksforgeeks.org/computer-network-tutorials/'},
            ], problems:[]},
          { id:'os_cs', label:'Operating Systems & Linux', icon:'🐧', difficulty:'medium', estimatedHours:12,
            subtopics:['Linux file system & permissions','User/group management','Process management','Log analysis','Bash scripting','Windows security features','Active Directory basics'],
            resources:[
              {type:'youtube',label:'The Linux Command Line — Tutorials',url:'https://www.youtube.com/@tutoriaLinux'},
              {type:'notes',label:'OverTheWire — Bandit (Linux wargame)',url:'https://overthewire.org/wargames/bandit/'},
            ], problems:[]},
        ]},
      { id:'p2', label:'Phase 2 — Security Concepts', color:'#F59E0B', weeks:'5-9',
        topics:[
          { id:'sec_concepts', label:'Core Security Concepts', icon:'🔒', difficulty:'hard', estimatedHours:16,
            subtopics:['CIA Triad (Confidentiality, Integrity, Availability)','Authentication (MFA, SSO, OAuth)','Cryptography (symmetric, asymmetric, hashing)','PKI & certificates','Zero trust architecture','Security policies & compliance (ISO 27001, GDPR, HIPAA)'],
            resources:[
              {type:'notes',label:'OWASP — Security Resources',url:'https://owasp.org/'},
              {type:'youtube',label:'John Hammond — Cybersecurity',url:'https://www.youtube.com/@_JohnHammond'},
            ], problems:[]},
          { id:'threats', label:'Threats & Attack Vectors', icon:'⚔️', difficulty:'hard', estimatedHours:14,
            subtopics:['OWASP Top 10 vulnerabilities','SQL Injection','XSS (Cross-Site Scripting)','CSRF','Phishing & social engineering','Ransomware','Man-in-the-middle attacks','Privilege escalation'],
            resources:[
              {type:'notes',label:'OWASP Top 10',url:'https://owasp.org/www-project-top-ten/'},
              {type:'notes',label:'TryHackMe — Practice Platform',url:'https://tryhackme.com/'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — Tools & DSA', color:'#60A5FA', weeks:'10-14',
        topics:[
          { id:'sec_tools', label:'Security Tools', icon:'🛠️', difficulty:'hard', estimatedHours:12,
            subtopics:['Metasploit (basics)','Burp Suite (web app testing)','Nmap & Nessus','SIEM tools (Splunk, IBM QRadar)','Incident response workflow','Digital forensics basics','CTF challenges'],
            resources:[
              {type:'notes',label:'HackTheBox — Practice Platform',url:'https://www.hackthebox.com/'},
              {type:'youtube',label:'IppSec — HackTheBox Walkthroughs',url:'https://www.youtube.com/@ippsec'},
            ], problems:[]},
          { id:'dsa_cs', label:'DSA & Python for Security', icon:'💻', difficulty:'medium', estimatedHours:8,
            subtopics:['String manipulation','Hashing algorithms','Network scripting with Python','Regex for log parsing'],
            resources:[],
            problems:[
              lc('Two Sum','two-sum','Easy',true), lc('Valid Anagram','valid-anagram','Easy',true),
              lc('Valid Parentheses','valid-parentheses','Easy',true),
              lc('Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters','Medium',true),
              lc('Find All Anagrams in a String','find-all-anagrams-in-a-string','Medium',true),
              lc('Single Number','single-number','Easy',true),
              lc('Subarray Sum Equals K','subarray-sum-equals-k','Medium',true),
            ]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 9. CLOUD ENGINEER
  // ─────────────────────────────────────────────────────────────────
  cloud_engineer: {
    label: 'Cloud Engineer',
    phases:[
      { id:'p1', label:'Phase 1 — DSA & Linux Foundations', color:'#4ADE80', weeks:'1-3',
        topics:[
          { id:'dsa_cloud', label:'Core DSA', icon:'💻', difficulty:'medium', estimatedHours:12,
            subtopics:['Arrays','Hashing','Trees','Graphs','DP basics'],
            resources:[{type:'youtube',label:'Striver A2Z',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[...CORE_DSA_ARRAYS.slice(0,8), ...CORE_TREES.slice(0,4), ...CORE_DP.slice(0,4)]},
          { id:'linux_cloud', label:'Linux & Shell Scripting', icon:'🐧', difficulty:'medium', estimatedHours:10,
            subtopics:['File system navigation','User & permission management','Process management','Cron jobs','Bash scripting','Networking tools (curl, wget, ssh, scp)'],
            resources:[
              {type:'notes',label:'Linux Command Line Book',url:'https://linuxcommand.org/tlcl.php'},
              {type:'notes',label:'OverTheWire — Bandit',url:'https://overthewire.org/wargames/bandit/'},
            ], problems:[]},
        ]},
      { id:'p2', label:'Phase 2 — Cloud Platforms', color:'#F59E0B', weeks:'4-8',
        topics:[
          { id:'aws_cloud', label:'AWS Core Services', icon:'☁️', difficulty:'hard', estimatedHours:18,
            subtopics:['IAM (users, roles, policies)','EC2 (instances, AMIs, autoscaling)','S3 (buckets, policies, versioning)','RDS & DynamoDB','VPC (subnets, security groups, NACLs)','Lambda & API Gateway','CloudFormation','ECS & EKS basics'],
            resources:[
              {type:'notes',label:'AWS Official Documentation',url:'https://docs.aws.amazon.com/'},
              {type:'notes',label:'AWS Well-Architected Framework',url:'https://aws.amazon.com/architecture/well-architected/'},
              {type:'youtube',label:'freeCodeCamp — AWS Certified',url:'https://www.youtube.com/watch?v=3hLmDS179YE'},
            ], problems:[]},
          { id:'networking_cloud', label:'Cloud Networking', icon:'🌐', difficulty:'hard', estimatedHours:10,
            subtopics:['VPC design patterns','Route tables & Internet gateways','Load balancers (ALB, NLB)','CDN (CloudFront)','DNS (Route 53)','VPN & Direct Connect','Network security groups'],
            resources:[], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — DevOps & IaC', color:'#60A5FA', weeks:'9-13',
        topics:[
          { id:'docker_k8s', label:'Docker & Kubernetes', icon:'🐳', difficulty:'hard', estimatedHours:16,
            subtopics:['Docker containers & images','Dockerfile best practices','Docker Compose','Kubernetes architecture (Pods, Deployments, Services)','ConfigMaps & Secrets','Helm charts','Horizontal Pod Autoscaler','Persistent volumes'],
            resources:[
              {type:'youtube',label:'TechWorld with Nana — Docker+K8s',url:'https://www.youtube.com/watch?v=3c-iBn73dDE'},
              {type:'notes',label:'Kubernetes Official Docs',url:'https://kubernetes.io/docs/'},
            ], problems:[]},
          { id:'iac', label:'Infrastructure as Code', icon:'🏗️', difficulty:'hard', estimatedHours:10,
            subtopics:['Terraform (providers, resources, state)','CloudFormation basics','Ansible for configuration management','CI/CD with GitHub Actions','GitOps workflow'],
            resources:[
              {type:'notes',label:'Terraform Docs',url:'https://www.terraform.io/docs/'},
              {type:'youtube',label:'freeCodeCamp — Terraform',url:'https://www.youtube.com/watch?v=SLB_c_ayRMo'},
            ], problems:[]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 10. DEVOPS ENGINEER
  // ─────────────────────────────────────────────────────────────────
  devops: {
    label: 'DevOps Engineer',
    phases:[
      { id:'p1', label:'Phase 1 — Foundations', color:'#4ADE80', weeks:'1-3',
        topics:[
          { id:'dsa_devops', label:'Core DSA (Interviews)', icon:'💻', difficulty:'medium', estimatedHours:10,
            subtopics:['Arrays','Hashing','Graphs','Dynamic Programming'],
            resources:[{type:'youtube',label:'Striver A2Z',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[...CORE_DSA_ARRAYS.slice(0,8), ...CORE_GRAPHS.slice(0,4), ...CORE_DP.slice(0,4)]},
          { id:'linux_devops', label:'Linux Mastery', icon:'🐧', difficulty:'medium', estimatedHours:12,
            subtopics:['File system & permissions','Processes & signals','Networking (ss, netstat, tcpdump)','Bash scripting','Cron jobs','Systemd','Log management'],
            resources:[
              {type:'notes',label:'Linux Command Line',url:'https://linuxcommand.org/tlcl.php'},
            ], problems:[]},
        ]},
      { id:'p2', label:'Phase 2 — CI/CD & Containers', color:'#F59E0B', weeks:'4-8',
        topics:[
          { id:'cicd', label:'CI/CD Pipelines', icon:'🔄', difficulty:'hard', estimatedHours:14,
            subtopics:['Git & Git workflows (GitFlow, trunk-based)','GitHub Actions','Jenkins pipelines','Automated testing in CI','Artifact management','Blue-green & canary deployments','Rollback strategies'],
            resources:[
              {type:'youtube',label:'TechWorld with Nana — CI/CD',url:'https://www.youtube.com/watch?v=0CrKS69MBUA'},
              {type:'notes',label:'GitHub Actions Docs',url:'https://docs.github.com/en/actions'},
            ], problems:[]},
          { id:'containers_devops', label:'Docker & Kubernetes', icon:'🐳', difficulty:'hard', estimatedHours:18,
            subtopics:['Docker build optimization','Multi-stage builds','Container security','K8s deployments & rollouts','Service mesh (Istio basics)','Monitoring (Prometheus, Grafana)','Logging (ELK Stack)'],
            resources:[
              {type:'youtube',label:'TechWorld with Nana — Kubernetes',url:'https://www.youtube.com/watch?v=X48VuDVv0do'},
              {type:'notes',label:'Kubernetes Docs',url:'https://kubernetes.io/docs/'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — Cloud & IaC', color:'#60A5FA', weeks:'9-12',
        topics:[
          { id:'cloud_devops', label:'Cloud (AWS/GCP/Azure)', icon:'☁️', difficulty:'hard', estimatedHours:14,
            subtopics:['Cloud-native services','Serverless (Lambda, Cloud Functions)','Managed K8s (EKS, GKE, AKS)','Cloud storage & databases','Auto-scaling & load balancing','Cost management'],
            resources:[{type:'notes',label:'AWS Docs',url:'https://docs.aws.amazon.com/'}], problems:[]},
          { id:'iac_devops', label:'Infrastructure as Code', icon:'🏗️', difficulty:'hard', estimatedHours:10,
            subtopics:['Terraform complete workflow','State management & remote backends','Modules & workspaces','Ansible playbooks','Vault for secrets management','Policy as code (OPA)'],
            resources:[{type:'notes',label:'Terraform Docs',url:'https://www.terraform.io/docs/'}], problems:[]},
        ]},
      { id:'p4', label:'Phase 4 — SRE & Monitoring', color:'#A78BFA', weeks:'13-15',
        topics:[
          { id:'sre', label:'SRE & Observability', icon:'📊', difficulty:'hard', estimatedHours:10,
            subtopics:['SLOs, SLAs, SLIs, Error budgets','Prometheus & Grafana dashboards','Distributed tracing (Jaeger, Zipkin)','Log aggregation (ELK, Loki)','Incident management & postmortems','Chaos engineering basics'],
            resources:[
              {type:'notes',label:'Google SRE Book (free)',url:'https://sre.google/sre-book/table-of-contents/'},
            ], problems:[]},
        ]},
    ]
  },

  // ─────────────────────────────────────────────────────────────────
  // 11. MOBILE APP DEVELOPER
  // ─────────────────────────────────────────────────────────────────
  mobile_dev: {
    label: 'Mobile App Developer',
    phases:[
      { id:'p1', label:'Phase 1 — DSA Foundation', color:'#4ADE80', weeks:'1-3',
        topics:[
          { id:'dsa_mob', label:'Core DSA for Mobile Interviews', icon:'💻', difficulty:'medium', estimatedHours:12,
            subtopics:['Arrays & Strings','Hashing','Trees','DP basics','System Design basics'],
            resources:[{type:'youtube',label:'Striver A2Z',url:'https://www.youtube.com/watch?v=37E9ckMDdTk'}],
            problems:[
              lc('Two Sum','two-sum','Easy',true), lc('Valid Palindrome','valid-palindrome','Easy',true),
              lc('Group Anagrams','group-anagrams','Medium',true),
              lc('Valid Parentheses','valid-parentheses','Easy',true),
              lc('LRU Cache','lru-cache','Medium',true),
              lc('Maximum Depth of Binary Tree','maximum-depth-of-binary-tree','Easy',true),
              lc('Level Order Traversal','binary-tree-level-order-traversal','Medium',true),
              lc('Climbing Stairs','climbing-stairs','Easy',true), lc('House Robber','house-robber','Medium',true),
              lc('Coin Change','coin-change','Medium',true),
              lc('Number of Islands','number-of-islands','Medium',true),
              lc('Maximum Subarray','maximum-subarray','Medium',true),
              lc('Top K Frequent Elements','top-k-frequent-elements','Medium',true),
            ]},
        ]},
      { id:'p2', label:'Phase 2 — Mobile Development', color:'#F59E0B', weeks:'4-9',
        topics:[
          { id:'react_native', label:'React Native', icon:'📱', difficulty:'medium', estimatedHours:20,
            subtopics:['RN setup & Expo','Components (View, Text, Image, ScrollView)','StyleSheet & Flexbox in RN','Navigation (React Navigation v6)','State management (Zustand/Redux)','Native modules','Async Storage','Push notifications','Camera & media','App store deployment'],
            resources:[
              {type:'notes',label:'React Native Official Docs',url:'https://reactnative.dev/'},
              {type:'youtube',label:'William Candillon — React Native',url:'https://www.youtube.com/@wcandillon'},
              {type:'notes',label:'Expo Documentation',url:'https://docs.expo.dev/'},
            ], problems:[]},
          { id:'flutter', label:'Flutter (Alternative)', icon:'💙', difficulty:'medium', estimatedHours:18,
            subtopics:['Dart basics','Widgets (Stateless vs Stateful)','Flutter layouts','Navigation & routing','State management (Riverpod, Bloc)','Platform channels','Firebase integration'],
            resources:[
              {type:'notes',label:'Flutter Official Docs',url:'https://flutter.dev/docs'},
              {type:'youtube',label:'Net Ninja — Flutter Tutorial',url:'https://www.youtube.com/@NetNinja'},
            ], problems:[]},
        ]},
      { id:'p3', label:'Phase 3 — Backend & APIs', color:'#60A5FA', weeks:'10-12',
        topics:[
          { id:'api_mob', label:'Backend Integration & APIs', icon:'📡', difficulty:'medium', estimatedHours:10,
            subtopics:['REST API consumption','GraphQL with Apollo Client','Authentication (JWT, OAuth, biometrics)','Offline-first architecture','Real-time with WebSockets/Firebase','Image optimization & lazy loading'],
            resources:[
              {type:'notes',label:'Firebase Docs',url:'https://firebase.google.com/docs'},
            ], problems:[]},
          { id:'mobile_arch', label:'Mobile Architecture & Performance', icon:'🏗️', difficulty:'hard', estimatedHours:10,
            subtopics:['Clean Architecture for mobile','Repository pattern','MVVM/MVI patterns','Performance profiling','Memory management','Battery optimization','App size optimization','CI/CD for mobile (Fastlane)'],
            resources:[
              {type:'youtube',label:'Academind — App Architecture',url:'https://www.youtube.com/@academind'},
            ], problems:[]},
        ]},
    ]
  },
};
