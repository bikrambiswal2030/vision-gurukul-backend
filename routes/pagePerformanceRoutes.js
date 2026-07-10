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
/**
 * @swagger
 * tags:
 *   - name: Performance Analytics
 *     description: Website Performance Monitoring APIs
 */

/**
 * @swagger
 * /api/performance/track:
 *   post:
 *     summary: Track page performance
 *     tags: [Performance Analytics]
 *     description: Store Core Web Vitals and page performance metrics.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               page:
 *                 type: string
 *                 example: "/home"
 *               loadTime:
 *                 type: number
 *                 example: 1.42
 *               cls:
 *                 type: number
 *                 example: 0.02
 *               fid:
 *                 type: number
 *                 example: 15
 *               lcp:
 *                 type: number
 *                 example: 2200
 *               fcp:
 *                 type: number
 *                 example: 1200
 *               ttfb:
 *                 type: number
 *                 example: 150
 *     responses:
 *       201:
 *         description: Performance Tracked Successfully
 *       500:
 *         description: Internal Server Error
 */
router.post("/track", trackPerformance);

/* ===========================================================
   Dashboard Cards
=========================================================== */

/**
 * @swagger
 * /api/performance/dashboard:
 *   get:
 *     summary: Get Performance Dashboard
 *     tags: [Performance Analytics]
 *     responses:
 *       200:
 *         description: Dashboard Analytics
 *       500:
 *         description: Internal Server Error
 */
router.get("/dashboard", getDashboard);

/* ===========================================================
   Performance Trend
=========================================================== */

/**
 * @swagger
 * /api/performance/trends:
 *   get:
 *     summary: Get Performance Trend
 *     tags: [Performance Analytics]
 *     responses:
 *       200:
 *         description: Performance Trend Data
 *       500:
 *         description: Internal Server Error
 */
router.get("/trends", getPerformanceTrend);

/* ===========================================================
   Top Performing Pages
=========================================================== */

/**
 * @swagger
 * /api/performance/top-pages:
 *   get:
 *     summary: Get Top Performing Pages
 *     tags: [Performance Analytics]
 *     responses:
 *       200:
 *         description: Top Performing Pages
 *       500:
 *         description: Internal Server Error
 */

router.get("/top-pages", getTopPages);

/* ===========================================================
   Slow Pages
=========================================================== */
/**
 * @swagger
 * /api/performance/slow-pages:
 *   get:
 *     summary: Get Slow Performing Pages
 *     tags: [Performance Analytics]
 *     responses:
 *       200:
 *         description: Slow Pages
 *       500:
 *         description: Internal Server Error
 */

router.get("/slow-pages", getSlowPages);

/* ===========================================================
   Performance List
=========================================================== */
/**
 * @swagger
 * /api/performance/list:
 *   get:
 *     summary: Get Performance Records
 *     tags: [Performance Analytics]
 *     responses:
 *       200:
 *         description: Performance Records List
 *       500:
 *         description: Internal Server Error
 */
router.get("/list", getPerformanceList);

module.exports = router;