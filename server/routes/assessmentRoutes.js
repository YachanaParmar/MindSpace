
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createAssessment,
  getAssessments,
} = require("../controllers/assessmentController");

// Save a new assessment
router.post("/", protect, createAssessment);

// Get the logged-in user's assessments
router.get("/", protect, getAssessments);

module.exports = router;
