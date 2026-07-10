const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    // Visitor Identity
    ipAddress: {
      type: String,
      required: true,
    },

    sessionId: {
      type: String,
      required: true,
    },

    // Website Page
    page: {
      type: String,
      default: "/",
    },

    pageTitle: {
      type: String,
      default: "",
    },

    // Location
    city: {
      type: String,
      default: "",
    },

    state: {
      type: String,
      default: "",
    },

    country: {
      type: String,
      default: "",
    },

    timezone: {
      type: String,
      default: "",
    },

    latitude: {
      type: Number,
      default: 0,
    },

    longitude: {
      type: Number,
      default: 0,
    },

    // Device Information
    deviceType: {
      type: String,
      enum: ["Desktop", "Mobile", "Tablet"],
      default: "Desktop",
    },

    browser: {
      type: String,
      default: "",
    },

    browserVersion: {
      type: String,
      default: "",
    },

    os: {
      type: String,
      default: "",
    },

    osVersion: {
      type: String,
      default: "",
    },

    screenWidth: Number,

    screenHeight: Number,

    language: {
      type: String,
      default: "",
    },

    userAgent: {
      type: String,
      default: "",
    },

    // Referral
    referrer: {
      type: String,
      default: "Direct",
    },

    source: {
      type: String,
      default: "Direct",
    },

    medium: {
      type: String,
      default: "",
    },

    campaign: {
      type: String,
      default: "",
    },

    // Session Analytics
    sessionDuration: {
      type: Number,
      default: 0,
    },

    pagesVisited: {
      type: Number,
      default: 1,
    },

    isBounce: {
      type: Boolean,
      default: true,
    },

    // Activity
    firstVisit: {
      type: Date,
      default: Date.now,
    },

    lastSeen: {
      type: Date,
      default: Date.now,
    },

    // Optional Login Information
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Conversion
    converted: {
      type: Boolean,
      default: false,
    },

    conversionType: {
      type: String,
      default: "",
    }
  },
  {
    timestamps: true,
  }
);

// Indexes
visitorSchema.index({ ipAddress: 1 });
visitorSchema.index({ sessionId: 1 });
visitorSchema.index({ createdAt: -1 });
visitorSchema.index({ page: 1 });
visitorSchema.index({ country: 1 });
visitorSchema.index({ state: 1 });
visitorSchema.index({ city: 1 });

module.exports = mongoose.model("Visitor", visitorSchema);