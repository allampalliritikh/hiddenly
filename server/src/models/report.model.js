const mongoose = require("mongoose");

const REPORT_REASONS = [
  "Spam",
  "Inappropriate Content",
  "Fake Information",
  "Offensive Behavior",
  "Copyright Violation",
  "Other",
];

const reportSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    targetType: {
      type: String,
      enum: ["Place", "Experience"],
      required: true,
    },

    // refPath lets this populate against either the
    // Place or Experience collection depending on
    // targetType, without needing two separate schemas.
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "targetType",
    },

    reason: {
      type: String,
      enum: REPORT_REASONS,
      required: true,
    },

    description: {
      type: String,
      default: "",
      maxlength: 500,
    },

    status: {
      type: String,
      enum: ["pending", "reviewed", "dismissed"],
      default: "pending",
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent the same user from spamming duplicate
// reports on the exact same target.
reportSchema.index(
  { reporter: 1, targetType: 1, targetId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Report", reportSchema);
module.exports.REPORT_REASONS = REPORT_REASONS;