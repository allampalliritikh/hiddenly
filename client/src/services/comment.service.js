import api from "./api";

export const commentService = {
  createComment: async (experienceId, text) => {
    const response = await api.post(
      `/comments/${experienceId}`,
      { text }
    );

    return response.data;
  },

  getCommentsByExperience: async (
    experienceId
  ) => {
    const response = await api.get(
      `/comments/${experienceId}`
    );

    return response.data;
  },

  deleteComment: async (commentId) => {
    const response = await api.delete(
      `/comments/delete/${commentId}`
    );

    return response.data;
  },
};