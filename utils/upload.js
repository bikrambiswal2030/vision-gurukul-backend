const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Resolve every destination relative to the project root (not process.cwd()),
// and make sure each folder actually exists before Multer tries to write into
// it — this is what was missing before, and why uploads failed with an
// ENOENT-style 500 whenever a folder hadn't been created on the server yet.
const UPLOAD_ROOT = path.join(__dirname, "..", "uploads");
const DESTINATIONS = {
  gallery: path.join(UPLOAD_ROOT, "gallery"),
  video: path.join(UPLOAD_ROOT, "success-stories"),
  testimonial: path.join(UPLOAD_ROOT, "testimonials"),
  // Blog routes call upload.single("coverImage"); this must match the
  // "/uploads/blogs/" path that blogController's buildImageUrl() builds.
  coverImage: path.join(UPLOAD_ROOT, "blogs"),
  default: path.join(UPLOAD_ROOT, "courses"),
};

Object.values(DESTINATIONS).forEach((dir) => fs.mkdirSync(dir, { recursive: true }));

// Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = DESTINATIONS[file.fieldname] || DESTINATIONS.default;
    cb(null, dir);
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
      "-" +
      file.originalname.replace(/\s/g, "-")
    );
  },
});

// File Filter
const fileFilter = (req, file, cb) => {

  const allowedImageTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "image/webp",
  ];

  const allowedVideoTypes = [
    "video/mp4",
    "video/mpeg",
    "video/webm",
  ];

  if (
    allowedImageTypes.includes(file.mimetype) ||
    allowedVideoTypes.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file type"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB — adjust if you expect larger course images/videos
});

module.exports = upload;