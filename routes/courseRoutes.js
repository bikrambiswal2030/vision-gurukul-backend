const express = require("express");
const router = express.Router();

const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

const upload = require("../utils/upload");

// Course Image Upload (multipart/form-data)
// frontend should send field name: image
router.post("/", upload.single("image"), createCourse);
router.get("/", getCourses);

router.get("/:id", getCourseById);
router.put("/:id", upload.single("image"), updateCourse);
router.delete("/:id", deleteCourse);


module.exports = router;