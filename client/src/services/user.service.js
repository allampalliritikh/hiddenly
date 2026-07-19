import api from "./api";

export const userService = {
  getProfile: async (username) => {
    const response = await api.get(`/users/${username}`);
    return response.data;
  },

  toggleFollow: async (userId) => {
    const response = await api.post(
      `/users/follow/${userId}`
    );

    return response.data;
  },
};