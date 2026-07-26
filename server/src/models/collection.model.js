const mongoose = require("mongoose");

const collectionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },

    description: {
      type: String,
      default: "",
      maxlength: 300,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    places: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Place",
      },
    ],

    isPrivate: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// A user shouldn't have two collections with the exact
// same name — keeps their own list unambiguous.
collectionSchema.index(
  { owner: 1, name: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "Collection",
  collectionSchema
);