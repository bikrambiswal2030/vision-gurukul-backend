const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["super_admin", "admin", "sub_admin"],
      default: "admin",
    },

    permissions: {
      dashboard: { type: Boolean, default: true },
      courses: { type: Boolean, default: false },
      admissions: { type: Boolean, default: false },
      contacts: { type: Boolean, default: false },
      gallery: { type: Boolean, default: false },
      testimonials: { type: Boolean, default: false },
      successStories: { type: Boolean, default: false },
      settings: { type: Boolean, default: false },
      users: { type: Boolean, default: false },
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

module.exports = mongoose.model("User", userSchema);