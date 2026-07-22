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

  updateProfile: async (data) => {
    const response = await api.put(
      "/users/profile",
      data
    );

    return response.data;
  },

  getFollowers: async (username) => {
    const response = await api.get(
      `/users/${username}/followers`
    );

    return response.data;
  },

  getFollowing: async (username) => {
    const response = await api.get(
      `/users/${username}/following`
    );

    return response.data;
  },
};