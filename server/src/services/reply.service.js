const Reply = require("../models/reply.model");
const Comment = require("../models/comment.model");
const notificationService = require("./notification.service");

const createReply = async (
  commentId,
  userId,
  text,
  parentReply = null
) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  const reply = await Reply.create({
    comment: commentId,
    user: userId,
    text,
    parentReply,
  });

  if (parentReply) {
    const parent = await Reply.findById(parentReply);

    if (parent) {
      await notificationService.createNotification({
        recipient: parent.user,
        sender: userId,
        type: "comment_reply",
        comment: commentId,
      });
    }
  } else {
    await notificationService.createNotification({
      recipient: comment.user,
      sender: userId,
      type: "comment_reply",
      comment: commentId,
    });
  }

  return await reply.populate(
    "user",
    "fullName username avatar"
  );
};

const getReplies = async (commentId) => {
  return await Reply.find({
    comment: commentId,
  })
    .populate(
      "user",
      "fullName username avatar"
    )
    .sort({ createdAt: 1 });
};

const toggleLikeReply = async (
  replyId,
  userId
) => {
  const reply = await Reply.findById(replyId);

  if (!reply) {
    throw new Error("Reply not found");
  }

  const liked = reply.likedBy.some(
    (id) =>
      id.toString() ===
      userId.toString()
  );

  if (liked) {
    reply.likedBy =
      reply.likedBy.filter(
        (id) =>
          id.toString() !==
          userId.toString()
      );
  } else {
    reply.likedBy.push(userId);
  }

  await reply.save();

  return {
    likes: reply.likedBy.length,
    isLiked: !liked,
  };
};

const deleteReply = async (
  replyId,
  userId
) => {
  const reply = await Reply.findById(replyId);

  if (!reply) {
    throw new Error("Reply not found");
  }

  if (
    reply.user.toString() !==
    userId.toString()
  ) {
    throw new Error(
      "Not authorized."
    );
  }

  await reply.deleteOne();

  return true;
};

module.exports = {
  createReply,
  getReplies,
  toggleLikeReply,
  deleteReply,
};