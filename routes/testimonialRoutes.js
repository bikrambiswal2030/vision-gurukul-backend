const express = require("express");

const router = express.Router();

const {
  createTestimonial,
  getTestimonials,
  deleteTestimonial,
} = require("../controllers/testimonialController");
/**
 * @swagger
 * tags:
 *   - name: Testimonials
 *     description: Student Testimonials Management APIs
 */

/**
 * @swagger
 * /api/testimonials:
 *   post:
 *     summary: Create a new testimonial
 *     tags: [Testimonials]
 *     description: Add a student testimonial.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               designation:
 *                 type: string
 *                 example: Software Engineer
 *               company:
 *                 type: string
 *                 example: Infosys
 *               rating:
 *                 type: number
 *                 example: 5
 *               image:
 *                 type: string
 *                 example: https://example.com/profile.jpg
 *               message:
 *                 type: string
 *                 example: Vision Gurukul helped me build my career.
 *     responses:
 *       201:
 *         description: Testimonial Created Successfully
 *       400:
 *         description: Invalid Request
 *       500:
 *         description: Internal Server Error
 */
router.post("/", createTestimonial);
/**
 * @swagger
 * /api/testimonials:
 *   get:
 *     summary: Get all testimonials
 *     tags: [Testimonials]
 *     description: Retrieve all student testimonials.
 *     responses:
 *       200:
 *         description: List of Testimonials
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getTestimonials);
/**
 * @swagger
 * /api/testimonials/{id}:
 *   delete:
 *     summary: Delete a testimonial
 *     tags: [Testimonials]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Testimonial ID
 *     responses:
 *       200:
 *         description: Testimonial Deleted Successfully
 *       404:
 *         description: Testimonial Not Found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteTestimonial);

module.exports = router;