const express = require("express");

const {
  createAdmission,
  getAdmissions,
  getAdmissionById,
  updateAdmissionStatus,
  deleteAdmission,
} = require("../controllers/admissionController");

const router = express.Router();

router.post("/", createAdmission);

router.get("/", getAdmissions);

router.get("/:id", getAdmissionById);

router.put("/:id", updateAdmissionStatus);

router.delete("/:id", deleteAdmission);

module.exports = router;