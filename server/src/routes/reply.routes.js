const express = require("express");

const protect = require("../middleware/auth.middleware");

const {
  createReply,
  getReplies,
  toggleLikeReply,
  deleteReply,
} = require("../controllers/reply.controller");

const router = express.Router();

// Get all replies for a comment
router.get(
  "/:commentId",
  getReplies
);

// Create reply
router.post(
  "/:commentId",
  protect,
  createReply
);

// Like / Unlike reply
router.patch(
  "/like/:replyId",
  protect,
  toggleLikeReply
);

// Delete reply
router.delete(
  "/:replyId",
  protect,
  deleteReply
);

module.exports = router;