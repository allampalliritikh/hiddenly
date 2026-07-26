import api from "./api";

export const searchService = {
  globalSearch: async (q) => {
    const response = await api.get("/search", {
      params: { q },
    });

    return response.data;
  },

  searchByType: async (q, type, page = 1) => {
    const response = await api.get("/search/results", {
      params: { q, type, page },
    });

    return response.data;
  },
};