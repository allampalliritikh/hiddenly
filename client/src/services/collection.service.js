import api from "./api";

export const collectionService = {
  createCollection: async (data) => {
    const response = await api.post(
      "/collections",
      data
    );

    return response.data;
  },

  getMyCollections: async () => {
    const response = await api.get(
      "/collections/mine"
    );

    return response.data;
  },

  getUserCollections: async (username) => {
    const response = await api.get(
      `/collections/user/${username}`
    );

    return response.data;
  },

  getCollectionById: async (id) => {
    const response = await api.get(
      `/collections/${id}`
    );

    return response.data;
  },

  updateCollection: async (id, data) => {
    const response = await api.put(
      `/collections/${id}`,
      data
    );

    return response.data;
  },

  deleteCollection: async (id) => {
    const response = await api.delete(
      `/collections/${id}`
    );

    return response.data;
  },

  addPlaceToCollection: async (id, placeId) => {
    const response = await api.post(
      `/collections/${id}/places/${placeId}`
    );

    return response.data;
  },

  removePlaceFromCollection: async (id, placeId) => {
    const response = await api.delete(
      `/collections/${id}/places/${placeId}`
    );

    return response.data;
  },
};