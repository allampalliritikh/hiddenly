const express = require("express");

const protect = require("../middleware/auth.middleware");

const {
  getNotifications,
  markAllAsRead,
} = require("../controllers/notification.controller");

const router = express.Router();

router.get(
  "/",
  protect,
  getNotifications
);

router.patch(
  "/read",
  protect,
  markAllAsRead
);

module.exports = router;