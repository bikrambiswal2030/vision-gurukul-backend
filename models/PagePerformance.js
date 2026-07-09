const mongoose = require("mongoose");

const pagePerformanceSchema = new mongoose.Schema(
  {
    /* ===========================================================
       Session Information
    =========================================================== */

    sessionId: {
      type: String,
      required: true,
    },

    /* ===========================================================
       Page Information
    =========================================================== */

    page: {
      type: String,
      required: true,
    },

    pageTitle: {
      type: String,
      default: "",
    },

    /* ===========================================================
       Performance Metrics (Milliseconds)
    =========================================================== */

    loadTime: {
      type: Number,
      default: 0,
    },

    domLoad: {
      type: Number,
      default: 0,
    },

    firstPaint: {
      type: Number,
      default: 0,
    },

    firstContentfulPaint: {
      type: Number,
      default: 0,
    },

    largestContentfulPaint: {
      type: Number,
      default: 0,
    },

    firstInputDelay: {
      type: Number,
      default: 0,
    },

    timeToFirstByte: {
      type: Number,
      default: 0,
    },

    cumulativeLayoutShift: {
      type: Number,
      default: 0,
    },

    /* ===========================================================
       User Behaviour
    =========================================================== */

    scrollDepth: {
      type: Number,
      default: 0,
    },

    engagementTime: {
      type: Number,
      default: 0,
    },

    clicks: {
      type: Number,
      default: 0,
    },

    pagesVisited: {
      type: Number,
      default: 1,
    },

    /* ===========================================================
       Session Status
    =========================================================== */

    bounced: {
      type: Boolean,
      default: false,
    },

    exitPage: {
      type: Boolean,
      default: false,
    },

    /* ===========================================================
       Device Information
    =========================================================== */

    deviceType: {
      type: String,
      enum: ["Desktop", "Mobile", "Tablet"],
      default: "Desktop",
    },

    browser: {
      type: String,
      default: "",
    },

    os: {
      type: String,
      default: "",
    },

    screenWidth: {
      type: Number,
      default: 0,
    },

    screenHeight: {
      type: Number,
      default: 0,
    },

    /* ===========================================================
       Network Information
    =========================================================== */

    connectionType: {
      type: String,
      default: "",
    },

    effectiveType: {
      type: String,
      default: "",
    },

    downlink: {
      type: Number,
      default: 0,
    },

    rtt: {
      type: Number,
      default: 0,
    },

    /* ===========================================================
       Visitor Reference
    =========================================================== */

    visitorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Visitor",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

/* ===========================================================
   Indexes
=========================================================== */

// Session & Page
pagePerformanceSchema.index({ sessionId: 1 });
pagePerformanceSchema.index({ page: 1 });

// Analytics
pagePerformanceSchema.index({ createdAt: -1 });
pagePerformanceSchema.index({ loadTime: -1 });
pagePerformanceSchema.index({ browser: 1 });
pagePerformanceSchema.index({ deviceType: 1 });
pagePerformanceSchema.index({ bounced: 1 });
pagePerformanceSchema.index({ exitPage: 1 });

// Compound Indexes
pagePerformanceSchema.index({ page: 1, createdAt: -1 });
pagePerformanceSchema.index({ sessionId: 1, page: 1 });

module.exports = mongoose.model(
  "PagePerformance",
  pagePerformanceSchema
);