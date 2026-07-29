const experienceService = require("../services/experience.service");
const gamificationService = require("../services/gamification.service");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "hiddenly/experiences",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);

        resolve(result);
      }
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};

const createExperience = async (req, res) => {
  try {
    let images = [];

    if (req.files && req.files.length > 0) {
      const uploadedImages = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file))
      );

      images = uploadedImages.map((image) => ({
        url: image.secure_url,
        publicId: image.public_id,
      }));
    }

    const experience =
      await experienceService.createExperience(
        {
          ...req.body,
          images,
        },
        req.user._id
      );

    const gamification = await gamificationService
      .awardXp(req.user._id, "CREATE_EXPERIENCE")
      .catch((err) => {
        console.error("XP award failed:", err.message);
        return null;
      });

    return res.status(201).json({
      success: true,
      message: "Experience added successfully",
      data: experience,
      gamification,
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
    const experiences =
      await experienceService.getExperiencesByPlace(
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

const updateExperience = async (req, res) => {
  try {
    let images = [];

    if (req.files && req.files.length > 0) {
      const uploadedImages = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file))
      );

      images = uploadedImages.map((image) => ({
        url: image.secure_url,
        publicId: image.public_id,
      }));
    }

    const experience =
      await experienceService.updateExperience(
        req.params.id,
        {
          ...req.body,
          ...(images.length > 0 && { images }),
        },
        req.user._id
      );

    return res.status(200).json({
      success: true,
      message: "Experience updated successfully",
      data: experience,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const toggleLikeExperience = async (req, res) => {
  try {
    const result =
      await experienceService.toggleLikeExperience(
        req.params.id,
        req.user._id
      );

    return res.status(200).json({
      success: true,
      message: result.isLiked
        ? "Experience liked"
        : "Experience unliked",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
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
  updateExperience,
  toggleLikeExperience,
  deleteExperience,
};