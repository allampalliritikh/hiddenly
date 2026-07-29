const gamificationService = require("../services/gamification.service");

const getLeaderboard = async (req, res) => {
  try {
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit) || 20)
    );

    const leaderboard =
      await gamificationService.getLeaderboard(limit);

    return res.status(200).json({
      success: true,
      data: leaderboard,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getLeaderboard };