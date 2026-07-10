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

const {
  createPlaceValidation,
} = require("../validators/place.validator");

const router = express.Router();

// Create Place
router.post(
  "/",
  protect,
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
  updatePlace
);

// Delete Place
router.delete(
  "/:id",
  protect,
  deletePlace
);

module.exports = router;