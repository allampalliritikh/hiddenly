const User = require("../models/user.model");
const Place = require("../models/place.model");
const Experience = require("../models/experience.model");

const XP_REWARDS = {
  REGISTER: 10,
  CREATE_PLACE: 20,
  CREATE_EXPERIENCE: 15,
  RECEIVE_PLACE_LIKE: 2,
  RECEIVE_EXPERIENCE_LIKE: 2,
  CREATE_COMMENT: 3,
  CREATE_REPLY: 2,
};

// Linear leveling: 100 XP per level. Simple, predictable,
// easy to reason about for both users and future tuning.
const XP_PER_LEVEL = 100;

const getLevelFromXp = (xp) =>
  Math.floor(xp / XP_PER_LEVEL) + 1;

const LEVEL_TITLES = [
  { min: 1, max: 2, title: "Newcomer" },
  { min: 3, max: 5, title: "Explorer" },
  { min: 6, max: 9, title: "Adventurer" },
  { min: 10, max: 14, title: "Trailblazer" },
  { min: 15, max: Infinity, title: "Legend" },
];

const getLevelTitle = (level) => {
  const match = LEVEL_TITLES.find(
    (t) => level >= t.min && level <= t.max
  );

  return match?.title || "Explorer";
};

const BADGE_DEFINITIONS = [
  {
    key: "first_place",
    label: "First Place Shared",
    check: async (user, counts) => counts.places >= 1,
  },
  {
    key: "first_experience",
    label: "First Experience Written",
    check: async (user, counts) =>
      counts.experiences >= 1,
  },
  {
    key: "explorer_5",
    label: "5 Places Shared",
    check: async (user, counts) => counts.places >= 5,
  },
  {
    key: "storyteller_5",
    label: "5 Experiences Written",
    check: async (user, counts) =>
      counts.experiences >= 5,
  },
  {
    key: "popular_place",
    label: "A Place Got 25+ Likes",
    check: async (user) => {
      const popular = await Place.findOne({
        createdBy: user._id,
        $expr: {
          $gte: [{ $size: "$likedBy" }, 25],
        },
      });

      return Boolean(popular);
    },
  },
  {
    key: "level_5",
    label: "Reached Level 5",
    check: async (user) => user.level >= 5,
  },
  {
    key: "level_10",
    label: "Reached Level 10",
    check: async (user) => user.level >= 10,
  },
];

// Awards XP, recalculates level, checks for newly
// unlocked badges. Returns enough info for the frontend
// to show a toast, without requiring every caller to
// duplicate this logic.
const awardXp = async (userId, reason) => {
  const amount = XP_REWARDS[reason];

  if (!amount) return null;

  const user = await User.findById(userId);

  if (!user) return null;

  const previousLevel = user.level;

  user.xp += amount;
  user.level = getLevelFromXp(user.xp);

  const leveledUp = user.level > previousLevel;

  const [places, experiences] = await Promise.all([
    Place.countDocuments({ createdBy: userId }),
    Experience.countDocuments({ user: userId }),
  ]);

  const counts = { places, experiences };

  const newBadges = [];

  for (const badge of BADGE_DEFINITIONS) {
    if (user.badges.includes(badge.key)) continue;

    const unlocked = await badge.check(user, counts);

    if (unlocked) {
      user.badges.push(badge.key);
      newBadges.push(badge.key);
    }
  }

  await user.save();

  return {
    xpAwarded: amount,
    totalXp: user.xp,
    level: user.level,
    leveledUp,
    newBadges,
  };
};

const getLeaderboard = async (limit = 20) => {
  const users = await User.find()
    .select("fullName username avatar xp level")
    .sort({ xp: -1 })
    .limit(limit);

  return users.map((u, index) => ({
    rank: index + 1,
    _id: u._id,
    fullName: u.fullName,
    username: u.username,
    avatar: u.avatar,
    xp: u.xp,
    level: u.level,
    levelTitle: getLevelTitle(u.level),
  }));
};

module.exports = {
  XP_REWARDS,
  awardXp,
  getLevelFromXp,
  getLevelTitle,
  getLeaderboard,
  BADGE_DEFINITIONS,
};