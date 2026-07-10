const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ===============================
// Create folders automatically
// ===============================

const galleryDir = path.join(__dirname, "../uploads/gallery");
const videoDir = path.join(__dirname, "../uploads/videos");

if (!fs.existsSync(galleryDir)) {
  fs.mkdirSync(galleryDir, { recursive: true });
}

if (!fs.existsSync(videoDir)) {
  fs.mkdirSync(videoDir, { recursive: true });
}

// ===============================
// Image Storage
// ===============================

const imageStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, galleryDir);
  },
  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() +
        "-" +
        Math.round(Math.random() * 1e9) +
        path.extname(file.originalname)
    );
  },
});

// ===============================
// Video Storage
// ===============================

const videoStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, videoDir);
  },
  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() +
        "-" +
        Math.round(Math.random() * 1e9) +
        path.extname(file.originalname)
    );
  },
});

// ===============================
// Image Upload
// ===============================

const uploadImage = multer({
  storage: imageStorage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter(req, file, cb) {
    if (
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/png" ||
      file.mimetype === "image/webp" ||
      file.mimetype === "image/jpg"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

// ===============================
// Video Upload
// ===============================

const uploadVideo = multer({
  storage: videoStorage,
  limits: {
    fileSize: 1024 * 1024 * 1024, //1GB
  },
  fileFilter(req, file, cb) {
    if (
      file.mimetype === "video/mp4" ||
      file.mimetype === "video/webm" ||
      file.mimetype === "video/quicktime" ||
      file.mimetype === "video/x-msvideo" ||
      file.mimetype === "video/mpeg"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only video files are allowed."));
    }
  },
});

// ===============================
// IMAGE API
// ===============================
/**
 * @swagger
 * tags:
 *   - name: Upload
 *     description: Image & Video Upload APIs
 */

/**
 * @swagger
 * /api/upload/image:
 *   post:
 *     summary: Upload Image
 *     tags: [Upload]
 *     description: Upload an image to the gallery.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Image uploaded successfully
 *       400:
 *         description: No image uploaded
 *       500:
 *         description: Internal Server Error
 */
router.post("/image", uploadImage.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    res.json({
      success: true,
      filePath: `/uploads/gallery/${req.file.filename}`,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ===============================
// VIDEO API
// ===============================
/**
 * @swagger
 * /api/upload/video:
 *   post:
 *     summary: Upload Video
 *     tags: [Upload]
 *     description: Upload a video file.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Video uploaded successfully
 *       400:
 *         description: No video uploaded
 *       500:
 *         description: Internal Server Error
 */
router.post("/video", uploadVideo.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No video uploaded",
      });
    }

    res.json({
      success: true,
      filePath: `/uploads/videos/${req.file.filename}`,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;