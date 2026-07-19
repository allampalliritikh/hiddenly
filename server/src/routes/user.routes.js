const express = require("express");

const {
  getUserProfile,
  toggleFollowUser,
} = require("../controllers/user.controller");

const protect = require("../middleware/auth.middleware");
const optionalAuth = require("../middleware/optionalAuth.middleware");

const router = express.Router();

// Follow / Unfollow
router.post(
  "/follow/:userId",
  protect,
  toggleFollowUser
);

// Get Profile
router.get(
  "/:username",
  optionalAuth,
  getUserProfile
);

module.exports = router;