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
    currentUser.following.push(targetUserId);

    targetUser.followers.push(currentUserId);

    await notificationService.createNotification({
      recipient: targetUserId,
      sender: currentUserId,
      type: "follow",
    });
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

const getFollowers = async (
  username,
  currentUserId
) => {
  const user = await User.findOne({
    username,
  }).populate(
    "followers",
    "fullName username avatar bio"
  );

  if (!user) {
    throw new Error("User not found.");
  }

  let currentUserFollowing = [];

  if (currentUserId) {
    const currentUser =
      await User.findById(
        currentUserId
      ).select("following");

    currentUserFollowing =
      currentUser?.following.map((id) =>
        id.toString()
      ) || [];
  }

  return user.followers.map((follower) => ({
    _id: follower._id,
    fullName: follower.fullName,
    username: follower.username,
    avatar: follower.avatar,
    bio: follower.bio,
    isFollowing:
      currentUserFollowing.includes(
        follower._id.toString()
      ),
    isSelf: currentUserId
      ? follower._id.toString() ===
        currentUserId.toString()
      : false,
  }));
};

const getFollowing = async (
  username,
  currentUserId
) => {
  const user = await User.findOne({
    username,
  }).populate(
    "following",
    "fullName username avatar bio"
  );

  if (!user) {
    throw new Error("User not found.");
  }

  let currentUserFollowing = [];

  if (currentUserId) {
    const currentUser =
      await User.findById(
        currentUserId
      ).select("following");

    currentUserFollowing =
      currentUser?.following.map((id) =>
        id.toString()
      ) || [];
  }

  return user.following.map(
    (followedUser) => ({
      _id: followedUser._id,
      fullName: followedUser.fullName,
      username: followedUser.username,
      avatar: followedUser.avatar,
      bio: followedUser.bio,
      isFollowing:
        currentUserFollowing.includes(
          followedUser._id.toString()
        ),
      isSelf: currentUserId
        ? followedUser._id.toString() ===
          currentUserId.toString()
        : false,
    })
  );
};

const updateProfile = async (
  userId,
  data
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  const {
    fullName,
    username,
    bio,
    city,
    website,
    instagram,
    interests,
    avatar,
  } = data;

  if (
    username &&
    username !== user.username
  ) {
    const exists =
      await User.findOne({ username });

    if (exists) {
      throw new Error(
        "Username already taken"
      );
    }

    user.username = username;
  }

  if (fullName !== undefined)
    user.fullName = fullName;

  if (bio !== undefined)
    user.bio = bio;

  if (city !== undefined)
    user.city = city;

  if (website !== undefined)
    user.website = website;

  if (instagram !== undefined)
    user.instagram = instagram;

  if (avatar !== undefined)
    user.avatar = avatar;

  if (interests !== undefined)
    user.interests = interests;

  await user.save();

 const updatedUser = user.toObject();
delete updatedUser.password;

return updatedUser;
};

module.exports = {
  toggleFollowUser,
  updateProfile,
  getFollowers,
  getFollowing,
};