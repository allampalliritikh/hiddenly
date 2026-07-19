const commentService = require("../services/comment.service");

// Create Comment
const createComment = async (req, res) => {
  try {
    const comment =
      await commentService.createComment(
        req.params.experienceId,
        req.user._id,
        req.body.text
      );

    return res.status(201).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Comments
const getCommentsByExperience = async (
  req,
  res
) => {
  try {
    const comments =
      await commentService.getCommentsByExperience(
        req.params.experienceId
      );

    return res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Comment
const deleteComment = async (req, res) => {
  try {
    await commentService.deleteComment(
      req.params.commentId,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createComment,
  getCommentsByExperience,
  deleteComment,
};