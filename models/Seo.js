const mongoose = require("mongoose");

const seoSchema = new mongoose.Schema(
  {
    metaTitle: {
      type: String,
      default: "",
    },

    metaDescription: {
      type: String,
      default: "",
    },

    metaKeywords: {
      type: String,
      default: "",
    },

    canonicalUrl: {
      type: String,
      default: "",
    },

    googleAnalyticsId: {
      type: String,
      default: "",
    },

    googleSearchConsole: {
      type: String,
      default: "",
    },

    robots: {
      type: String,
      default: "index, follow",
    },

    author: {
      type: String,
      default: "Vision Gurukul",
    },

    ogTitle: {
      type: String,
      default: "",
    },

    ogDescription: {
      type: String,
      default: "",
    },

    ogImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("SEO", seoSchema);