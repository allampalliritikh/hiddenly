const adminService = require("../services/admin.service");

const getDashboardStats = async (req, res) => {
  try {
    const stats = await adminService.getDashboardStats();

    return res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= USERS =================

const getUsers = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit) || 15)
    );

    const result = await adminService.getUsers(
      req.query.q,
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      data: result.users,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const toggleBanUser = async (req, res) => {
  try {
    const result = await adminService.toggleBanUser(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: result.isBanned
        ? "User banned."
        : "User unbanned.",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const setUserRole = async (req, res) => {
  try {
    const result = await adminService.setUserRole(
      req.params.id,
      req.body.role,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: `Role updated to ${result.role}.`,
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= PLACES =================

const getPlaces = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit) || 15)
    );

    const result = await adminService.getPlaces(
      req.query.q,
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      data: result.places,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const adminDeletePlace = async (req, res) => {
  try {
    await adminService.adminDeletePlace(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Place deleted.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const toggleVerifyPlace = async (req, res) => {
  try {
    const result = await adminService.toggleVerifyPlace(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: result.isVerified
        ? "Place verified."
        : "Place unverified.",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= EXPERIENCES =================

const getExperiences = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit) || 15)
    );

    const result = await adminService.getExperiences(
      req.query.q,
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      data: result.experiences,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const adminDeleteExperience = async (req, res) => {
  try {
    await adminService.adminDeleteExperience(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Experience deleted.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  toggleBanUser,
  setUserRole,
  getPlaces,
  adminDeletePlace,
  toggleVerifyPlace,
  getExperiences,
  adminDeleteExperience,
};