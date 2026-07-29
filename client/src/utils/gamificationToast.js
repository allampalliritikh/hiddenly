import toast from "react-hot-toast";
import { BADGE_LABELS } from "../services/gamification.service";

// Call this with the `gamification` field returned
// alongside a successful create action (place, experience,
// comment, reply, register). Safe to call with null/undefined.
export const showGamificationToast = (gamification) => {
  if (!gamification) return;

  const { xpAwarded, leveledUp, level, newBadges } =
    gamification;

  if (xpAwarded) {
    toast.success(`+${xpAwarded} XP earned!`, {
      icon: "⚡",
    });
  }

  if (leveledUp) {
    setTimeout(() => {
      toast.success(`Level up! You're now Level ${level}`, {
        icon: "🎉",
        duration: 4000,
      });
    }, 400);
  }

  if (newBadges?.length > 0) {
    newBadges.forEach((badgeKey, i) => {
      const badge = BADGE_LABELS[badgeKey];

      if (!badge) return;

      setTimeout(
        () => {
          toast.success(
            `Badge unlocked: ${badge.label}`,
            {
              icon: badge.emoji,
              duration: 4500,
            }
          );
        },
        800 + i * 500
      );
    });
  }
};