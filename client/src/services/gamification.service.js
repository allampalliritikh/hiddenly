import api from "./api";

export const gamificationService = {
  getLeaderboard: async (limit = 20) => {
    const response = await api.get(
      "/gamification/leaderboard",
      { params: { limit } }
    );

    return response.data;
  },
};

export const XP_PER_LEVEL = 100;

export const getXpProgress = (xp) => {
  const currentLevelXp = xp % XP_PER_LEVEL;
  const percent = (currentLevelXp / XP_PER_LEVEL) * 100;

  return {
    currentLevelXp,
    xpToNextLevel: XP_PER_LEVEL - currentLevelXp,
    percent,
  };
};

export const BADGE_LABELS = {
  first_place: {
    label: "First Place Shared",
    emoji: "📍",
  },
  first_experience: {
    label: "First Experience Written",
    emoji: "✍️",
  },
  explorer_5: {
    label: "5 Places Shared",
    emoji: "🗺️",
  },
  storyteller_5: {
    label: "5 Experiences Written",
    emoji: "📖",
  },
  popular_place: {
    label: "A Place Got 25+ Likes",
    emoji: "🔥",
  },
  level_5: {
    label: "Reached Level 5",
    emoji: "⭐",
  },
  level_10: {
    label: "Reached Level 10",
    emoji: "🏆",
  },
};

export const getLevelTitle = (level) => {
  if (level >= 15) return "Legend";
  if (level >= 10) return "Trailblazer";
  if (level >= 6) return "Adventurer";
  if (level >= 3) return "Explorer";
  return "Newcomer";
};