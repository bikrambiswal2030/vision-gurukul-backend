const express = require("express");
const router = express.Router();

const {
  getSEO,
  updateSEO,
} = require("../controllers/seoController");
/**
 * @swagger
 * tags:
 *   - name: SEO
 *     description: SEO Management APIs
 */

/**
 * @swagger
 * /api/seo:
 *   get:
 *     summary: Get SEO settings
 *     tags: [SEO]
 *     description: Retrieve website SEO configuration.
 *     responses:
 *       200:
 *         description: SEO Settings Retrieved Successfully
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getSEO);
/**
 * @swagger
 * /api/seo:
 *   put:
 *     summary: Update SEO settings
 *     tags: [SEO]
 *     description: Update website SEO configuration.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               metaTitle:
 *                 type: string
 *                 example: Vision Gurukul | Best IT Training Institute
 *               metaDescription:
 *                 type: string
 *                 example: Vision Gurukul provides industry-ready IT training with placement assistance.
 *               metaKeywords:
 *                 type: string
 *                 example: vision gurukul, full stack, python, java, react
 *               canonicalUrl:
 *                 type: string
 *                 example: https://visiongurukul.com
 *               robots:
 *                 type: string
 *                 example: index,follow
 *               ogTitle:
 *                 type: string
 *                 example: Vision Gurukul
 *               ogDescription:
 *                 type: string
 *                 example: Learn Full Stack Development, AI & Data Science.
 *               ogImage:
 *                 type: string
 *                 example: https://visiongurukul.com/logo.png
 *     responses:
 *       200:
 *         description: SEO Settings Updated Successfully
 *       400:
 *         description: Invalid Request
 *       500:
 *         description: Internal Server Error
 */

router.put("/", updateSEO);

module.exports = router;