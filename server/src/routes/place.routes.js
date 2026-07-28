const express = require("express");

const {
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
  verifyLocation,
} = require("../controllers/place.controller");

const protect = require("../middleware/auth.middleware");
const optionalAuth = require("../middleware/optionalAuth.middleware");
const validate = require("../middleware/validate.middleware");
const upload = require("../middleware/upload.middleware");

const {
  createPlaceValidation,
} = require("../validators/place.validator");

const router = express.Router();

// Create Place
router.post(
  "/",
  protect,
  upload.array("images", 5),
  createPlaceValidation,
  validate,
  createPlace
);

// Search Places
router.post(
  "/verify-location",
  protect,
  verifyLocation
);
router.get("/explore", explorePlaces);
router.get("/nearby", getNearbyPlaces);
router.get("/trending", getTrendingPlaces);
router.get(
  "/personalized",
  protect,
  getPersonalizedPlaces
);
router.get("/search", searchPlaces);

// Saved Places
router.post(
  "/:id/save",
  protect,
  toggleSavePlace
);

router.get(
  "/saved/me",
  protect,
  getSavedPlaces
);

// Like Place (Toggle)
router.post(
  "/:id/like",
  protect,
  toggleLikePlace
);

// Get All Places
router.get("/", getAllPlaces);

// Similar Places
router.get("/:id/similar", getSimilarPlaces);

// Get Single Place
router.get(
  "/:id",
  optionalAuth,
  getPlaceById
);

// Update Place
router.put(
  "/:id",
  protect,
  upload.array("images", 5),
  updatePlace
);

// Delete Place
router.delete(
  "/:id",
  protect,
  deletePlace
);

module.exports = router;