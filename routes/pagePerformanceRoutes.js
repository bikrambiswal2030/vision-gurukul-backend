const express = require("express");
const router = express.Router();

const {
  trackPerformance,
  getDashboard,
  getPerformanceTrend,
  getTopPages,
  getSlowPages,
  getPerformanceList,
} = require("../controllers/pagePerformanceController");

/* ===========================================================
   Track Page Performance
=========================================================== */

router.post("/track", trackPerformance);

/* ===========================================================
   Dashboard Cards
=========================================================== */

router.get("/dashboard", getDashboard);

/* ===========================================================
   Performance Trend
=========================================================== */

router.get("/trends", getPerformanceTrend);

/* ===========================================================
   Top Performing Pages
=========================================================== */

router.get("/top-pages", getTopPages);

/* ===========================================================
   Slow Pages
=========================================================== */

router.get("/slow-pages", getSlowPages);

/* ===========================================================
   Performance List
=========================================================== */

router.get("/list", getPerformanceList);

module.exports = router;