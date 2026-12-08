
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  executeWorkflow,
  previewWorkflow
} = require("../controllers/workflowController");

// All workflow requests require authentication
router.post("/execute", protect, executeWorkflow);
router.post("/preview", protect, previewWorkflow);

module.exports = router;
