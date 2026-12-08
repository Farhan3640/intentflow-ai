
const { parseUserIntent } = require("../services/aiService");

const analyzeCommand = async (req, res) => {
  try {
    const { command } = req.body;

    if (!command || typeof command !== "string" || !command.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid command"
      });
    }

    const result = await parseUserIntent(command.trim());

    return res.status(200).json({
      success: true,
      message: "Command analyzed successfully",
      data: result
    });

  } catch (error) {
    console.error("AI Intent Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to analyze command"
    });
  }
};

module.exports = { analyzeCommand };
