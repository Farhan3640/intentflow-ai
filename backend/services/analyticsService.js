
const Order = require("../models/Order");

const getDashboardAnalytics = async () => {
  // Total orders and revenue
  const overview = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: "$amount" },
        completedOrders: {
          $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] }
        },
        pendingOrders: {
          $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] }
        },
        failedOrders: {
          $sum: { $cond: [{ $eq: ["$status", "failed"] }, 1, 0] }
        }
      }
    },
    {
      $project: { _id: 0 }
    }
  ]);

  // City-wise sales
  const citySales = await Order.aggregate([
    {
      $group: {
        _id: "$city",
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: "$amount" }
      }
    },
    {
      $sort: { totalRevenue: -1 }
    }
  ]);

  // Recent orders
  const recentOrders = await Order.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select("orderId product amount city status createdAt");

  return {
    overview: overview[0] || {
      totalOrders: 0,
      totalRevenue: 0,
      completedOrders: 0,
      pendingOrders: 0,
      failedOrders: 0
    },
    citySales,
    recentOrders
  };
};

module.exports = { getDashboardAnalytics };
