
const ActionLog = require("../models/ActionLog");

const createAuditLog = async ({
  userId,
  workflowId = null,
  action,
  details,
  status
}) => {
  try {
    const log = await ActionLog.create({
      userId,
      workflowId,
      action,
      details,
      status
    });

    return log;

  } catch (error) {
    console.error("Audit Log Error:", error.message);
    throw new Error("Failed to create audit log");
  }
};

module.exports = { createAuditLog };
