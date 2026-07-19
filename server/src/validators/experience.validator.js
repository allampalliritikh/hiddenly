const { body } = require("express-validator");

const createExperienceValidation = [
  body("place")
    .notEmpty()
    .withMessage("Place ID is required"),

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required"),

  body("story")
    .trim()
    .notEmpty()
    .withMessage("Story is required"),
];

const updateExperienceValidation = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty"),

  body("story")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Story cannot be empty"),
];

module.exports = {
  createExperienceValidation,
  updateExperienceValidation,
};