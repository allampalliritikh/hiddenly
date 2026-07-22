const Place = require("../models/place.model");
const Experience = require("../models/experience.model");
const notificationService = require("./notification.service");

// Create Place
const createPlace = async (
  placeData,
  userId,
  images = []
) => {
  const data = {
    ...placeData,
    createdBy: userId,
    images,
  };

  if (
    placeData.latitude &&
    placeData.longitude
  ) {
    data.location = {
      latitude: Number(placeData.latitude),
      longitude: Number(placeData.longitude),
    };

    delete data.latitude;
    delete data.longitude;
  }

  if (typeof placeData.mustTry === "string") {
    data.mustTry = JSON.parse(placeData.mustTry);
  }

  if (typeof placeData.hiddenTips === "string") {
    data.hiddenTips = JSON.parse(placeData.hiddenTips);
  }

  data.photographyScore = Number(
    placeData.photographyScore || 5
  );

  data.googleMapsUrl =
    placeData.googleMapsUrl || "";

  data.parking =
    placeData.parking === "true";

  data.wifi =
    placeData.wifi === "true";

  data.accessibility =
    placeData.accessibility === "true";

  data.familyFriendly =
    placeData.familyFriendly === "true";

  data.dateFriendly =
    placeData.dateFriendly === "true";

  data.petFriendly =
    placeData.petFriendly === "true";

  return await Place.create(data);
};

// Get All Places
const getAllPlaces = async () => {
  const places = await Place.find().populate(
    "createdBy",
    "fullName username avatar"
  );

  const placesWithStats = await Promise.all(
    places.map(async (place) => {
      const experiences = await Experience.find({
        place: place._id,
      });

      const totalReviews = experiences.length;

      const averageRating =
        totalReviews > 0
          ? Number(
              (
                experiences.reduce(
                  (sum, exp) => sum + exp.rating,
                  0
                ) / totalReviews
              ).toFixed(1)
            )
          : 0;

      const obj = place.toObject();

      return {
        ...obj,
        averageRating,
        totalReviews,
        likes: obj.likedBy?.length || 0,
        saves: obj.savedBy?.length || 0,
      };
    })
  );

  return placesWithStats;
};

// Search Places
const searchPlaces = async (query) => {
  const filter = {};

  if (query.q) {
    filter.$or = [
      {
        name: {
          $regex: query.q,
          $options: "i",
        },
      },
      {
        city: {
          $regex: query.city || query.q,
          $options: "i",
        },
      },
      {
        state: {
          $regex: query.q,
          $options: "i",
        },
      },
      {
        category: {
          $regex: query.q,
          $options: "i",
        },
      },
      {
        description: {
          $regex: query.q,
          $options: "i",
        },
      },
    ];
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.city) {
    filter.city = {
      $regex: query.city,
      $options: "i",
    };
  }

  if (query.budget) {
    filter.budget = query.budget;
  }

  const places = await Place.find(filter).populate(
    "createdBy",
    "fullName username avatar"
  );

  const placesWithStats = await Promise.all(
    places.map(async (place) => {
      const experiences = await Experience.find({
        place: place._id,
      });

      const totalReviews = experiences.length;

      const averageRating =
        totalReviews > 0
          ? Number(
              (
                experiences.reduce(
                  (sum, exp) => sum + exp.rating,
                  0
                ) / totalReviews
              ).toFixed(1)
            )
          : 0;

      const obj = place.toObject();

      return {
        ...obj,
        averageRating,
        totalReviews,
        likes: obj.likedBy?.length || 0,
        saves: obj.savedBy?.length || 0,
      };
    })
  );

  return placesWithStats;
};

// Get Place By ID
const getPlaceById = async (id) => {
  const place = await Place.findById(id).populate(
    "createdBy",
    "fullName username avatar"
  );

  if (!place) {
    return null;
  }

  const experiences = await Experience.find({
    place: id,
  });

  const totalReviews = experiences.length;

  const averageRating =
    totalReviews > 0
      ? Number(
          (
            experiences.reduce(
              (sum, exp) => sum + exp.rating,
              0
            ) / totalReviews
          ).toFixed(1)
        )
      : 0;

  const obj = place.toObject();

  return {
    ...obj,
    averageRating,
    totalReviews,
  };
};

