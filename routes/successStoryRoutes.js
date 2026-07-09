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

const upload = multer({ storage });

router.post("/", upload.single("videoFile"), createSuccessStory);





router.get("/", getSuccessStories);

router.get("/:id", getSuccessStoryById);

router.put("/:id", updateSuccessStory);

router.delete("/:id", deleteSuccessStory);

module.exports = router;