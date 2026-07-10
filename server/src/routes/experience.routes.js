const express = require("express");

const {
  createExperience,
  getExperiencesByPlace,
  deleteExperience,
} = require("../controllers/experience.controller");

const protect = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");

const {
  createExperienceValidation,
} = require("../validators/experience.validator");

const router = express.Router();

// Create Experience
router.post(
  "/",
  protect,
  createExperienceValidation,
  validate,
  createExperience
);

// Get Experiences by Place
router.get("/place/:placeId", getExperiencesByPlace);

// Delete Experience
router.delete("/:id", protect, deleteExperience);

module.exports = router;