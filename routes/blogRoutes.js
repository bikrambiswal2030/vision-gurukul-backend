const express = require("express");
const router = express.Router();

const {
  createBlog,
  getBlogs,
  getBlogById,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");

const upload = require("../utils/upload");

/**
 * @swagger
 * tags:
 *   name: Blogs
 *   description: Blog Management APIs
 */

/**
 * @swagger
 * /api/blogs:
 *   post:
 *     summary: Create a new blog post
 *     tags: [Blogs]
 *     description: Create a blog post with optional cover image upload.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *               - category
 *             properties:
 *               title:
 *                 type: string
 *                 example: 5 Tips for Cracking Your Board Exams
 *               excerpt:
 *                 type: string
 *               content:
 *                 type: string
 *                 example: "<p>Rich text HTML from the editor</p>"
 *               category:
 *                 type: string
 *                 example: Study Tips
 *               tags:
 *                 type: string
 *                 example: "[\"exams\",\"study tips\"]"
 *               author:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Draft, Published]
 *               featured:
 *                 type: boolean
 *               coverImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Blog Post Created Successfully
 *       500:
 *         description: Internal Server Error
 */
router.post("/", upload.single("coverImage"), createBlog);

/**
 * @swagger
 * /api/blogs:
 *   get:
 *     summary: Get all blog posts
 *     tags: [Blogs]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Draft, Published]
 *         description: Filter by status. Public pages should pass Published.
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of all blog posts
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getBlogs);

/**
 * @swagger
 * /api/blogs/slug/{slug}:
 *   get:
 *     summary: Get a published blog post by slug (public read view)
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog post details
 *       404:
 *         description: Blog Post Not Found
 *       500:
 *         description: Internal Server Error
 */
router.get("/slug/:slug", getBlogBySlug);

/**
 * @swagger
 * /api/blogs/{id}:
 *   get:
 *     summary: Get blog post by ID (admin edit view)
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog post details
 *       404:
 *         description: Blog Post Not Found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", getBlogById);

/**
 * @swagger
 * /api/blogs/{id}:
 *   put:
 *     summary: Update blog post
 *     tags: [Blogs]
 *     description: Update blog post details with optional cover image upload.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               excerpt:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *               tags:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Draft, Published]
 *               coverImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Blog Post Updated Successfully
 *       404:
 *         description: Blog Post Not Found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", upload.single("coverImage"), updateBlog);

/**
 * @swagger
 * /api/blogs/{id}:
 *   delete:
 *     summary: Delete blog post
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog Post Deleted Successfully
 *       404:
 *         description: Blog Post Not Found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteBlog);

module.exports = router;
