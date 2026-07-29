const placeService = require("../services/place.service");
const gamificationService = require("../services/gamification.service");
const uploadToCloudinary = require("../utils/uploadToCloudinary");
const verifyGoogleMapsLocation = require("../utils/locationVerifier");

// Verify Google Maps Location
const verifyLocation = async (req, res) => {
  try {
    const { googleMapsUrl } = req.body;

    if (!googleMapsUrl) {
      return res.status(400).json({
        success: false,
        message: "Google Maps link is required",
      });
    }

    const location =
      await verifyGoogleMapsLocation(googleMapsUrl);

    return res.status(200).json({
      success: true,
      data: location,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Place
const createPlace = async (req, res) => {
  try {
    let images = [];

    if (req.files && req.files.length > 0) {
      const uploadedImages = await Promise.all(
        req.files.map((file) =>
          uploadToCloudinary(file, "hiddenly/places")
        )
      );

      images = uploadedImages;
    }

    const place = await placeService.createPlace(
      req.body,
      req.user._id,
      images
    );

    const gamification = await gamificationService
      .awardXp(req.user._id, "CREATE_PLACE")
      .catch((err) => {
        console.error("XP award failed:", err.message);
        return null;
      });

    return res.status(201).json({
      success: true,
      message: "Place created successfully",
      data: place,
      gamification,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Places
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

// Explore Places (advanced filters + sort + pagination)
const explorePlaces = async (req, res) => {
  try {
    const result =
      await placeService.explorePlaces(req.query);

    return res.status(200).json({
      success: true,
      data: result.places,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
      hasMore: result.hasMore,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Search Places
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

// Get Similar Places
const getSimilarPlaces = async (req, res) => {
  try {
    const places = await placeService.getSimilarPlaces(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      data: places,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Nearby Places
const getNearbyPlaces = async (req, res) => {
  try {
    const { lat, lng, radius } = req.query;

    const places = await placeService.getNearbyPlaces(
      lat,
      lng,
      radius
    );

    return res.status(200).json({
      success: true,
      data: places,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Trending Places
const getTrendingPlaces = async (req, res) => {
  try {
    const limit = Math.min(
      20,
      Math.max(1, parseInt(req.query.limit) || 8)
    );

    const places = await placeService.getTrendingPlaces(
      limit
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

// Get Personalized Places (requires auth)
const getPersonalizedPlaces = async (req, res) => {
  try {
    const limit = Math.min(
      20,
      Math.max(1, parseInt(req.query.limit) || 8)
    );

    const places =
      await placeService.getPersonalizedPlaces(
        req.user._id,
        limit
      );

    return res.status(200).json({
      success: true,
      data: places,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Place By ID
const getPlaceById = async (req, res) => {
  try {
    const place = await placeService.getPlaceById(req.params.id);

    if (!place) {
      return res.status(404).json({
        success: false,
        message: "Place not found",
      });
    }

    let isLiked = false;
    let isSaved = false;

    if (req.user) {
      isLiked = place.likedBy?.some(
        (id) => id.toString() === req.user._id.toString()
      );

      isSaved = place.savedBy?.some(
        (id) => id.toString() === req.user._id.toString()
      );
    }

    return res.status(200).json({
      success: true,
      data: {
        ...place,
        isLiked,
        isSaved,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Place
const updatePlace = async (req, res) => {
  try {
    let newImages = [];

    if (req.files && req.files.length > 0) {
      const uploadedImages = await Promise.all(
        req.files.map((file) =>
          uploadToCloudinary(file, "hiddenly/places")
        )
      );

      newImages = uploadedImages;
    }

    const place = await placeService.updatePlace(
      req.params.id,
      req.body,
      req.user._id,
      newImages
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

// Delete Place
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

// Toggle Save
const toggleSavePlace = async (req, res) => {
  try {
    const result =
      await placeService.toggleSavePlace(
        req.params.id,
        req.user._id
      );

    return res.status(200).json({
      success: true,
      message: result.isSaved
        ? "Place saved successfully"
        : "Place removed from saved places",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Saved Places
const getSavedPlaces = async (req, res) => {
  try {
    const places =
      await placeService.getSavedPlaces(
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

// Toggle Like
const toggleLikePlace = async (req, res) => {
  try {
    const result =
      await placeService.toggleLikePlace(
        req.params.id,
        req.user._id
      );

    return res.status(200).json({
      success: true,
      message: result.isLiked
        ? "Place liked ❤️"
        : "Like removed",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  verifyLocation,
  createPlace,
  getAllPlaces,
  explorePlaces,
  searchPlaces,
  getPlaceById,
  getSimilarPlaces,
  getNearbyPlaces,
  getTrendingPlaces,
  getPersonalizedPlaces,
  updatePlace,
  deletePlace,
  toggleSavePlace,
  getSavedPlaces,
  toggleLikePlace,
};