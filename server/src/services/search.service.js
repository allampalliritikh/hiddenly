const User = require("../models/user.model");
const Place = require("../models/place.model");
const Experience = require("../models/experience.model");

// Quick search — a handful of top results per category,
// meant for a live dropdown as the person types.
const globalSearch = async (query, limit = 5) => {
  if (!query || !query.trim()) {
    return { users: [], places: [], experiences: [] };
  }

  const regex = { $regex: query, $options: "i" };

  // A cafe's name usually isn't repeated inside every
  // review written about it — so matching experiences
  // only against their own title/story would silently
  // hide every creator whose review didn't happen to
  // type the place's name. Find matching places first,
  // then treat "belongs to one of those places" as an
  // equally valid match.
  const matchingPlaceIds = await Place.find({
    name: regex,
  }).distinct("_id");

  const experienceFilter = {
    $or: [
      { title: regex },
      { story: regex },
      { place: { $in: matchingPlaceIds } },
    ],
  };

  const [users, places, experiences] = await Promise.all([
    User.find({
      $or: [{ fullName: regex }, { username: regex }],
    })
      .select("fullName username avatar bio")
      .limit(limit),

    Place.find({
      $or: [
        { name: regex },
        { city: regex },
        { state: regex },
        { category: regex },
      ],
    })
      .select("name city state category images")
      .limit(limit),

    Experience.find(experienceFilter)
      .populate("place", "name")
      .populate("user", "fullName username avatar")
      .select("title story rating images place user")
      .sort({ createdAt: -1 })
      .limit(limit),
  ]);

  return { users, places, experiences };
};

// Full search — paginated results for a single category,
// meant for the dedicated search results page.
const searchByType = async (
  query,
  type,
  page = 1,
  limit = 12
) => {
  if (!query || !query.trim()) {
    return { results: [], total: 0, page, totalPages: 1 };
  }

  const regex = { $regex: query, $options: "i" };
  const skip = (page - 1) * limit;

  let filter;
  let Model;
  let populateFields = null;
  let selectFields = null;

  if (type === "users") {
    Model = User;
    filter = {
      $or: [{ fullName: regex }, { username: regex }],
    };
    selectFields = "fullName username avatar bio";
  } else if (type === "places") {
    Model = Place;
    filter = {
      $or: [
        { name: regex },
        { city: regex },
        { state: regex },
        { category: regex },
      ],
    };
  } else if (type === "experiences") {
    Model = Experience;

    const matchingPlaceIds = await Place.find({
      name: regex,
    }).distinct("_id");

    filter = {
      $or: [
        { title: regex },
        { story: regex },
        { place: { $in: matchingPlaceIds } },
      ],
    };
    populateFields = [
      { path: "place", select: "name" },
      {
        path: "user",
        select: "fullName username avatar",
      },
    ];
  } else {
    throw new Error("Invalid search type.");
  }

  let queryBuilder = Model.find(filter);

  if (selectFields) {
    queryBuilder = queryBuilder.select(selectFields);
  }

  if (populateFields) {
    populateFields.forEach((p) => {
      queryBuilder = queryBuilder.populate(p);
    });
  }

  const [results, total] = await Promise.all([
    queryBuilder
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Model.countDocuments(filter),
  ]);

  return {
    results,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
};

module.exports = { globalSearch, searchByType };