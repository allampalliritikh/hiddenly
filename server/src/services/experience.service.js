const Experience = require("../models/experience.model");

const createExperience = async (experienceData, userId) => {
  return await Experience.create({
    ...experienceData,
    user: userId,
  });
};

const getExperiencesByPlace = async (placeId) => {
  return await Experience.find({ place: placeId })
    .populate("user", "fullName username avatar")
    .sort({ createdAt: -1 });
};

const deleteExperience = async (experienceId, userId) => {
  const experience = await Experience.findById(experienceId);

  if (!experience) {
    throw new Error("Experience not found");
  }

  if (experience.user.toString() !== userId.toString()) {
    throw new Error("You are not authorized to delete this experience");
  }

  await experience.deleteOne();

  return true;
};

module.exports = {
  createExperience,
  getExperiencesByPlace,
  deleteExperience,
};