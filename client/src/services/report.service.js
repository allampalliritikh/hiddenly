import api from "./api";

export const REPORT_REASONS = [
  "Spam",
  "Inappropriate Content",
  "Fake Information",
  "Offensive Behavior",
  "Copyright Violation",
  "Other",
];

export const reportService = {
  createReport: async (payload) => {
    const response = await api.post(
      "/reports",
      payload
    );

    return response.data;
  },

  // Admin
  getAllReports: async (status) => {
    const response = await api.get("/reports", {
      params: status ? { status } : {},
    });

    return response.data;
  },

  updateReportStatus: async (id, status) => {
    const response = await api.patch(
      `/reports/${id}`,
      { status }
    );

    return response.data;
  },
};