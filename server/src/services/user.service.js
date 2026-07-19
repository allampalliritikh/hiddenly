const User = require("../models/user.model");
const notificationService = require("./notification.service");

const toggleFollowUser = async (
  currentUserId,
  targetUserId
) => {
  if (
    currentUserId.toString() ===
    targetUserId.toString()
  ) {
    throw new Error(
      "You cannot follow yourself."
    );
  }

  const currentUser =
    await User.findById(currentUserId);

  const targetUser =
    await User.findById(targetUserId);

  if (!currentUser || !targetUser) {
    throw new Error("User not found.");
  }

  const alreadyFollowing =
    currentUser.following.some(
      (id) =>
        id.toString() ===
        targetUserId.toString()
    );

  if (alreadyFollowing) {
    currentUser.following =
      currentUser.following.filter(
        (id) =>
          id.toString() !==
          targetUserId.toString()
      );

    targetUser.followers =
      targetUser.followers.filter(
        (id) =>
          id.toString() !==
          currentUserId.toString()
      );
  } else {
    currentUser.following.push(
      targetUserId
    );

    targetUser.followers.push(
      currentUserId
    );

    await notificationService.createNotification(
      {
        recipient: targetUserId,
        sender: currentUserId,
        type: "follow",
      }
    );
  }

  currentUser.followingCount =
    currentUser.following.length;

  targetUser.followersCount =
    targetUser.followers.length;

  await currentUser.save();
  await targetUser.save();

  return {
    isFollowing: !alreadyFollowing,
    followersCount:
      targetUser.followersCount,
    followingCount:
      currentUser.followingCount,
  };
};

module.exports = {
  toggleFollowUser,
};