
const mongoose = require("mongoose");

const actionLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workflow"
    },
    action: String,
    details: String,
    status: {
      type: String,
      enum: ["success", "failed", "blocked"],
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ActionLog", actionLogSchema);
