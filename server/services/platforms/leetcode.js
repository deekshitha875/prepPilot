const axios = require('axios');

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';

/**
 * Fetch LeetCode user stats via their public GraphQL API
 */
async function fetchLeetCodeStats(username) {
  try {
    const query = `
      query userPublicProfile($username: String!) {
        matchedUser(username: $username) {
          username
          submitStats: submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
          }
          profile {
            ranking
          }
        }
      }
    `;

    const { data } = await axios.post(LEETCODE_GRAPHQL, {
      query,
      variables: { username },
    }, {
      headers: { 'Content-Type': 'application/json', 'Referer': 'https://leetcode.com' },
      timeout: 10000,
    });

    if (!data.data?.matchedUser) {
      return { success: false, message: 'LeetCode user not found' };
    }

    const stats = data.data.matchedUser.submitStats.acSubmissionNum;
    const result = {
      username,
      platform: 'leetcode',
      totalSolved: stats.find(s => s.difficulty === 'All')?.count || 0,
      easy:   stats.find(s => s.difficulty === 'Easy')?.count   || 0,
      medium: stats.find(s => s.difficulty === 'Medium')?.count || 0,
      hard:   stats.find(s => s.difficulty === 'Hard')?.count   || 0,
      ranking: data.data.matchedUser.profile?.ranking || 0,
    };

    return { success: true, data: result };
  } catch (error) {
    return { success: false, message: `LeetCode fetch failed: ${error.message}` };
  }
}

/**
 * Fetch recent LeetCode accepted submissions with difficulty
 */
async function fetchLeetCodeSubmissions(username, limit = 50) {
  try {
    // First get accepted submissions
    const submissionsQuery = `
      query recentAcSubmissions($username: String!, $limit: Int!) {
        recentAcSubmissionList(username: $username, limit: $limit) {
          id
          title
          titleSlug
          timestamp
          lang
        }
      }
    `;

    const { data } = await axios.post(LEETCODE_GRAPHQL, {
      query: submissionsQuery,
      variables: { username, limit },
    }, {
      headers: { 'Content-Type': 'application/json', 'Referer': 'https://leetcode.com' },
      timeout: 15000,
    });

    const submissions = data.data?.recentAcSubmissionList || [];

    // Get difficulty for each problem using problemsetQuestionList
    const slugs = [...new Set(submissions.map(s => s.titleSlug))];
    const difficultyMap = {};

    // Fetch difficulties in batch
    try {
      const diffQuery = `
        query problemDifficulty($slugs: [String!]!) {
          problems: problemsetQuestionList(
            categorySlug: ""
            limit: ${slugs.length}
            skip: 0
            filters: {}
          ) {
            questions {
              titleSlug
              difficulty
            }
          }
        }
      `;
      // Fallback: use individual problem queries if batch fails
      for (const slug of slugs.slice(0, 20)) {
        try {
          const pq = `query { question(titleSlug: "${slug}") { difficulty } }`;
          const pr = await axios.post(LEETCODE_GRAPHQL, { query: pq }, {
            headers: { 'Content-Type': 'application/json', 'Referer': 'https://leetcode.com' },
            timeout: 5000,
          });
          if (pr.data?.data?.question?.difficulty) {
            difficultyMap[slug] = pr.data.data.question.difficulty;
          }
        } catch {}
      }
    } catch {}

    return {
      success: true,
      data: submissions.map(s => ({
        title: s.title,
        slug: s.titleSlug,
        timestamp: new Date(parseInt(s.timestamp) * 1000),
        language: s.lang,
        platform: 'leetcode',
        difficulty: difficultyMap[s.titleSlug] || null, // null = unknown, will be resolved
        url: `https://leetcode.com/problems/${s.titleSlug}/`,
      })),
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

module.exports = { fetchLeetCodeStats, fetchLeetCodeSubmissions };
