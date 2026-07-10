const express = require("express");

const router = express.Router();

const {
  createNotice,
  getNotices,
  getNoticeById,
  updateNotice,
  deleteNotice,
} = require("../controllers/noticeController");
/**
 * @swagger
 * tags:
 *   name: Notices
 *   description: Notice Board Management APIs
 */

/**
 * @swagger
 * /api/notices:
 *   post:
 *     summary: Create a new notice
 *     tags: [Notices]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 example: Holiday Notice
 *               description:
 *                 type: string
 *                 example: The institute will remain closed on Independence Day.
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2026-08-15
 *               status:
 *                 type: string
 *                 example: Active
 *     responses:
 *       201:
 *         description: Notice Created Successfully
 *       400:
 *         description: Invalid Request
 *       500:
 *         description: Internal Server Error
 */
router.post("/", createNotice);

/**
 * @swagger
 * /api/notices:
 *   get:
 *     summary: Get all notices
 *     tags: [Notices]
 *     responses:
 *       200:
 *         description: List of all notices
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getNotices);

/**
 * @swagger
 * /api/notices/{id}:
 *   get:
 *     summary: Get notice by ID
 *     tags: [Notices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Notice ID
 *     responses:
 *       200:
 *         description: Notice Details
 *       404:
 *         description: Notice Not Found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", getNoticeById);

/**
 * @swagger
 * /api/notices/{id}:
 *   put:
 *     summary: Update a notice
 *     tags: [Notices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Notice ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 example: Active
 *     responses:
 *       200:
 *         description: Notice Updated Successfully
 *       404:
 *         description: Notice Not Found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", updateNotice);
/**
 * @swagger
 * /api/notices/{id}:
 *   delete:
 *     summary: Delete a notice
 *     tags: [Notices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Notice ID
 *     responses:
 *       200:
 *         description: Notice Deleted Successfully
 *       404:
 *         description: Notice Not Found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteNotice);

module.exports = router;