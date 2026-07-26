const express = require("express");

const {
  getDashboardStats,
  getUsers,
  toggleBanUser,
  setUserRole,
  getPlaces,
  adminDeletePlace,
  toggleVerifyPlace,
  getExperiences,
  adminDeleteExperience,
} = require("../controllers/admin.controller");

const protect = require("../middleware/auth.middleware");
const isAdmin = require("../middleware/isAdmin.middleware");

const router = express.Router();

// Every admin route requires a valid, non-banned admin
router.use(protect, isAdmin);

router.get("/stats", getDashboardStats);

router.get("/users", getUsers);
router.patch("/users/:id/ban", toggleBanUser);
router.patch("/users/:id/role", setUserRole);

router.get("/places", getPlaces);
router.delete("/places/:id", adminDeletePlace);
router.patch("/places/:id/verify", toggleVerifyPlace);

router.get("/experiences", getExperiences);
router.delete(
  "/experiences/:id",
  adminDeleteExperience
);

module.exports = router;