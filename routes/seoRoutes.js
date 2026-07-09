const express = require("express");
const router = express.Router();

const {
  getSEO,
  updateSEO,
} = require("../controllers/seoController");

router.get("/", getSEO);

router.put("/", updateSEO);

module.exports = router;