const express = require("express");

const {
  createCollection,
  getMyCollections,
  getUserCollections,
  getCollectionById,
  updateCollection,
  deleteCollection,
  addPlaceToCollection,
  removePlaceFromCollection,
} = require("../controllers/collection.controller");

const protect = require("../middleware/auth.middleware");
const optionalAuth = require("../middleware/optionalAuth.middleware");

const router = express.Router();

// Create a collection
router.post("/", protect, createCollection);

// My collections
router.get("/mine", protect, getMyCollections);

// A user's (public, or own private too) collections
router.get(
  "/user/:username",
  optionalAuth,
  getUserCollections
);

// Single collection
router.get(
  "/:id",
  optionalAuth,
  getCollectionById
);

router.put("/:id", protect, updateCollection);
router.delete("/:id", protect, deleteCollection);

// Manage places within a collection
router.post(
  "/:id/places/:placeId",
  protect,
  addPlaceToCollection
);

router.delete(
  "/:id/places/:placeId",
  protect,
  removePlaceFromCollection
);

module.exports = router;