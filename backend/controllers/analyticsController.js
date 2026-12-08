
const { getDashboardAnalytics } = require("../services/analyticsService");

const getAnalytics = async (req, res) => {
  try {
    const analytics = await getDashboardAnalytics();

    return res.status(200).json({
      success: true,
      message: "Dashboard analytics retrieved successfully",
      data: analytics
    });

  } catch (error) {
    console.error("Analytics Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve dashboard analytics"
    });
  }
};

module.exports = { getAnalytics };
