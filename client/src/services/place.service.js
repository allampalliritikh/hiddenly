import api from "./api";

export const placeService = {
  getAllPlaces: async (params = {}) => {
    const response = await api.get("/places", {
      params,
    });

    return response.data;
  },

  explorePlaces: async (params = {}) => {
    const response = await api.get(
      "/places/explore",
      { params }
    );

    return response.data;
  },

  getPlaceById: async (id) => {
    const response = await api.get(`/places/${id}`);
    return response.data;
  },

  getSimilarPlaces: async (id) => {
    const response = await api.get(
      `/places/${id}/similar`
    );

    return response.data;
  },

  getNearbyPlaces: async (lat, lng, radius = 10) => {
    const response = await api.get("/places/nearby", {
      params: { lat, lng, radius },
    });

    return response.data;
  },

  getTrendingPlaces: async (limit = 8) => {
    const response = await api.get(
      "/places/trending",
      { params: { limit } }
    );

    return response.data;
  },

  getPersonalizedPlaces: async (limit = 8) => {
    const response = await api.get(
      "/places/personalized",
      { params: { limit } }
    );

    return response.data;
  },

  // ⭐ NEW
  verifyLocation: async (googleMapsUrl) => {
    const response = await api.post(
      "/places/verify-location",
      {
        googleMapsUrl,
      }
    );

    return response.data;
  },

  createPlace: async (formData) => {
    const response = await api.post(
      "/places",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  updatePlace: async (
    id,
    formData
  ) => {
    const response = await api.put(
      `/places/${id}`,
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  deletePlace: async (id) => {
    const response = await api.delete(
      `/places/${id}`
    );

    return response.data;
  },

  searchPlaces: async (
    query,
    category = ""
  ) => {
    const params = {};

    if (query) params.q = query;

    if (category)
      params.category = category;

    const response = await api.get(
      "/places/search",
      {
        params,
      }
    );

    return response.data;
  },

  toggleLikePlace: async (id) => {
    const response = await api.post(
      `/places/${id}/like`
    );

    return response.data;
  },

  toggleSavePlace: async (id) => {
    const response = await api.post(
      `/places/${id}/save`
    );

    return response.data;
  },

  getSavedPlaces: async () => {
    const response = await api.get(
      "/places/saved/me"
    );

    return response.data;
  },
};