const Place = require("../models/place.model");
const Experience = require("../models/experience.model");
const User = require("../models/user.model");
const notificationService = require("./notification.service");
const gamificationService = require("./gamification.service");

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

// Explore Places (advanced filters + sort + pagination)
const explorePlaces = async (query) => {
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
          $regex: query.q,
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
    filter.budget = {
      $regex: query.budget,
      $options: "i",
    };
  }

  const places = await Place.find(filter).populate(
    "createdBy",
    "fullName username avatar"
  );

  let placesWithStats = await Promise.all(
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

  // Minimum Rating Filter
  const minRating = Number(query.minRating);

  if (minRating > 0) {
    placesWithStats = placesWithStats.filter(
      (place) => place.averageRating >= minRating
    );
  }

  // Sorting
  const sort = query.sort || "newest";

  const sorters = {
    newest: (a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt),

    oldest: (a, b) =>
      new Date(a.createdAt) - new Date(b.createdAt),

    rating: (a, b) =>
      b.averageRating - a.averageRating,

    popular: (a, b) => b.likes - a.likes,

    name_asc: (a, b) =>
      a.name.localeCompare(b.name),
  };

  placesWithStats.sort(
    sorters[sort] || sorters.newest
  );

  // Pagination
  const page = Math.max(
    1,
    parseInt(query.page) || 1
  );

  const limit = Math.min(
    50,
    Math.max(1, parseInt(query.limit) || 12)
  );

  const total = placesWithStats.length;
  const totalPages = Math.max(
    1,
    Math.ceil(total / limit)
  );

  const start = (page - 1) * limit;

  const paginated = placesWithStats.slice(
    start,
    start + limit
  );

  return {
    places: paginated,
    total,
    page,
    totalPages,
    hasMore: page < totalPages,
  };
};

// Search Places (legacy - kept for existing callers)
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

