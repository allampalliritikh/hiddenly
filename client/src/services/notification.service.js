import api from "./api";

export const notificationService = {
  getNotifications: async () => {
    const response = await api.get(
      "/notifications"
    );

    return response.data;
  },

  markAllAsRead: async () => {
    const response = await api.patch(
      "/notifications/read"
    );

    return response.data;
  },
};