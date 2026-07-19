import api from "./api";

export const experienceService = {
  getExperiencesByPlace: async (placeId) => {
    const response = await api.get(
      `/experiences/place/${placeId}`
    );

    return response.data;
  },

  createExperience: async (formData) => {
    const response = await api.post(
      "/experiences",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  updateExperience: async (id, formData) => {
    const response = await api.put(
      `/experiences/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  toggleLike: async (id) => {
    const response = await api.post(
      `/experiences/${id}/like`
    );

    return response.data;
  },

  deleteExperience: async (id) => {
    const response = await api.delete(
      `/experiences/${id}`
    );

    return response.data;
  },
};