const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    place: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Place",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    story: {
      type: String,
      required: true,
    },

    visitDate: {
      type: Date,
    },

    budgetSpent: {
      type: Number,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
    },

    mustTry: [
      {
        type: String,
      },
    ],

    tips: [
      {
        type: String,
      },
    ],

    images: [
      {
        url: String,
        publicId: String,
      },
    ],

    likedBy: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Experience",
  experienceSchema
);