const express = require("express");

const {
  createExperience,
  getExperiencesByPlace,
  updateExperience,
  toggleLikeExperience,
  deleteExperience,
} = require("../controllers/experience.controller");

const protect = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const upload = require("../middleware/upload.middleware");

const {
  createExperienceValidation,
  updateExperienceValidation,
} = require("../validators/experience.validator");

const router = express.Router();

// Create Experience
router.post(
  "/",
  protect,
  upload.array("images", 5),
  createExperienceValidation,
  validate,
  createExperience
);

// Get Experiences by Place
router.get("/place/:placeId", getExperiencesByPlace);

// Toggle Like / Unlike Experience
router.post(
  "/:id/like",
  protect,
  toggleLikeExperience
);

// Update Experience
router.put(
  "/:id",
  protect,
  upload.array("images", 5),
  updateExperienceValidation,
  validate,
  updateExperience
);

// Delete Experience
router.delete(
  "/:id",
  protect,
  deleteExperience
);

module.exports = router;