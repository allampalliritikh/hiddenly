const placeService = require("../services/place.service");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "hiddenly/places",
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

const createPlace = async (req, res) => {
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

    const place = await placeService.createPlace(
      req.body,
      req.user._id,
      images
    );

    return res.status(201).json({
      success: true,
      message: "Place created successfully",
      data: place,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllPlaces = async (req, res) => {
  try {
    const places = await placeService.getAllPlaces();

    return res.status(200).json({
      success: true,
      data: places,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const searchPlaces = async (req, res) => {
  try {
    const places = await placeService.searchPlaces(req.query);

    return res.status(200).json({
      success: true,
      data: places,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getPlaceById = async (req, res) => {
  try {
    const place = await placeService.getPlaceById(req.params.id);

    if (!place) {
      return res.status(404).json({
        success: false,
        message: "Place not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: place,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updatePlace = async (req, res) => {
  try {
    const place = await placeService.updatePlace(
      req.params.id,
      req.body,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Place updated successfully",
      data: place,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deletePlace = async (req, res) => {
  try {
    await placeService.deletePlace(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Place deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ⭐ Save Place
const savePlace = async (req, res) => {
  try {
    await placeService.savePlace(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Place saved successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ⭐ Unsave Place
const unsavePlace = async (req, res) => {
  try {
    await placeService.unsavePlace(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Place removed from saved places",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ⭐ Get Saved Places
const getSavedPlaces = async (req, res) => {
  try {
    const places = await placeService.getSavedPlaces(
      req.user._id
    );

    return res.status(200).json({
      success: true,
      data: places,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ❤️ Like Place
const likePlace = async (req, res) => {
  try {
    await placeService.likePlace(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Place liked successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// 💔 Unlike Place
const unlikePlace = async (req, res) => {
  try {
    await placeService.unlikePlace(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Place unliked successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

console.log({
  createPlace,
  getAllPlaces,
  searchPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
  savePlace,
  unsavePlace,
  getSavedPlaces,
});

module.exports = {
  createPlace,
  getAllPlaces,
  searchPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
  savePlace,
  unsavePlace,
  getSavedPlaces,
  likePlace,
  unlikePlace,
};