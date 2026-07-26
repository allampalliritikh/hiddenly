const collectionService = require("../services/collection.service");

const createCollection = async (req, res) => {
  try {
    const collection =
      await collectionService.createCollection(
        req.user._id,
        req.body
      );

    return res.status(201).json({
      success: true,
      message: "Collection created.",
      data: collection,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyCollections = async (req, res) => {
  try {
    const collections =
      await collectionService.getMyCollections(
        req.user._id
      );

    return res.status(200).json({
      success: true,
      data: collections,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUserCollections = async (req, res) => {
  try {
    const collections =
      await collectionService.getUserCollections(
        req.params.username,
        req.user?._id
      );

    return res.status(200).json({
      success: true,
      data: collections,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const getCollectionById = async (req, res) => {
  try {
    const collection =
      await collectionService.getCollectionById(
        req.params.id,
        req.user?._id
      );

    return res.status(200).json({
      success: true,
      data: collection,
    });
  } catch (error) {
    return res.status(
      error.message === "This collection is private."
        ? 403
        : 404
    ).json({
      success: false,
      message: error.message,
    });
  }
};

const updateCollection = async (req, res) => {
  try {
    const collection =
      await collectionService.updateCollection(
        req.params.id,
        req.user._id,
        req.body
      );

    return res.status(200).json({
      success: true,
      message: "Collection updated.",
      data: collection,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteCollection = async (req, res) => {
  try {
    await collectionService.deleteCollection(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Collection deleted.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const addPlaceToCollection = async (req, res) => {
  try {
    const collection =
      await collectionService.addPlaceToCollection(
        req.params.id,
        req.user._id,
        req.params.placeId
      );

    return res.status(200).json({
      success: true,
      message: "Place added to collection.",
      data: collection,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const removePlaceFromCollection = async (req, res) => {
  try {
    const collection =
      await collectionService.removePlaceFromCollection(
        req.params.id,
        req.user._id,
        req.params.placeId
      );

    return res.status(200).json({
      success: true,
      message: "Place removed from collection.",
      data: collection,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createCollection,
  getMyCollections,
  getUserCollections,
  getCollectionById,
  updateCollection,
  deleteCollection,
  addPlaceToCollection,
  removePlaceFromCollection,
};