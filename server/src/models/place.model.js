const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Cafe",
        "Restaurant",
        "Street Food",
        "Date Spot",
        "Photography Spot",
        "Sunrise Point",
        "Sunset Point",
        "Park",
        "Beach",
        "Market",
        "Event",
        "Other",
      ],
    },

    address: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      default: "India",
    },

    location: {
      latitude: Number,
      longitude: Number,
    },
    googleMapsUrl: {
  type: String,
  default: "",
},

    budget: {
      type: String,
    },

    bestTime: {
      type: String,
    },

    mustTry: [
      {
        type: String,
      },
    ],

    hiddenTips: [
      {
        type: String,
      },
    ],

    crowdLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    parking: {
      type: Boolean,
      default: false,
    },

    wifi: {
      type: Boolean,
      default: false,
    },

    accessibility: {
      type: Boolean,
      default: false,
    },

    familyFriendly: {
      type: Boolean,
      default: true,
    },

    dateFriendly: {
      type: Boolean,
      default: false,
    },

    petFriendly: {
      type: Boolean,
      default: false,
    },

    photographyScore: {
      type: Number,
      min: 1,
      max: 10,
      default: 5,
    },

    images: [
      {
        url: String,
        publicId: String,
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    savedBy: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
],

    isVerified: {
      type: Boolean,
      default: false,
    },

    likedBy: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
],

likes: {
  type: Number,
  default: 0,
},

    saves: {
      type: Number,
      default: 0,
    },

    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Place", placeSchema);