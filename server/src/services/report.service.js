const Report = require("../models/report.model");
const Place = require("../models/place.model");
const Experience = require("../models/experience.model");

const TARGET_MODELS = {
  Place,
  Experience,
};

const createReport = async (
  reporterId,
  { targetType, targetId, reason, description }
) => {
  const Model = TARGET_MODELS[targetType];

  if (!Model) {
    throw new Error("Invalid report target type.");
  }

  const target = await Model.findById(targetId);

  if (!target) {
    throw new Error(
      `${targetType} not found.`
    );
  }

  const existing = await Report.findOne({
    reporter: reporterId,
    targetType,
    targetId,
  });

  if (existing) {
    throw new Error(
      "You've already reported this."
    );
  }

  const report = await Report.create({
    reporter: reporterId,
    targetType,
    targetId,
    reason,
    description,
  });

  return report;
};

// ================= ADMIN =================

const getAllReports = async (status) => {
  const filter = {};

  if (status) {
    filter.status = status;
  }

  const reports = await Report.find(filter)
    .populate("reporter", "fullName username avatar")
    .populate("reviewedBy", "fullName username")
    .populate("targetId")
    .sort({ createdAt: -1 });

  return reports;
};

const updateReportStatus = async (
  reportId,
  reviewerId,
  status
) => {
  const report = await Report.findById(reportId);

  if (!report) {
    throw new Error("Report not found.");
  }

  report.status = status;
  report.reviewedBy = reviewerId;

  await report.save();

  return report;
};

module.exports = {
  createReport,
  getAllReports,
  updateReportStatus,
};