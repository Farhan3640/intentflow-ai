
const Order = require("../models/Order");

// Execute the view_orders operation
const executeViewOrders = async (parameters = {}) => {
  try {
    const query = {};

    // Apply only supported filters
    if (parameters.city) {
      query.city = {
        $regex: `^${parameters.city}$`,
        $options: "i"
      };
    }

    if (parameters.status) {
      query.status = parameters.status;
    }

    // Fetch matching orders, with a maximum of 50 results
    const orders = await Order.find(query)
      .sort({ orderDate: -1 })
      .limit(50)
      .select("orderId product amount city status orderDate");

    return {
      success: true,
      total: orders.length,
      orders
    };

  } catch (error) {
    console.error("View Orders Error:", error.message);
    throw new Error("Failed to retrieve orders");
  }
};



const executeUpdateOrder = async (parameters = {}) => {
  try {
    const { orderId, newStatus } = parameters;

    const allowedStatuses = [
      "completed",
      "pending",
      "failed"
    ];

    if (!orderId || typeof orderId !== "string") {
      throw new Error("A valid order ID is required");
    }

    if (!allowedStatuses.includes(newStatus)) {
      throw new Error("Invalid order status");
    }

    const updatedOrder = await Order.findOneAndUpdate(
      { orderId: orderId.trim() },
      { $set: { status: newStatus } },
      {
        new: true,
        runValidators: true
      }
    ).select("orderId product amount city status orderDate");

    if (!updatedOrder) {
      return {
        success: false,
        message: "Order not found"
      };
    }

    return {
      success: true,
      message: "Order status updated successfully",
      order: updatedOrder
    };

  } catch (error) {
    console.error("Update Order Error:", error.message);
    throw error;
  }
};



const Customer = require("../models/Customer");

const executeViewCustomers = async (parameters = {}) => {
  try {
    const query = {};

    if (parameters.city) {
      query.city = {
        $regex: `^${parameters.city}$`,
        $options: "i"
      };
    }

    const customers = await Customer.find(query)
      .sort({ createdAt: -1 })
      .limit(50)
      .select("name email city phone createdAt");

    return {
      success: true,
      total: customers.length,
      customers
    };

  } catch (error) {
    console.error("View Customers Error:", error.message);
    throw new Error("Failed to retrieve customers");
  }
};



const executeGenerateReport = async () => {
  try {
    const report = await Order.aggregate([
      {
        $group: {
          _id: "$city",
          totalOrders: { $sum: 1 },
          totalSales: { $sum: "$amount" },
          completedOrders: {
            $sum: {
              $cond: [
                { $eq: ["$status", "completed"] },
                1,
                0
              ]
            }
          },
          pendingOrders: {
            $sum: {
              $cond: [
                { $eq: ["$status", "pending"] },
                1,
                0
              ]
            }
          }
        }
      },
      {
        $sort: { totalSales: -1 }
      }
    ]);

    const grandTotal = report.reduce(
      (sum, city) => sum + city.totalSales,
      0
    );

    return {
      success: true,
      message: "Business report generated successfully",
      totalSales: grandTotal,
      cityReports: report
    };

  } catch (error) {
    console.error("Report Generation Error:", error.message);
    throw new Error("Failed to generate business report");
  }
};


module.exports = {
  executeViewOrders,
  executeUpdateOrder,
  executeViewCustomers,
  executeGenerateReport
};
