const express = require("express");

const {
  createComment,
  getCommentsByExperience,
  deleteComment,
} = require("../controllers/comment.controller");

const protect = require("../middleware/auth.middleware");

const router = express.Router();

// Create Comment
router.post(
  "/:experienceId",
  protect,
  createComment
);

// Get Comments of an Experience
router.get(
  "/:experienceId",
  getCommentsByExperience
);

// Delete Comment
router.delete(
  "/delete/:commentId",
  protect,
  deleteComment
);

module.exports = router;