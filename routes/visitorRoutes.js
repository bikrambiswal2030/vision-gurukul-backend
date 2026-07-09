const express = require("express");
const router = express.Router();

const {
  trackVisitor,
  getDashboard,
  getVisitorTrend,
  getDeviceAnalytics,
  getBrowserAnalytics,
  getTopPages,
  getRecentVisitors,
  getVisitors,          // NEW
} = require("../controllers/visitorController");

/* ===========================================================
   Track Visitor
=========================================================== */

router.post("/track", trackVisitor);

/* ===========================================================
   Dashboard
=========================================================== */

router.get("/dashboard", getDashboard);

/* ===========================================================
   Visitor Trend
=========================================================== */

router.get("/trends", getVisitorTrend);

/* ===========================================================
   Device Analytics
=========================================================== */

router.get("/devices", getDeviceAnalytics);

/* ===========================================================
   Browser Analytics
=========================================================== */

router.get("/browsers", getBrowserAnalytics);

/* ===========================================================
   Top Pages
=========================================================== */

router.get("/pages", getTopPages);

/* ===========================================================
   Recent Visitors
=========================================================== */

router.get("/recent", getRecentVisitors);

/* ===========================================================
   Visitor List
=========================================================== */

router.get("/list", getVisitors);

module.exports = router;