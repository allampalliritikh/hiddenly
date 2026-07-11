const Place = require("../models/place.model");

const createPlace = async (placeData, userId, images = []) => {
  return await Place.create({
    ...placeData,
    images,
    createdBy: userId,
  });
};

const getAllPlaces = async () => {
  return await Place.find().populate(
    "createdBy",
    "fullName username avatar"
  );
};

const getPlaceById = async (id) => {
  return await Place.findById(id).populate(
    "createdBy",
    "fullName username avatar"
  );
};

const updatePlace = async (id, data, userId) => {
  const place = await Place.findById(id);

  if (!place) {
    throw new Error("Place not found");
  }

  if (place.createdBy.toString() !== userId.toString()) {
    throw new Error("You are not authorized to update this place");
  }

  Object.assign(place, data);

  await place.save();

  return place;
};

const deletePlace = async (id, userId) => {
  const place = await Place.findById(id);

  if (!place) {
    throw new Error("Place not found");
  }

  if (place.createdBy.toString() !== userId.toString()) {
    throw new Error("You are not authorized to delete this place");
  }

  await place.deleteOne();

  return true;
};

module.exports = {
  createPlace,
  getAllPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
};