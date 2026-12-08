
const {
  executeViewOrders,
  executeUpdateOrder,
  executeViewCustomers,
  executeGenerateReport
} = require("../services/workflowService");

const { createAuditLog } = require("../services/auditService");

const executeWorkflow = async (req, res) => {
  try {
    const { intent, parameters = {} } = req.body;

    if (!intent || typeof intent !== "string") {
      return res.status(400).json({
        success: false,
        message: "Workflow intent is required"
      });
    }

    let result;

    switch (intent) {
      case "view_orders":
        result = await executeViewOrders(parameters);
        break;

      case "update_order":
  if (req.user.role !== "admin" && req.user.role !== "manager") {

  await createAuditLog({
    userId: req.user._id,
    action: intent,
    details: "Unauthorized attempt to update order",
    status: "blocked"
  });

  return res.status(403).json({
    success: false,
    message: "Only admins and managers can update orders"
  });
}

  if (req.body.confirmed !== true) {
    return res.status(400).json({
      success: false,
      message: "Order update requires explicit confirmation"
    });
  }

  result = await executeUpdateOrder(parameters);

if (result && result.success === false) {
  await createAuditLog({
    userId: req.user._id,
    action: intent,
    details: `Workflow failed: ${result.message}`,
    status: "failed"
  });

  return res.status(404).json({
    success: false,
    message: result.message || "Order not found"
  });
}

break;

      case "view_customers":
        result = await executeViewCustomers(parameters);
        break;

      case "generate_report":
        result = await executeGenerateReport();
        break;

      default:
        return res.status(400).json({
          success: false,
          message: "Unsupported workflow intent"
        });
    }


await createAuditLog({
  userId: req.user._id,
  action: intent,
  details: `Workflow executed successfully: ${intent}`,
  status: "success"
});


    return res.status(200).json({
      success: true,
      message: "Workflow executed successfully",
      data: result
    });

  }  catch (error) {
  console.error("Workflow Execution Error:", error.message);

  try {
    if (req.user && req.body.intent) {
      await createAuditLog({
        userId: req.user._id,
        action: req.body.intent,
        details: `Workflow failed: ${error.message}`,
        status: "failed"
      });
    }
  } catch (auditError) {
    console.error("Failed to record audit log:", auditError.message);
  }

  return res.status(500).json({
    success: false,
    message: error.message || "Workflow execution failed"
  });
}
};




const previewWorkflow = async (req, res) => {
  try {
    const { intent, parameters = {} } = req.body;

    const allowedIntents = [
      "view_orders",
      "update_order",
      "view_customers",
      "generate_report"
    ];

    if (!allowedIntents.includes(intent)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported workflow intent"
      });
    }


    if (
  intent === "update_order" &&
  req.user.role !== "admin" &&
  req.user.role !== "manager"
) {
  return res.status(403).json({
    success: false,
    message: "Only admins and managers can preview order updates"
  });
}

    const steps = {
      view_orders: [
        "Connect to orders database",
        "Apply requested filters",
        "Retrieve matching orders"
      ],
      update_order: [
        "Verify user permissions",
        "Validate order ID and new status",
        "Update order status"
      ],
      view_customers: [
        "Connect to customers database",
        "Apply requested filters",
        "Retrieve matching customers"
      ],
      generate_report: [
        "Retrieve order records",
        "Calculate sales and order statistics",
        "Generate business report"
      ]
    };

    return res.status(200).json({
      success: true,
      message: "Workflow preview generated successfully",
      preview: {
        intent,
        parameters,
        steps: steps[intent],
        requiresConfirmation: intent === "update_order"
      }
    });

  } catch (error) {
    console.error("Workflow Preview Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate workflow preview"
    });
  }
};

module.exports = {
  executeWorkflow,
  previewWorkflow
};
