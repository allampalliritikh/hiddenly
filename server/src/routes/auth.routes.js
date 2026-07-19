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

const upload = require("../middleware/upload.middleware");

const router = express.Router();

// Register
router.post(
  "/register",
  upload.single("avatar"),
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

// Current User
router.get(
  "/me",
  protect,
  getMe
);

module.exports = router;