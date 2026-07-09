const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Adjust this if your project keeps uploads somewhere else (e.g. a separate
// "public" folder that's served statically).
const UPLOAD_ROOT = path.join(__dirname, "..", "uploads");
const IMAGE_DIR = path.join(UPLOAD_ROOT, "images");
const VIDEO_DIR = path.join(UPLOAD_ROOT, "videos");

[IMAGE_DIR, VIDEO_DIR].forEach((dir) => fs.mkdirSync(dir, { recursive: true }));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const isVideo = file.mimetype.startsWith("video/");
    cb(null, isVideo ? VIDEO_DIR : IMAGE_DIR);
  },
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image and video files are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB ceiling, matches VideoPicker copy
});

module.exports = upload;
