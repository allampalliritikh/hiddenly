const User = require("../models/user.model");
const Place = require("../models/place.model");
const Experience = require("../models/experience.model");
const Report = require("../models/report.model");
const Comment = require("../models/comment.model");
const Reply = require("../models/reply.model");

// ================= DASHBOARD =================

const getDashboardStats = async () => {
  const [
    totalUsers,
    totalPlaces,
    totalExperiences,
    pendingReports,
    bannedUsers,
    newUsersLast7Days,
    newPlacesLast7Days,
  ] = await Promise.all([
    User.countDocuments(),
    Place.countDocuments(),
    Experience.countDocuments(),
    Report.countDocuments({ status: "pending" }),
    User.countDocuments({ isBanned: true }),
    User.countDocuments({
      createdAt: {
        $gte: new Date(
          Date.now() - 7 * 24 * 60 * 60 * 1000
        ),
      },
    }),
    Place.countDocuments({
      createdAt: {
        $gte: new Date(
          Date.now() - 7 * 24 * 60 * 60 * 1000
        ),
      },
    }),
  ]);

  return {
    totalUsers,
    totalPlaces,
    totalExperiences,
    pendingReports,
    bannedUsers,
    newUsersLast7Days,
    newPlacesLast7Days,
  };
};

// ================= USERS =================

const getUsers = async (query, page = 1, limit = 15) => {
  const filter = {};

  if (query) {
    filter.$or = [
      { fullName: { $regex: query, $options: "i" } },
      { username: { $regex: query, $options: "i" } },
      { email: { $regex: query, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(filter),
  ]);

  return {
    users,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
};

const toggleBanUser = async (userId, actingAdminId) => {
  if (userId.toString() === actingAdminId.toString()) {
    throw new Error("You cannot ban your own account.");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found.");
  }

  if (user.role === "admin") {
    throw new Error("You cannot ban another admin.");
  }

  user.isBanned = !user.isBanned;

  await user.save();

  return { isBanned: user.isBanned };
};

const setUserRole = async (
  userId,
  role,
  actingAdminId
) => {
  if (userId.toString() === actingAdminId.toString()) {
    throw new Error(
      "You cannot change your own role."
    );
  }

  if (!["user", "admin"].includes(role)) {
    throw new Error("Invalid role.");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found.");
  }

  user.role = role;

  await user.save();

  return { role: user.role };
};

// ================= PLACES =================

const getPlaces = async (query, page = 1, limit = 15) => {
  const filter = {};

  if (query) {
    filter.$or = [
      { name: { $regex: query, $options: "i" } },
      { city: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;

  const [places, total] = await Promise.all([
    Place.find(filter)
      .populate("createdBy", "fullName username")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Place.countDocuments(filter),
  ]);

  return {
    places,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
};

const adminDeletePlace = async (placeId) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found.");
  }

  // Cascade: also clean up experiences tied to this place
  await Experience.deleteMany({ place: placeId });

  await place.deleteOne();

  return { deleted: true };
};

const toggleVerifyPlace = async (placeId) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found.");
  }

  place.isVerified = !place.isVerified;

  await place.save();

  return { isVerified: place.isVerified };
};

// ================= EXPERIENCES =================

const getExperiences = async (
  query,
  page = 1,
  limit = 15
) => {
  const filter = {};

  if (query) {
    filter.$or = [
      { title: { $regex: query, $options: "i" } },
      { story: { $regex: query, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;

  const [experiences, total] = await Promise.all([
    Experience.find(filter)
      .populate("user", "fullName username")
      .populate("place", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Experience.countDocuments(filter),
  ]);

  return {
    experiences,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
};

const adminDeleteExperience = async (experienceId) => {
  const experience = await Experience.findById(
    experienceId
  );

  if (!experience) {
    throw new Error("Experience not found.");
  }

  // Cascade: clean up comments/replies tied to it
  const comments = await Comment.find({
    experience: experienceId,
  }).select("_id");

  const commentIds = comments.map((c) => c._id);

  await Reply.deleteMany({
    comment: { $in: commentIds },
  });

  await Comment.deleteMany({ experience: experienceId });

  await experience.deleteOne();

  return { deleted: true };
};

module.exports = {
  getDashboardStats,
  getUsers,
  toggleBanUser,
  setUserRole,
  getPlaces,
  adminDeletePlace,
  toggleVerifyPlace,
  getExperiences,
  adminDeleteExperience,
};