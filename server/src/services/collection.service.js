const Collection = require("../models/collection.model");
const Place = require("../models/place.model");
const User = require("../models/user.model");

const createCollection = async (
  ownerId,
  { name, description, isPrivate }
) => {
  const existing = await Collection.findOne({
    owner: ownerId,
    name: name.trim(),
  });

  if (existing) {
    throw new Error(
      "You already have a collection with that name."
    );
  }

  const collection = await Collection.create({
    owner: ownerId,
    name: name.trim(),
    description: description || "",
    isPrivate: Boolean(isPrivate),
  });

  return collection;
};

const getMyCollections = async (ownerId) => {
  const collections = await Collection.find({
    owner: ownerId,
  })
    .populate({
      path: "places",
      select: "name images",
      options: { limit: 4 },
    })
    .sort({ updatedAt: -1 });

  return collections;
};

const getUserCollections = async (
  username,
  viewerId
) => {
  const user = await User.findOne({ username });

  if (!user) {
    throw new Error("User not found.");
  }

  const isSelf =
    viewerId && viewerId.toString() === user._id.toString();

  const filter = { owner: user._id };

  if (!isSelf) {
    filter.isPrivate = false;
  }

  const collections = await Collection.find(filter)
    .populate({
      path: "places",
      select: "name images",
      options: { limit: 4 },
    })
    .sort({ updatedAt: -1 });

  return collections;
};

const getCollectionById = async (id, viewerId) => {
  const collection = await Collection.findById(id)
    .populate("owner", "fullName username avatar")
    .populate({
      path: "places",
      populate: {
        path: "createdBy",
        select: "fullName username avatar",
      },
    });

  if (!collection) {
    throw new Error("Collection not found.");
  }

  const isSelf =
    viewerId &&
    viewerId.toString() === collection.owner._id.toString();

  if (collection.isPrivate && !isSelf) {
    throw new Error(
      "This collection is private."
    );
  }

  return collection;
};

const assertOwnership = (collection, userId) => {
  if (
    collection.owner.toString() !== userId.toString()
  ) {
    throw new Error(
      "You don't have permission to modify this collection."
    );
  }
};

const updateCollection = async (
  id,
  userId,
  { name, description, isPrivate }
) => {
  const collection = await Collection.findById(id);

  if (!collection) {
    throw new Error("Collection not found.");
  }

  assertOwnership(collection, userId);

  if (name !== undefined) collection.name = name.trim();
  if (description !== undefined)
    collection.description = description;
  if (isPrivate !== undefined)
    collection.isPrivate = Boolean(isPrivate);

  await collection.save();

  return collection;
};

const deleteCollection = async (id, userId) => {
  const collection = await Collection.findById(id);

  if (!collection) {
    throw new Error("Collection not found.");
  }

  assertOwnership(collection, userId);

  await collection.deleteOne();

  return { deleted: true };
};

const addPlaceToCollection = async (
  id,
  userId,
  placeId
) => {
  const collection = await Collection.findById(id);

  if (!collection) {
    throw new Error("Collection not found.");
  }

  assertOwnership(collection, userId);

  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found.");
  }

  const alreadyIn = collection.places.some(
    (p) => p.toString() === placeId.toString()
  );

  if (alreadyIn) {
    throw new Error(
      "This place is already in the collection."
    );
  }

  collection.places.push(placeId);

  await collection.save();

  return collection;
};

const removePlaceFromCollection = async (
  id,
  userId,
  placeId
) => {
  const collection = await Collection.findById(id);

  if (!collection) {
    throw new Error("Collection not found.");
  }

  assertOwnership(collection, userId);

  collection.places = collection.places.filter(
    (p) => p.toString() !== placeId.toString()
  );

  await collection.save();

  return collection;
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