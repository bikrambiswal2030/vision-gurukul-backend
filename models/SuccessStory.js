const mongoose = require("mongoose");

const successStorySchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
    },

    course: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    videoType: {
      type: String,
      enum: ["upload", "youtube"],
      required: true,
    },

    videoUrl: {
      type: String,
      default: "",
    },

    videoFile: {
      type: String,
      default: "",
    },

    rating: {
      type: Number,
      default: 5,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "SuccessStory",
  successStorySchema
);