const Experience = require("../models/experience.model");
const notificationService = require("./notification.service");
const gamificationService = require("./gamification.service");

const createExperience = async (experienceData, userId) => {
  const mustTry =
    typeof experienceData.mustTry === "string"
      ? JSON.parse(experienceData.mustTry)
      : experienceData.mustTry || [];

  const tips =
    typeof experienceData.tips === "string"
      ? JSON.parse(experienceData.tips)
      : experienceData.tips || [];

  return await Experience.create({
    ...experienceData,
    mustTry,
    tips,
    user: userId,
  });
};

const getExperiencesByPlace = async (placeId) => {
  const experiences = await Experience.find({
    place: placeId,
  })
    .populate("user", "fullName username avatar")
    .sort({ createdAt: -1 });

  return experiences.map((experience) => {
    const obj = experience.toObject();

    return {
      ...obj,
      likes: obj.likedBy?.length || 0,
    };
  });
};

const updateExperience = async (
  experienceId,
  experienceData,
  userId
) => {
  const experience = await Experience.findById(
    experienceId
  );

  if (!experience) {
    throw new Error("Experience not found");
  }

  if (
    experience.user.toString() !==
    userId.toString()
  ) {
    throw new Error(
      "You are not authorized to edit this experience"
    );
  }

  const mustTry =
    typeof experienceData.mustTry === "string"
      ? JSON.parse(experienceData.mustTry)
      : experienceData.mustTry;

  const tips =
    typeof experienceData.tips === "string"
      ? JSON.parse(experienceData.tips)
      : experienceData.tips;

  if (experienceData.title !== undefined)
    experience.title = experienceData.title;

  if (experienceData.story !== undefined)
    experience.story = experienceData.story;

  if (experienceData.rating !== undefined)
    experience.rating = experienceData.rating;

  if (experienceData.visitDate !== undefined)
    experience.visitDate = experienceData.visitDate;

  if (experienceData.budgetSpent !== undefined)
    experience.budgetSpent =
      experienceData.budgetSpent;

  if (mustTry !== undefined)
    experience.mustTry = mustTry;

  if (tips !== undefined)
    experience.tips = tips;

  if (experienceData.images)
    experience.images = experienceData.images;

  await experience.save();

  return await experience.populate(
    "user",
    "fullName username avatar"
  );
};

const toggleLikeExperience = async (
  experienceId,
  userId
) => {
  const experience =
    await Experience.findById(experienceId);

  if (!experience) {
    throw new Error("Experience not found");
  }

  const alreadyLiked =
    experience.likedBy.some(
      (id) =>
        id.toString() ===
        userId.toString()
    );

  if (alreadyLiked) {
    experience.likedBy =
      experience.likedBy.filter(
        (id) =>
          id.toString() !==
          userId.toString()
      );
  } else {
    experience.likedBy.push(userId);

    await notificationService.createNotification(
      {
        recipient: experience.user,
        sender: userId,
        type: "experience_like",
        experience: experience._id,
      }
    );

    gamificationService
      .awardXp(
        experience.user,
        "RECEIVE_EXPERIENCE_LIKE"
      )
      .catch((err) =>
        console.error("XP award failed:", err.message)
      );
  }

  await experience.save();

  return {
    likes: experience.likedBy.length,
    isLiked: !alreadyLiked,
  };
};

const deleteExperience = async (
  experienceId,
  userId
) => {
  const experience =
    await Experience.findById(experienceId);

  if (!experience) {
    throw new Error("Experience not found");
  }

  if (
    experience.user.toString() !==
    userId.toString()
  ) {
    throw new Error(
      "You are not authorized to delete this experience"
    );
  }

  await experience.deleteOne();

  return true;
};

module.exports = {
  createExperience,
  getExperiencesByPlace,
  updateExperience,
  toggleLikeExperience,
  deleteExperience,
};