const express = require("express");

const {
  getDashboardStats,
} = require("../controllers/dashboardController");

const router = express.Router();
/**
 * @swagger
 * tags:
 *   - name: Dashboard
 *     description: Dashboard Analytics APIs
 */

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get Dashboard Statistics
 *     tags: [Dashboard]
 *     description: Returns overall dashboard statistics including users, courses, admissions, contacts, visitors, and other analytics.
 *     responses:
 *       200:
 *         description: Dashboard statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalUsers:
 *                   type: integer
 *                   example: 150
 *                 totalCourses:
 *                   type: integer
 *                   example: 25
 *                 totalAdmissions:
 *                   type: integer
 *                   example: 87
 *                 totalContacts:
 *                   type: integer
 *                   example: 42
 *                 totalVisitors:
 *                   type: integer
 *                   example: 12543
 *                 activeStudents:
 *                   type: integer
 *                   example: 78
 *                 successStories:
 *                   type: integer
 *                   example: 15
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getDashboardStats);

module.exports = router;