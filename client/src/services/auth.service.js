import api from "./api";

export const authService = {
  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get("/auth/profile");
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await api.post(
      "/auth/forgot-password",
      { email }
    );

    return response.data;
  },

  resetPassword: async (token, password) => {
    const response = await api.put(
      `/auth/reset-password/${token}`,
      { password }
    );

    return response.data;
  },

  verifyEmail: async (token) => {
    const response = await api.get(
      `/auth/verify-email/${token}`
    );

    return response.data;
  },

  resendVerification: async () => {
    const response = await api.post(
      "/auth/resend-verification"
    );

    return response.data;
  },
};