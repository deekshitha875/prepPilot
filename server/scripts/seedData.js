require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Problem = require('../models/Problem');
const User = require('../models/User');

const SEED_EMAIL = process.env.SEED_EMAIL || 'vu.241fao4797@gmail.com';

const sampleProblems = [
  // Arrays
  { title:'Two Sum', platform:'leetcode', url:'https://leetcode.com/problems/two-sum/', difficulty:'Easy', topics:['Arrays','Hashing'], status:'solved', timeTaken:12, hintsUsed:0, solvedWithoutHelp:true, daysAgo:1 },
  { title:'Best Time to Buy and Sell Stock', platform:'leetcode', url:'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', difficulty:'Easy', topics:['Arrays'], status:'solved', timeTaken:10, hintsUsed:0, solvedWithoutHelp:true, daysAgo:2 },
  { title:'Maximum Subarray', platform:'leetcode', url:'https://leetcode.com/problems/maximum-subarray/', difficulty:'Medium', topics:['Arrays','Dynamic Programming'], status:'solved', timeTaken:25, hintsUsed:0, solvedWithoutHelp:true, daysAgo:3 },
  { title:'Product of Array Except Self', platform:'leetcode', url:'https://leetcode.com/problems/product-of-array-except-self/', difficulty:'Medium', topics:['Arrays'], status:'solved', timeTaken:30, hintsUsed:1, solvedWithoutHelp:false, daysAgo:4 },
  { title:'Merge Intervals', platform:'leetcode', url:'https://leetcode.com/problems/merge-intervals/', difficulty:'Medium', topics:['Arrays','Sorting'], status:'solved', timeTaken:28, hintsUsed:0, solvedWithoutHelp:true, daysAgo:5 },
  { title:'3Sum', platform:'leetcode', url:'https://leetcode.com/problems/3sum/', difficulty:'Medium', topics:['Arrays','Two Pointers'], status:'solved', timeTaken:35, hintsUsed:1, solvedWithoutHelp:false, daysAgo:6 },
  { title:'Trapping Rain Water', platform:'leetcode', url:'https://leetcode.com/problems/trapping-rain-water/', difficulty:'Hard', topics:['Arrays','Two Pointers'], status:'solved', timeTaken:50, hintsUsed:2, solvedWithoutHelp:false, daysAgo:7 },
  { title:'Container With Most Water', platform:'leetcode', url:'https://leetcode.com/problems/container-with-most-water/', difficulty:'Medium', topics:['Arrays','Two Pointers'], status:'solved', timeTaken:20, hintsUsed:0, solvedWithoutHelp:true, daysAgo:8 },
  { title:'Find the Duplicate Number', platform:'leetcode', url:'https://leetcode.com/problems/find-the-duplicate-number/', difficulty:'Medium', topics:['Arrays'], status:'solved', timeTaken:22, hintsUsed:0, solvedWithoutHelp:true, daysAgo:9 },
  { title:'Missing Number', platform:'leetcode', url:'https://leetcode.com/problems/missing-number/', difficulty:'Easy', topics:['Arrays','Bit Manipulation'], status:'solved', timeTaken:8, hintsUsed:0, solvedWithoutHelp:true, daysAgo:10 },

  // Strings
  { title:'Valid Anagram', platform:'leetcode', url:'https://leetcode.com/problems/valid-anagram/', difficulty:'Easy', topics:['Strings','Hashing'], status:'solved', timeTaken:8, hintsUsed:0, solvedWithoutHelp:true, daysAgo:3 },
  { title:'Valid Palindrome', platform:'leetcode', url:'https://leetcode.com/problems/valid-palindrome/', difficulty:'Easy', topics:['Strings','Two Pointers'], status:'solved', timeTaken:10, hintsUsed:0, solvedWithoutHelp:true, daysAgo:5 },
  { title:'Longest Substring Without Repeating Characters', platform:'leetcode', url:'https://leetcode.com/problems/longest-substring-without-repeating-characters/', difficulty:'Medium', topics:['Strings','Sliding Window'], status:'solved', timeTaken:25, hintsUsed:0, solvedWithoutHelp:true, daysAgo:7 },
  { title:'Group Anagrams', platform:'leetcode', url:'https://leetcode.com/problems/group-anagrams/', difficulty:'Medium', topics:['Strings','Hashing'], status:'solved', timeTaken:22, hintsUsed:0, solvedWithoutHelp:true, daysAgo:11 },
  { title:'Valid Parentheses', platform:'leetcode', url:'https://leetcode.com/problems/valid-parentheses/', difficulty:'Easy', topics:['Strings','Stack'], status:'solved', timeTaken:12, hintsUsed:0, solvedWithoutHelp:true, daysAgo:12 },

  // Linked List
  { title:'Reverse Linked List', platform:'leetcode', url:'https://leetcode.com/problems/reverse-linked-list/', difficulty:'Easy', topics:['Linked List'], status:'solved', timeTaken:15, hintsUsed:0, solvedWithoutHelp:true, daysAgo:2 },
  { title:'Merge Two Sorted Lists', platform:'leetcode', url:'https://leetcode.com/problems/merge-two-sorted-lists/', difficulty:'Easy', topics:['Linked List'], status:'solved', timeTaken:18, hintsUsed:0, solvedWithoutHelp:true, daysAgo:4 },
  { title:'Linked List Cycle', platform:'leetcode', url:'https://leetcode.com/problems/linked-list-cycle/', difficulty:'Easy', topics:['Linked List'], status:'solved', timeTaken:12, hintsUsed:0, solvedWithoutHelp:true, daysAgo:6 },
  { title:'LRU Cache', platform:'leetcode', url:'https://leetcode.com/problems/lru-cache/', difficulty:'Medium', topics:['Linked List','Hashing'], status:'attempted', timeTaken:60, hintsUsed:3, solvedWithoutHelp:false, daysAgo:8 },

  // Trees
  { title:'Maximum Depth of Binary Tree', platform:'leetcode', url:'https://leetcode.com/problems/maximum-depth-of-binary-tree/', difficulty:'Easy', topics:['Trees'], status:'solved', timeTaken:10, hintsUsed:0, solvedWithoutHelp:true, daysAgo:1 },
  { title:'Invert Binary Tree', platform:'leetcode', url:'https://leetcode.com/problems/invert-binary-tree/', difficulty:'Easy', topics:['Trees'], status:'solved', timeTaken:8, hintsUsed:0, solvedWithoutHelp:true, daysAgo:3 },
  { title:'Binary Tree Level Order Traversal', platform:'leetcode', url:'https://leetcode.com/problems/binary-tree-level-order-traversal/', difficulty:'Medium', topics:['Trees'], status:'solved', timeTaken:20, hintsUsed:0, solvedWithoutHelp:true, daysAgo:5 },
  { title:'Validate BST', platform:'leetcode', url:'https://leetcode.com/problems/validate-binary-search-tree/', difficulty:'Medium', topics:['Trees','BST'], status:'solved', timeTaken:25, hintsUsed:1, solvedWithoutHelp:false, daysAgo:9 },
  { title:'Lowest Common Ancestor', platform:'leetcode', url:'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/', difficulty:'Medium', topics:['Trees'], status:'attempted', timeTaken:40, hintsUsed:2, solvedWithoutHelp:false, daysAgo:10 },

  // Dynamic Programming
  { title:'Climbing Stairs', platform:'leetcode', url:'https://leetcode.com/problems/climbing-stairs/', difficulty:'Easy', topics:['Dynamic Programming'], status:'solved', timeTaken:10, hintsUsed:0, solvedWithoutHelp:true, daysAgo:2 },
  { title:'House Robber', platform:'leetcode', url:'https://leetcode.com/problems/house-robber/', difficulty:'Medium', topics:['Dynamic Programming'], status:'solved', timeTaken:20, hintsUsed:0, solvedWithoutHelp:true, daysAgo:4 },
  { title:'Coin Change', platform:'leetcode', url:'https://leetcode.com/problems/coin-change/', difficulty:'Medium', topics:['Dynamic Programming'], status:'solved', timeTaken:30, hintsUsed:1, solvedWithoutHelp:false, daysAgo:13 },

  // Graphs
  { title:'Number of Islands', platform:'leetcode', url:'https://leetcode.com/problems/number-of-islands/', difficulty:'Medium', topics:['Graphs'], status:'solved', timeTaken:25, hintsUsed:0, solvedWithoutHelp:true, daysAgo:6 },
  { title:'Course Schedule', platform:'leetcode', url:'https://leetcode.com/problems/course-schedule/', difficulty:'Medium', topics:['Graphs'], status:'attempted', timeTaken:45, hintsUsed:2, solvedWithoutHelp:false, daysAgo:8 },

  // GFG
  { title:'0/1 Knapsack', platform:'gfg', url:'https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1', difficulty:'Medium', topics:['Dynamic Programming'], status:'solved', timeTaken:35, hintsUsed:1, solvedWithoutHelp:false, daysAgo:14 },
  { title:'Detect Loop in Linked List', platform:'gfg', url:'https://www.geeksforgeeks.org/problems/detect-loop-in-linked-list/1', difficulty:'Easy', topics:['Linked List'], status:'solved', timeTaken:15, hintsUsed:0, solvedWithoutHelp:true, daysAgo:15 },

  // Binary Search
  { title:'Binary Search', platform:'leetcode', url:'https://leetcode.com/problems/binary-search/', difficulty:'Easy', topics:['Binary Search'], status:'solved', timeTaken:8, hintsUsed:0, solvedWithoutHelp:true, daysAgo:16 },
  { title:'Search in Rotated Sorted Array', platform:'leetcode', url:'https://leetcode.com/problems/search-in-rotated-sorted-array/', difficulty:'Medium', topics:['Binary Search'], status:'solved', timeTaken:30, hintsUsed:1, solvedWithoutHelp:false, daysAgo:17 },

  // Stack
  { title:'Min Stack', platform:'leetcode', url:'https://leetcode.com/problems/min-stack/', difficulty:'Medium', topics:['Stack'], status:'solved', timeTaken:18, hintsUsed:0, solvedWithoutHelp:true, daysAgo:11 },
  { title:'Daily Temperatures', platform:'leetcode', url:'https://leetcode.com/problems/daily-temperatures/', difficulty:'Medium', topics:['Stack'], status:'attempted', timeTaken:35, hintsUsed:2, solvedWithoutHelp:false, daysAgo:12 },

  // Heap
  { title:'Kth Largest Element in Array', platform:'leetcode', url:'https://leetcode.com/problems/kth-largest-element-in-an-array/', difficulty:'Medium', topics:['Heap'], status:'solved', timeTaken:22, hintsUsed:0, solvedWithoutHelp:true, daysAgo:18 },
  { title:'Top K Frequent Elements', platform:'leetcode', url:'https://leetcode.com/problems/top-k-frequent-elements/', difficulty:'Medium', topics:['Heap','Hashing'], status:'solved', timeTaken:20, hintsUsed:0, solvedWithoutHelp:true, daysAgo:19 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    const user = await User.findOne({ email: SEED_EMAIL });
    if (!user) {
      console.log(`❌ User not found: ${SEED_EMAIL}`);
      process.exit(1);
    }

    console.log(`✅ Found user: ${user.name}`);

    // Remove existing seed data to avoid duplicates
    const deleted = await Problem.deleteMany({ user: user._id });
    console.log(`🗑️  Cleared ${deleted.deletedCount} existing problems`);

    // Create problems with proper dates
    const problems = sampleProblems.map(p => {
      const solvedAt = new Date();
      solvedAt.setDate(solvedAt.getDate() - p.daysAgo);
      const { nextRevisionDate } = require('../services/intelligenceEngine').calculateNextRevision({
        difficulty: p.difficulty, hintsUsed: p.hintsUsed || 0,
        revisionCount: 0, revisionEase: 2.5,
      });
      return {
        user: user._id, title: p.title, platform: p.platform, url: p.url,
        difficulty: p.difficulty, topics: p.topics, status: p.status,
        timeTaken: p.timeTaken, hintsUsed: p.hintsUsed || 0,
        solvedWithoutHelp: p.solvedWithoutHelp !== false,
        solvedAt, needsRevision: true, nextRevisionDate, revisionEase: 2.5,
        attemptsCount: 1,
      };
    });

    await Problem.insertMany(problems);
    console.log(`✅ Inserted ${problems.length} problems`);

    // Update user streak
    await User.findByIdAndUpdate(user._id, {
      currentStreak: 5,
      longestStreak: 12,
      lastActiveDate: new Date(),
      dailyGoal: 3,
      weeklyGoal: 15,
    });
    console.log('✅ Updated user streak: current=5, longest=12');

    console.log('\n🎉 Seed complete! Refresh your dashboard.');
    process.exit(0);
  } catch (e) {
    console.error('❌ Seed failed:', e.message);
    process.exit(1);
  }
}

seed();
