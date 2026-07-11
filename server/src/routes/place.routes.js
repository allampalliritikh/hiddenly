const express = require("express");

const {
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
} = require("../controllers/place.controller");

const protect = require("../middleware/auth.middleware");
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

// ⭐ Saved Places
router.get("/search", searchPlaces);

router.post("/:id/save", protect, savePlace);

router.delete("/:id/save", protect, unsavePlace);

router.get("/saved/me", protect, getSavedPlaces);

// ❤️ Like Place
router.post("/:id/like", protect, likePlace);

// 💔 Unlike Place
router.delete("/:id/like", protect, unlikePlace);

// Get All Places
router.get("/", getAllPlaces);

// Get Single Place
router.get("/:id", getPlaceById);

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