const express = require("express");

const {
  getLeaderboard,
} = require("../controllers/gamification.controller");

const router = express.Router();

router.get("/leaderboard", getLeaderboard);

module.exports = router;