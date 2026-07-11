const Place = require("../models/place.model");
const User = require("../models/user.model");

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

const searchPlaces = async (query) => {
  const filter = {};

  if (query.name) {
    filter.name = {
      $regex: query.name,
      $options: "i",
    };
  }

  if (query.city) {
    filter.city = {
      $regex: query.city,
      $options: "i",
    };
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.budget) {
    filter.budget = query.budget;
  }

  return await Place.find(filter).populate(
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

// ⭐ Save Place
const savePlace = async (placeId, userId) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found");
  }

  const user = await User.findById(userId);

  if (user.savedPlaces.includes(placeId)) {
    throw new Error("Place already saved");
  }

  user.savedPlaces.push(placeId);
  place.saves += 1;

  await user.save();
  await place.save();

  return user;
};

// ⭐ Unsave Place
const unsavePlace = async (placeId, userId) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found");
  }

  const user = await User.findById(userId);

  user.savedPlaces = user.savedPlaces.filter(
    (id) => id.toString() !== placeId
  );

  if (place.saves > 0) {
    place.saves -= 1;
  }

  await user.save();
  await place.save();

  return user;
};

// ⭐ Get Saved Places
const getSavedPlaces = async (userId) => {
  const user = await User.findById(userId).populate(
    "savedPlaces"
  );

  return user.savedPlaces;
};

// ❤️ Like Place
const likePlace = async (placeId, userId) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found");
  }

  const user = await User.findById(userId);

  if (user.likedPlaces.includes(placeId)) {
    throw new Error("Place already liked");
  }

  user.likedPlaces.push(placeId);
  place.likes += 1;

  await user.save();
  await place.save();

  return place;
};

// 💔 Unlike Place
const unlikePlace = async (placeId, userId) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found");
  }

  const user = await User.findById(userId);

  user.likedPlaces = user.likedPlaces.filter(
    (id) => id.toString() !== placeId
  );

  if (place.likes > 0) {
    place.likes -= 1;
  }

  await user.save();
  await place.save();

  return place;
};

module.exports = {
  createPlace,
  getAllPlaces,
  searchPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
  savePlace,
  unsavePlace,
  getSavedPlaces,
  likePlace,
  unlikePlace,
};