const express = require("express");

const {
  globalSearch,
  searchByType,
} = require("../controllers/search.controller");

const router = express.Router();

// Quick search — small preview across all categories
router.get("/", globalSearch);

// Full paginated search for a single category
router.get("/results", searchByType);

module.exports = router;