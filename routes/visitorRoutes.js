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

/**
 * @swagger
 * tags:
 *   - name: Visitor Analytics
 *     description: Website Visitor Analytics APIs
 */

/**
 * @swagger
 * /api/visitors/track:
 *   post:
 *     summary: Track a visitor
 *     tags: [Visitor Analytics]
 *     description: Store visitor analytics data.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               page:
 *                 type: string
 *                 example: /home
 *               device:
 *                 type: string
 *                 example: Desktop
 *               browser:
 *                 type: string
 *                 example: Chrome
 *               country:
 *                 type: string
 *                 example: India
 *               city:
 *                 type: string
 *                 example: Bhubaneswar
 *               ip:
 *                 type: string
 *                 example: 192.168.1.10
 *     responses:
 *       201:
 *         description: Visitor tracked successfully
 *       500:
 *         description: Internal Server Error
 */


router.post("/track", trackVisitor);
/**
 * @swagger
 * /api/visitors/dashboard:
 *   get:
 *     summary: Get visitor dashboard
 *     tags: [Visitor Analytics]
 *     responses:
 *       200:
 *         description: Dashboard statistics
 *       500:
 *         description: Internal Server Error
 */



router.get("/dashboard", getDashboard);

/**
 * @swagger
 * /api/visitors/trends:
 *   get:
 *     summary: Get visitor trends
 *     tags: [Visitor Analytics]
 *     responses:
 *       200:
 *         description: Visitor trend analytics
 *       500:
 *         description: Internal Server Error
 */
router.get("/trends", getVisitorTrend);

/**
 * @swagger
 * /api/visitors/devices:
 *   get:
 *     summary: Get device analytics
 *     tags: [Visitor Analytics]
 *     responses:
 *       200:
 *         description: Device analytics
 *       500:
 *         description: Internal Server Error
 */

router.get("/devices", getDeviceAnalytics);

/**
 * @swagger
 * /api/visitors/browsers:
 *   get:
 *     summary: Get browser analytics
 *     tags: [Visitor Analytics]
 *     responses:
 *       200:
 *         description: Browser analytics
 *       500:
 *         description: Internal Server Error
 */


router.get("/browsers", getBrowserAnalytics);
/**
 * @swagger
 * /api/visitors/pages:
 *   get:
 *     summary: Get top visited pages
 *     tags: [Visitor Analytics]
 *     responses:
 *       200:
 *         description: Top pages
 *       500:
 *         description: Internal Server Error
 */


router.get("/pages", getTopPages);
/**
 * @swagger
 * /api/visitors/recent:
 *   get:
 *     summary: Get recent visitors
 *     tags: [Visitor Analytics]
 *     responses:
 *       200:
 *         description: Recent visitors list
 *       500:
 *         description: Internal Server Error
 */


router.get("/recent", getRecentVisitors);

/**
 * @swagger
 * /api/visitors/list:
 *   get:
 *     summary: Get all visitors
 *     tags: [Visitor Analytics]
 *     responses:
 *       200:
 *         description: Complete visitor list
 *       500:
 *         description: Internal Server Error
 */

router.get("/list", getVisitors);

module.exports = router;