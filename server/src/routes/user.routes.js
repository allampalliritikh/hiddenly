const express = require("express");

const {
  getUserProfile,
  toggleFollowUser,
  updateProfile,
  getFollowers,
  getFollowing,
} = require("../controllers/user.controller");

const protect = require("../middleware/auth.middleware");
const optionalAuth = require("../middleware/optionalAuth.middleware");

const router = express.Router();

// Update Profile
router.put(
  "/profile",
  protect,
  updateProfile
);

// Follow / Unfollow
router.post(
  "/follow/:userId",
  protect,
  toggleFollowUser
);

// Followers List
router.get(
  "/:username/followers",
  optionalAuth,
  getFollowers
);

// Following List
router.get(
  "/:username/following",
  optionalAuth,
  getFollowing
);

// Get Profile
router.get(
  "/:username",
  optionalAuth,
  getUserProfile
);

module.exports = router;