// Similar Places (same category or city, excluding itself)
const getSimilarPlaces = async (placeId) => {
  const place = await Place.findById(placeId);

  if (!place) {
    throw new Error("Place not found.");
  }

  const similar = await Place.find({
    _id: { $ne: place._id },
    $or: [
      { category: place.category },
      { city: place.city },
    ],
  })
    .populate(
      "createdBy",
      "fullName username avatar"
    )
    .limit(8);

  // Prioritize same-category matches over same-city-only
  const sorted = similar.sort((a, b) => {
    const aScore =
      a.category === place.category ? 1 : 0;
    const bScore =
      b.category === place.category ? 1 : 0;

    return bScore - aScore;
  });

  const withStats = await Promise.all(
    sorted.slice(0, 6).map(async (p) => {
      const experiences = await Experience.find({
        place: p._id,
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

      const obj = p.toObject();

      return {
        ...obj,
        averageRating,
        totalReviews,
        likes: obj.likedBy?.length || 0,
        saves: obj.savedBy?.length || 0,
      };
    })
  );

  return withStats;
};

// Haversine distance in kilometers between two lat/lng points
const haversineKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

// Nearby Places (within a radius, sorted by distance)
const getNearbyPlaces = async (
  lat,
  lng,
  radiusKm = 10
) => {
  const latitude = Number(lat);
  const longitude = Number(lng);
  const radius = Number(radiusKm) || 10;

  if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
    throw new Error(
      "Valid latitude and longitude are required."
    );
  }

  const places = await Place.find({
    "location.latitude": { $exists: true, $ne: null },
    "location.longitude": { $exists: true, $ne: null },
  }).populate(
    "createdBy",
    "fullName username avatar"
  );

  const withDistance = places
    .map((place) => {
      const obj = place.toObject();

      const distanceKm = haversineKm(
        latitude,
        longitude,
        obj.location.latitude,
        obj.location.longitude
      );

      return { ...obj, distanceKm };
    })
    .filter((p) => p.distanceKm <= radius)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  return withDistance;
};

// Trending Places — ranked by recent engagement
// (likes, saves, and fresh experiences), not just raw
// popularity, so the list actually shifts over time.
const getTrendingPlaces = async (limit = 8) => {
  const thirtyDaysAgo = new Date(
    Date.now() - 30 * 24 * 60 * 60 * 1000
  );

  const places = await Place.find().populate(
    "createdBy",
    "fullName username avatar"
  );

  const withScores = await Promise.all(
    places.map(async (place) => {
      const recentExperienceCount =
        await Experience.countDocuments({
          place: place._id,
          createdAt: { $gte: thirtyDaysAgo },
        });

      const totalExperiences =
        await Experience.countDocuments({
          place: place._id,
        });

      const experiences = await Experience.find({
        place: place._id,
      }).select("rating");

      const averageRating =
        experiences.length > 0
          ? Number(
              (
                experiences.reduce(
                  (sum, e) => sum + e.rating,
                  0
                ) / experiences.length
              ).toFixed(1)
            )
          : 0;

      const likes = place.likedBy?.length || 0;
      const saves = place.savedBy?.length || 0;

      // Recent activity is weighted heaviest, so a place
      // that's picking up steam right now outranks an
      // old place with a big but stale like count.
      const trendingScore =
        likes * 1 +
        saves * 1.5 +
        recentExperienceCount * 4 +
        averageRating * 2;

      const obj = place.toObject();

      return {
        ...obj,
        likes,
        saves,
        averageRating,
        totalReviews: totalExperiences,
        trendingScore,
      };
    })
  );

  return withScores
    .sort((a, b) => b.trendingScore - a.trendingScore)
    .slice(0, limit);
};

// Personalized Places — based on the user's stated
// interests plus the categories of places they've
// already liked, saved, or written about, excluding
// places they've already engaged with.
const getPersonalizedPlaces = async (
  userId,
  limit = 8
) => {
  const user = await User.findById(userId).select(
    "interests savedPlaces"
  );

  if (!user) {
    throw new Error("User not found.");
  }

  const likedPlaces = await Place.find({
    likedBy: userId,
  }).select("category");

  const experiencedPlaceIds = await Experience.find({
    user: userId,
  }).distinct("place");

  const engagedCategories = new Set([
    ...(user.interests || []).map((i) =>
      i.toLowerCase()
    ),
    ...likedPlaces.map((p) =>
      p.category?.toLowerCase()
    ),
  ]);

  const excludeIds = [
    ...(user.savedPlaces || []),
    ...likedPlaces.map((p) => p._id),
    ...experiencedPlaceIds,
  ];

  let candidates = [];

  if (engagedCategories.size > 0) {
    candidates = await Place.find({
      _id: { $nin: excludeIds },
      category: {
        $in: Array.from(engagedCategories).map(
          (c) =>
            new RegExp(
              `^${c.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
              )}$`,
              "i"
            )
        ),
      },
    })
      .populate("createdBy", "fullName username avatar")
      .limit(limit * 2);
  }

  // Not enough personalized matches yet — top up with
  // generally well-liked places so the section is never
  // empty for newer users.
  if (candidates.length < limit) {
    const fallback = await Place.find({
      _id: {
        $nin: [
          ...excludeIds,
          ...candidates.map((c) => c._id),
        ],
      },
    })
      .populate("createdBy", "fullName username avatar")
      .sort({ createdAt: -1 })
      .limit(limit - candidates.length);

    candidates = [...candidates, ...fallback];
  }

  const withStats = await Promise.all(
    candidates.slice(0, limit).map(async (place) => {
      const experiences = await Experience.find({
        place: place._id,
      }).select("rating");

      const averageRating =
        experiences.length > 0
          ? Number(
              (
                experiences.reduce(
                  (sum, e) => sum + e.rating,
                  0
                ) / experiences.length
              ).toFixed(1)
            )
          : 0;

      const obj = place.toObject();

      return {
        ...obj,
        averageRating,
        totalReviews: experiences.length,
        likes: obj.likedBy?.length || 0,
        saves: obj.savedBy?.length || 0,
      };
    })
  );

  return withStats;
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

    // Fire-and-forget: never let a gamification hiccup
    // break the actual like action.
    gamificationService
      .awardXp(place.createdBy, "RECEIVE_PLACE_LIKE")
      .catch((err) =>
        console.error("XP award failed:", err.message)
      );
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
  explorePlaces,
  searchPlaces,
  getPlaceById,
  getSimilarPlaces,
  getNearbyPlaces,
  getTrendingPlaces,
  getPersonalizedPlaces,
  updatePlace,
  deletePlace,
  toggleSavePlace,
  getSavedPlaces,
  toggleLikePlace,
};