// Update Place
const updatePlace = async (
  id,
  data,
  userId,
  newImages = []
) => {
  const place = await Place.findById(id);

  if (!place) {
    throw new Error("Place not found");
  }

  if (place.createdBy.toString() !== userId.toString()) {
    throw new Error(
      "You are not authorized to update this place"
    );
  }

  place.name = data.name;
  place.category = data.category;
  place.description = data.description;
  place.address = data.address;
  place.city = data.city;
  place.state = data.state;
  place.country = data.country;

  place.budget = data.budget;
  place.bestTime = data.bestTime;

  place.googleMapsUrl = data.googleMapsUrl || "";

  place.photographyScore = Number(
    data.photographyScore || 5
  );

  place.parking = data.parking === "true";
  place.wifi = data.wifi === "true";
  place.accessibility =
    data.accessibility === "true";
  place.familyFriendly =
    data.familyFriendly === "true";
  place.dateFriendly =
    data.dateFriendly === "true";
  place.petFriendly =
    data.petFriendly === "true";

  place.mustTry =
    typeof data.mustTry === "string"
      ? JSON.parse(data.mustTry)
      : data.mustTry || [];

  place.hiddenTips =
    typeof data.hiddenTips === "string"
      ? JSON.parse(data.hiddenTips)
      : data.hiddenTips || [];

  if (data.latitude && data.longitude) {
    place.location = {
      latitude: Number(data.latitude),
      longitude: Number(data.longitude),
    };
  }

let existingImages = [];

if (data.existingImages) {
  existingImages =
    typeof data.existingImages === "string"
      ? JSON.parse(data.existingImages)
      : data.existingImages;
}

place.images = [
  ...existingImages,
  ...newImages,
];

  await place.save();

  return await Place.findById(id).populate(
    "createdBy",
    "fullName username avatar"
  );
};

// Delete Place
const deletePlace = async (
  id,
  userId
) => {
  const place = await Place.findById(id);

  if (!place) {
    throw new Error("Place not found");
  }

  if (
    place.createdBy.toString() !==
    userId.toString()
  ) {
    throw new Error(
      "You are not authorized to delete this place"
    );
  }

  await place.deleteOne();

  return true;
};

// Toggle Save
const toggleSavePlace = async (
  placeId,
  userId
) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found");
  }

  const alreadySaved = place.savedBy.some(
    (id) => id.toString() === userId.toString()
  );

  if (alreadySaved) {
    place.savedBy = place.savedBy.filter(
      (id) =>
        id.toString() !== userId.toString()
    );
  } else {
    place.savedBy.push(userId);
  }

  place.saves = place.savedBy.length;

  await place.save();

  return {
    saves: place.saves,
    isSaved: !alreadySaved,
  };
};

// Get Saved Places
const getSavedPlaces = async (userId) => {
  return await Place.find({
    savedBy: userId,
  }).populate(
    "createdBy",
    "fullName username avatar"
  );
};

// Toggle Like
const toggleLikePlace = async (
  placeId,
  userId
) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found");
  }

  const alreadyLiked = place.likedBy.some(
    (id) => id.toString() === userId.toString()
  );

  if (alreadyLiked) {
    place.likedBy = place.likedBy.filter(
      (id) =>
        id.toString() !== userId.toString()
    );
  } else {
    place.likedBy.push(userId);

    await notificationService.createNotification({
      recipient: place.createdBy,
      sender: userId,
      type: "place_like",
      place: place._id,
    });
  }

  place.likes = place.likedBy.length;

  await place.save();

  return {
    likes: place.likes,
    isLiked: !alreadyLiked,
  };
};

module.exports = {
  createPlace,
  getAllPlaces,
  searchPlaces,
  getPlaceById,
  updatePlace,
  deletePlace,
  toggleSavePlace,
  getSavedPlaces,
  toggleLikePlace,
};