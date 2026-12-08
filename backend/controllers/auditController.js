
const ActionLog = require("../models/ActionLog");

const getAuditLogs = async (req, res) => {
  try {
    // Admins can view all audit logs.
    // Other users can view only their own logs.
    const query = req.user.role === "admin"
      ? {}
      : { userId: req.user._id };

    const logs = await ActionLog.find(query)
      .sort({ timestamp: -1 })
      .limit(100)
      .populate("userId", "name email role");

    return res.status(200).json({
      success: true,
      total: logs.length,
      logs
    });

  } catch (error) {
    console.error("Audit History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve audit history"
    });
  }
};

module.exports = { getAuditLogs };
