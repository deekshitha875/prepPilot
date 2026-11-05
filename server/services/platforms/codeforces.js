const axios = require('axios');

const CF_API = 'https://codeforces.com/api';

/**
 * Fetch Codeforces user info (official free API)
 */
async function fetchCodeforcesStats(handle) {
  try {
    const { data } = await axios.get(`${CF_API}/user.info?handles=${handle}`, { timeout: 10000 });

    if (data.status !== 'OK') {
      return { success: false, message: 'Codeforces user not found' };
    }

    const user = data.result[0];
    return {
      success: true,
      data: {
        username: handle,
        platform: 'codeforces',
        rating: user.rating || 0,
        maxRating: user.maxRating || 0,
        rank: user.rank || 'unrated',
        maxRank: user.maxRank || 'unrated',
        contribution: user.contribution || 0,
        friendOfCount: user.friendOfCount || 0,
        avatar: user.avatar,
      },
    };
  } catch (error) {
    return { success: false, message: `Codeforces fetch failed: ${error.message}` };
  }
}

/**
 * Fetch Codeforces accepted submissions
 */
async function fetchCodeforcesSubmissions(handle, count = 50) {
  try {
    const { data } = await axios.get(
      `${CF_API}/user.status?handle=${handle}&from=1&count=${count}`,
      { timeout: 15000 }
    );

    if (data.status !== 'OK') {
      return { success: false, message: 'Failed to fetch submissions' };
    }

    const accepted = data.result.filter(s => s.verdict === 'OK');

    return {
      success: true,
      data: accepted.map(s => ({
        title: s.problem.name,
        platform: 'codeforces',
        difficulty: mapCFRating(s.problem.rating),
        topics: s.problem.tags || [],
        timestamp: new Date(s.creationTimeSeconds * 1000),
        contestId: s.contestId,
        url: `https://codeforces.com/contest/${s.contestId}/problem/${s.problem.index}`,
      })),
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

/**
 * Map Codeforces problem rating to difficulty label
 */
function mapCFRating(rating) {
  if (!rating) return 'Medium';
  if (rating <= 1200) return 'Easy';
  if (rating <= 1800) return 'Medium';
  return 'Hard';
}

/**
 * Fetch Codeforces contest history
 */
async function fetchCodeforcesContests(handle) {
  try {
    const { data } = await axios.get(
      `${CF_API}/user.rating?handle=${handle}`,
      { timeout: 10000 }
    );

    if (data.status !== 'OK') return { success: false, message: 'Failed to fetch contests' };

    return {
      success: true,
      data: data.result.map(c => ({
        contestName: c.contestName,
        rank: c.rank,
        ratingChange: c.newRating - c.oldRating,
        newRating: c.newRating,
        date: new Date(c.ratingUpdateTimeSeconds * 1000),
      })),
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

module.exports = { fetchCodeforcesStats, fetchCodeforcesSubmissions, fetchCodeforcesContests };
