const searchService = require("../services/search.service");

const globalSearch = async (req, res) => {
  try {
    const { q } = req.query;

    const results = await searchService.globalSearch(q);

    return res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const searchByType = async (req, res) => {
  try {
    const { q, type } = req.query;

    const page = Math.max(
      1,
      parseInt(req.query.page) || 1
    );

    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit) || 12)
    );

    const result = await searchService.searchByType(
      q,
      type,
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      data: result.results,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { globalSearch, searchByType };