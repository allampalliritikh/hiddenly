const { body } = require("express-validator");

const createPlaceValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Place name is required"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),

  body("address")
    .trim()
    .notEmpty()
    .withMessage("Address is required"),

  body("city")
    .trim()
    .notEmpty()
    .withMessage("City is required"),

  body("state")
    .trim()
    .notEmpty()
    .withMessage("State is required"),

  body("googleMapsUrl")
    .trim()
    .notEmpty()
    .withMessage("Google Maps link is required"),
];

module.exports = {
  createPlaceValidation,
};