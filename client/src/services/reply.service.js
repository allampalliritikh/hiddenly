import api from "./api";

export const replyService = {
  getReplies: async (commentId) => {
    const response = await api.get(
      `/replies/${commentId}`
    );

    return response.data;
  },

  createReply: async (
    commentId,
    data
  ) => {
    const response = await api.post(
      `/replies/${commentId}`,
      data
    );

    return response.data;
  },

  toggleLike: async (replyId) => {
    const response = await api.patch(
      `/replies/like/${replyId}`
    );

    return response.data;
  },

  deleteReply: async (replyId) => {
    const response = await api.delete(
      `/replies/${replyId}`
    );

    return response.data;
  },
};