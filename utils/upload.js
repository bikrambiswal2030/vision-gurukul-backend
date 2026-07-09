const multer = require("multer");
const path = require("path");

// Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {

    if (file.fieldname === "gallery") {
      cb(null, "uploads/gallery");
    }

    else if (file.fieldname === "video") {
      cb(null, "uploads/success-stories");
    }

    else if (file.fieldname === "testimonial") {
      cb(null, "uploads/testimonials");
    }

    else {
      cb(null, "uploads/courses");
    }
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
});

module.exports = upload;