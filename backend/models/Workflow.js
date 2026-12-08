
const mongoose = require("mongoose");

const workflowSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    originalPrompt: {
      type: String,
      required: true
    },
    intent: {
      type: String,
      required: true
    },
    steps: [
      {
        action: String,
        description: String,
        parameters: mongoose.Schema.Types.Mixed,
        status: {
          type: String,
          enum: ["pending", "running", "completed", "failed", "blocked"],
          default: "pending"
        },
        result: mongoose.Schema.Types.Mixed,
        error: String
      }
    ],
    status: {
      type: String,
      enum: ["pending", "running", "completed", "failed", "cancelled"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workflow", workflowSchema);
