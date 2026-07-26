import api from "./api";

export const adminService = {
  getStats: async () => {
    const response = await api.get("/admin/stats");
    return response.data;
  },

  getUsers: async (q = "", page = 1) => {
    const response = await api.get("/admin/users", {
      params: { q, page },
    });
    return response.data;
  },

  toggleBanUser: async (id) => {
    const response = await api.patch(
      `/admin/users/${id}/ban`
    );
    return response.data;
  },

  setUserRole: async (id, role) => {
    const response = await api.patch(
      `/admin/users/${id}/role`,
      { role }
    );
    return response.data;
  },

  getPlaces: async (q = "", page = 1) => {
    const response = await api.get("/admin/places", {
      params: { q, page },
    });
    return response.data;
  },

  deletePlace: async (id) => {
    const response = await api.delete(
      `/admin/places/${id}`
    );
    return response.data;
  },

  toggleVerifyPlace: async (id) => {
    const response = await api.patch(
      `/admin/places/${id}/verify`
    );
    return response.data;
  },

  getExperiences: async (q = "", page = 1) => {
    const response = await api.get(
      "/admin/experiences",
      { params: { q, page } }
    );
    return response.data;
  },

  deleteExperience: async (id) => {
    const response = await api.delete(
      `/admin/experiences/${id}`
    );
    return response.data;
  },

  getReports: async (status = "") => {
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