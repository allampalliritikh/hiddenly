const Comment = require("../models/comment.model");
const Experience = require("../models/experience.model");
const notificationService = require("./notification.service");

const createComment = async (
  experienceId,
  userId,
  text
) => {
  const comment = await Comment.create({
    experience: experienceId,
    user: userId,
    text,
  });

  const experience =
    await Experience.findById(experienceId);

  if (experience) {
    await notificationService.createNotification({
      recipient: experience.user,
      sender: userId,
      type: "experience_comment",
      experience: experience._id,
      comment: comment._id,
    });
  }

  return comment;
};

const getCommentsByExperience = async (
  experienceId
) => {
  return await Comment.find({
    experience: experienceId,
  })
    .populate(
      "user",
      "fullName username avatar"
    )
    .sort({ createdAt: -1 });
};

const deleteComment = async (
  commentId,
  userId
) => {
  const comment =
    await Comment.findById(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  if (
    comment.user.toString() !==
    userId.toString()
  ) {
    throw new Error(
      "Not authorized to delete this comment"
    );
  }

  await comment.deleteOne();

  return true;
};

module.exports = {
  createComment,
  getCommentsByExperience,
  deleteComment,
};