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

module.exports = {
  createExperienceValidation,
};