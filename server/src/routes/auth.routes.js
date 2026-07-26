const express = require("express");

const {
  registerUser,
  loginUser,
  getMe,
  forgotPassword,
  resetPassword,
} = require("../controllers/auth.controller");

const {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
} = require("../validators/auth.validator");

const {
  authLimiter,
  passwordResetLimiter,
} = require("../middleware/rateLimit.middleware");

const validate = require("../middleware/validate.middleware");
const protect = require("../middleware/auth.middleware");

const upload = require("../middleware/upload.middleware");

const router = express.Router();

// Register
router.post(
  "/register",
  authLimiter,
  upload.single("avatar"),
  registerValidation,
  validate,
  registerUser
);

// Login
router.post(
  "/login",
  authLimiter,
  loginValidation,
  validate,
  loginUser
);

// Forgot Password
router.post(
  "/forgot-password",
  passwordResetLimiter,
  forgotPasswordValidation,
  validate,
  forgotPassword
);

// Reset Password
router.put(
  "/reset-password/:token",
  passwordResetLimiter,
  resetPasswordValidation,
  validate,
  resetPassword
);

// Current User
router.get(
  "/me",
  protect,
  getMe
);

module.exports = router;