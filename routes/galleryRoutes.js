const express = require("express");

const router = express.Router();

const {
  createGallery,
  getGallery,
  getGalleryById,
  updateGallery,
  deleteGallery,
} = require("../controllers/galleryController");
/**
 * @swagger
 * tags:
 *   name: Gallery
 *   description: Gallery Management APIs
 */

/**
 * @swagger
 * /api/gallery:
 *   post:
 *     summary: Create a new gallery item
 *     tags: [Gallery]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Annual Function
 *               image:
 *                 type: string
 *                 example: https://example.com/image.jpg
 *               category:
 *                 type: string
 *                 example: Events
 *               description:
 *                 type: string
 *                 example: Photos from Annual Function 2026.
 *     responses:
 *       201:
 *         description: Gallery Item Created Successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */

router.post("/", createGallery);
/**
 * @swagger
 * /api/gallery:
 *   get:
 *     summary: Get all gallery items
 *     tags: [Gallery]
 *     responses:
 *       200:
 *         description: List of Gallery Items
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getGallery);
/**
 * @swagger
 * /api/gallery/{id}:
 *   get:
 *     summary: Get gallery item by ID
 *     tags: [Gallery]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Gallery Item ID
 *     responses:
 *       200:
 *         description: Gallery Item Details
 *       404:
 *         description: Gallery Item Not Found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", getGalleryById);
/**
 * @swagger
 * /api/gallery/{id}:
 *   put:
 *     summary: Update gallery item
 *     tags: [Gallery]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Gallery Item ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               image:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Gallery Item Updated Successfully
 *       404:
 *         description: Gallery Item Not Found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", updateGallery);
/**
 * @swagger
 * /api/gallery/{id}:
 *   delete:
 *     summary: Delete gallery item
 *     tags: [Gallery]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Gallery Item ID
 *     responses:
 *       200:
 *         description: Gallery Item Deleted Successfully
 *       404:
 *         description: Gallery Item Not Found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteGallery);

module.exports = router;