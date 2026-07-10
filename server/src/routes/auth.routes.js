const express = require("express");

const {
  registerUser,
  loginUser,
  getMe,
} = require("../controllers/auth.controller");

const {
  registerValidation,
  loginValidation,
} = require("../validators/auth.validator");

const validate = require("../middleware/validate.middleware");
const protect = require("../middleware/auth.middleware");

const router = express.Router();

// Register
router.post(
  "/register",
  registerValidation,
  validate,
  registerUser
);

// Login
router.post(
  "/login",
  loginValidation,
  validate,
  loginUser
);

// Get Current Logged-in User
router.get(
  "/me",
  protect,
  getMe
);

module.exports = router;