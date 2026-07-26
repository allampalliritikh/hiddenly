const rateLimit = require("express-rate-limit");

// General API limiter — applied to all routes.
// Generous enough for normal browsing, still blocks
// abusive scripting / scraping.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many requests. Please try again in a few minutes.",
  },
});

// Strict limiter for login/register — the classic
// brute-force / credential-stuffing target.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message:
      "Too many attempts. Please try again in 15 minutes.",
  },
});

// Very strict limiter for password reset requests —
// prevents email-bombing a victim's inbox.
const passwordResetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many password reset requests. Please try again later.",
  },
});

module.exports = {
  apiLimiter,
  authLimiter,
  passwordResetLimiter,
};