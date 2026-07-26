const express = require("express");

const {
  createReport,
  getAllReports,
  updateReportStatus,
} = require("../controllers/report.controller");

const protect = require("../middleware/auth.middleware");
const isAdmin = require("../middleware/isAdmin.middleware");

const router = express.Router();

// Submit a report
router.post("/", protect, createReport);

// Admin: list reports (optionally ?status=pending)
router.get(
  "/",
  protect,
  isAdmin,
  getAllReports
);

// Admin: update report status
router.patch(
  "/:id",
  protect,
  isAdmin,
  updateReportStatus
);

module.exports = router;