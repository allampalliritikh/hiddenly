const experienceService = require("../services/experience.service");

const createExperience = async (req, res) => {
  try {
    const experience = await experienceService.createExperience(
      req.body,
      req.user._id
    );

    return res.status(201).json({
      success: true,
      message: "Experience added successfully",
      data: experience,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getExperiencesByPlace = async (req, res) => {
  try {
    const experiences = await experienceService.getExperiencesByPlace(
      req.params.placeId
    );

    return res.status(200).json({
      success: true,
      data: experiences,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteExperience = async (req, res) => {
  try {
    await experienceService.deleteExperience(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Experience deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createExperience,
  getExperiencesByPlace,
  deleteExperience,
};