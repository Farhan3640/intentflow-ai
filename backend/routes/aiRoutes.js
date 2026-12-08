
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { analyzeCommand } = require("../controllers/aiController");

// Only authenticated users can analyze commands.
router.post("/analyze", protect, analyzeCommand);

module.exports = router;
