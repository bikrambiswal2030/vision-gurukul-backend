const express = require("express");

const router = express.Router();

const {
  createSuccessStory,
  getSuccessStories,
  getSuccessStoryById,
  updateSuccessStory,
  deleteSuccessStory,
} = require(
  "../controllers/successStoryController"
);

const multer = require("multer");

const storage = multer.diskStorage({
  destination: "./uploads/videos",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Keep this in sync with `client_max_body_size` in your nginx config for
// the production domain — nginx will reject anything over its own limit
// before Express ever sees it, so both need to agree. This gives a clean
// JSON error for anything nginx *does* let through but is still too big.
const MAX_VIDEO_SIZE_MB = 50;

const upload = multer({
  storage,
  limits: { fileSize: MAX_VIDEO_SIZE_MB * 1024 * 1024 },
});

// Wraps upload.single(...) so multer's error (e.g. LIMIT_FILE_SIZE) is
// caught here and turned into a normal JSON response instead of an
// unhandled exception / raw error page.
function uploadVideo(req, res, next) {
  upload.single("videoFile")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
          success: false,
          message: `Video is too large. Maximum allowed size is ${MAX_VIDEO_SIZE_MB}MB.`,
        });
      }
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    next();
  });
}

/**
 * @swagger
 * tags:
 *   - name: Success Stories
 *     description: Student Success Stories Management APIs
 */

/**
 * @swagger
 * /api/successstories:
 *   post:
 *     summary: Create a success story
 *     tags: [Success Stories]
 *     description: Upload a new student success story with video.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - studentName
 *               - title
 *               - videoFile
 *             properties:
 *               studentName:
 *                 type: string
 *                 example: John Doe
 *               title:
 *                 type: string
 *                 example: Got Selected at TCS
 *               description:
 *                 type: string
 *                 example: Student placed after Full Stack Training.
 *               company:
 *                 type: string
 *                 example: TCS
 *               designation:
 *                 type: string
 *                 example: Software Engineer
 *               videoFile:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Success Story Created Successfully
 *       400:
 *         description: Invalid Request
 *       413:
 *         description: Video file too large
 *       500:
 *         description: Internal Server Error
 */

router.post("/", uploadVideo, createSuccessStory);


/**
 * @swagger
 * /api/successstories:
 *   get:
 *     summary: Get all success stories
 *     tags: [Success Stories]
 *     responses:
 *       200:
 *         description: List of Success Stories
 *       500:
 *         description: Internal Server Error
 */


router.get("/", getSuccessStories);
/**
 * @swagger
 * /api/successstories/{id}:
 *   get:
 *     summary: Get success story by ID
 *     tags: [Success Stories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Success Story ID
 *     responses:
 *       200:
 *         description: Success Story Details
 *       404:
 *         description: Success Story Not Found
 *       500:
 *         description: Internal Server Error
 */

router.get("/:id", getSuccessStoryById);
/**
 * @swagger
 * /api/successstories/{id}:
 *   put:
 *     summary: Update success story
 *     tags: [Success Stories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Success Story ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               studentName:
 *                 type: string
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               company:
 *                 type: string
 *               designation:
 *                 type: string
 *               videoFile:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Success Story Updated Successfully
 *       404:
 *         description: Success Story Not Found
 *       500:
 *         description: Internal Server Error
 */

router.put("/:id", updateSuccessStory);
/**
 * @swagger
 * /api/successstories/{id}:
 *   delete:
 *     summary: Delete success story
 *     tags: [Success Stories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Success Story ID
 *     responses:
 *       200:
 *         description: Success Story Deleted Successfully
 *       404:
 *         description: Success Story Not Found
 *       500:
 *         description: Internal Server Error
 */

router.delete("/:id", deleteSuccessStory);

module.exports = router;