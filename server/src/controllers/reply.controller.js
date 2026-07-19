const replyService = require("../services/reply.service");

const createReply = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { text, parentReply } = req.body;

    const reply = await replyService.createReply(
      commentId,
      req.user._id,
      text,
      parentReply
    );

    return res.status(201).json({
      success: true,
      message: "Reply added successfully.",
      data: reply,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getReplies = async (req, res) => {
  try {
    const replies = await replyService.getReplies(
      req.params.commentId
    );

    return res.status(200).json({
      success: true,
      data: replies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const toggleLikeReply = async (req, res) => {
  try {
    const result =
      await replyService.toggleLikeReply(
        req.params.replyId,
        req.user._id
      );

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteReply = async (req, res) => {
  try {
    await replyService.deleteReply(
      req.params.replyId,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Reply deleted successfully.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createReply,
  getReplies,
  toggleLikeReply,
  deleteReply,
};