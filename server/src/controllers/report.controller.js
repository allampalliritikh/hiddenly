const reportService = require("../services/report.service");

const createReport = async (req, res) => {
  try {
    const report = await reportService.createReport(
      req.user._id,
      req.body
    );

    return res.status(201).json({
      success: true,
      message:
        "Report submitted. Our team will review it shortly.",
      data: report,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= ADMIN =================

const getAllReports = async (req, res) => {
  try {
    const reports = await reportService.getAllReports(
      req.query.status
    );

    return res.status(200).json({
      success: true,
      data: reports,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateReportStatus = async (req, res) => {
  try {
    const report =
      await reportService.updateReportStatus(
        req.params.id,
        req.user._id,
        req.body.status
      );

    return res.status(200).json({
      success: true,
      message: "Report updated.",
      data: report,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createReport,
  getAllReports,
  updateReportStatus,
};