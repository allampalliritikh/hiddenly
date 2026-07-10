const placeService = require("../services/place.service");

const createPlace = async (req, res) => {
  try {
    const place = await placeService.createPlace(
      req.body,
      req.user._id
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


module.exports = {
  createPlace,
  getAllPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
};