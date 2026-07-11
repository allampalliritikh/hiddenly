const express = require("express");

const {
  createPlace,
  getAllPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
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