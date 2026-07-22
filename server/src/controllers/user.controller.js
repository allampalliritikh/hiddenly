const User = require("../models/user.model");
const Place = require("../models/place.model");
const Experience = require("../models/experience.model");
const userService = require("../services/user.service");

// ================= GET PROFILE =================

const getUserProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username })
      .select("-password")
      .populate("followers", "_id")
      .populate("following", "_id");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const places = await Place.find({
      createdBy: user._id,
    }).sort({ createdAt: -1 });

    const experiences = await Experience.find({
      user: user._id,
    })
      .populate("place", "name slug images")
      .sort({ createdAt: -1 });

    let isFollowing = false;

    if (req.user) {
      isFollowing = user.followers.some(
        (follower) =>
          follower._id.toString() ===
          req.user._id.toString()
      );
    }

    return res.status(200).json({
      success: true,
      data: {
        user,
        totalPlaces: places.length,
        totalExperiences: experiences.length,

        followersCount: user.followers.length,
        followingCount: user.following.length,

        isFollowing,

        places,
        experiences,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= FOLLOW =================

const toggleFollowUser = async (req, res) => {
  try {
    const result =
      await userService.toggleFollowUser(
        req.user._id,
        req.params.userId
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

// ================= FOLLOWERS LIST =================

const getFollowers = async (req, res) => {
  try {
    const followers =
      await userService.getFollowers(
        req.params.username,
        req.user?._id
      );

    return res.status(200).json({
      success: true,
      data: followers,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= FOLLOWING LIST =================

const getFollowing = async (req, res) => {
  try {
    const following =
      await userService.getFollowing(
        req.params.username,
        req.user?._id
      );

    return res.status(200).json({
      success: true,
      data: following,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= UPDATE PROFILE =================

const updateProfile = async (req, res) => {
  try {
    const updatedUser =
      await userService.updateProfile(
        req.user._id,
        req.body
      );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getUserProfile,
  toggleFollowUser,
  updateProfile,
  getFollowers,
  getFollowing,
};