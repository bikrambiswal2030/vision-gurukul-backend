const express = require("express");

const router = express.Router();

const {
  getSettings,
  updateSettings,
} = require("../controllers/settingController");
/**
 * @swagger
 * tags:
 *   - name: Settings
 *     description: Website Settings Management APIs
 */

/**
 * @swagger
 * /api/settings:
 *   get:
 *     summary: Get website settings
 *     tags: [Settings]
 *     description: Retrieve all website settings.
 *     responses:
 *       200:
 *         description: Website settings retrieved successfully
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getSettings);
/**
 * @swagger
 * /api/settings:
 *   put:
 *     summary: Update website settings
 *     tags: [Settings]
 *     description: Update website configuration and branding information.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               siteName:
 *                 type: string
 *                 example: Vision Gurukul
 *               tagline:
 *                 type: string
 *                 example: Learn Today, Lead Tomorrow
 *               email:
 *                 type: string
 *                 example: info@visiongurukul.com
 *               phone:
 *                 type: string
 *                 example: "+91 9876543210"
 *               address:
 *                 type: string
 *                 example: Bhubaneswar, Odisha
 *               website:
 *                 type: string
 *                 example: https://visiongurukul.com
 *               logo:
 *                 type: string
 *                 example: https://visiongurukul.com/logo.png
 *               favicon:
 *                 type: string
 *                 example: https://visiongurukul.com/favicon.ico
 *               footerText:
 *                 type: string
 *                 example: © 2026 Vision Gurukul. All Rights Reserved.
 *     responses:
 *       200:
 *         description: Website settings updated successfully
 *       400:
 *         description: Invalid Request
 *       500:
 *         description: Internal Server Error
 */

router.put("/", updateSettings);

module.exports = router;