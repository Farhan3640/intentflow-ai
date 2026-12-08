
import { useState } from "react";
import {
  Sparkles,
  Send,
  LoaderCircle,
  BrainCircuit,
  Workflow,
  Play,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  ShoppingCart,
  Users,
  BarChart3,
  RefreshCw
} from "lucide-react";

import API from "../api/axios";
import Sidebar from "../components/Sidebar";

function Commands() {
  const [command, setCommand] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [preview, setPreview] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const [execution, setExecution] = useState(null);
  const [executionLoading, setExecutionLoading] = useState(false);

  const examples = [
    {
      icon: ShoppingCart,
      label: "View pending orders",
      command: "Show me all pending orders from Mumbai"
    },
    {
      icon: RefreshCw,
      label: "Update an order",
      command: "Update the status of order ORD101 to completed"
    },
    {
      icon: Users,
      label: "View customers",
      command: "Show me all customers from Mumbai"
    },
    {
      icon: BarChart3,
      label: "Generate report",
      command: "Generate a sales report"
    }
  ];

  const analyzeCommand = async (e) => {
    e.preventDefault();

    if (!command.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);
    setPreview(null);
    setExecution(null);

    try {
      const response = await API.post("/ai/analyze", {
        command: command.trim()
      });

      setResult(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to analyze command"
      );
    } finally {
      setLoading(false);
    }
  };

  const previewWorkflow = async () => {
    if (!result) return;

    setPreviewLoading(true);
    setError("");
    setPreview(null);
    setExecution(null);

    try {
      const response = await API.post("/workflows/preview", {
        intent: result.intent,
        parameters: result.parameters
      });

      setPreview(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to preview workflow"
      );
    } finally {
      setPreviewLoading(false);
    }
  };

  const executeWorkflow = async () => {
    if (!result || !preview?.success) return;

    let confirmed = false;

    if (result.intent === "update_order") {
      confirmed = window.confirm(
        "This operation will update an order. Do you want to continue?"
      );

      if (!confirmed) return;
    }

    setExecutionLoading(true);
    setError("");
    setExecution(null);

    try {
      const response = await API.post("/workflows/execute", {
        intent: result.intent,
        parameters: result.parameters,
        confirmed
      });

      setExecution(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Workflow execution failed"
      );
    } finally {
      setExecutionLoading(false);
    }
  };



  const renderData = (data, label = "") => {
    if (Array.isArray(data)) {
      if (data.length === 0) {
        return <p className="text-sm text-slate-500">No records found.</p>;
      }

      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {data.map((item, index) => (
            <div
              key={item?._id || item?.email || index}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              {renderData(item, label)}
            </div>
          ))}
        </div>
      );
    }

    if (data !== null && typeof data === "object") {
      return (
        <div className="space-y-3">
          {Object.entries(data).map(([key, value]) => (
            <div
              key={key}
              className="min-w-0 rounded-lg bg-white p-3"
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                {key.replaceAll("_", " ")}
              </p>
              {renderData(value, key)}
            </div>
          ))}
        </div>
      );
    }

    const formattedValue =
      typeof data === "number" &&
      /sales|revenue|amount/i.test(label)
        ? `₹${data.toLocaleString("en-IN")}`
        : String(data ?? "N/A");

    return (
      <p className="break-words text-sm font-medium text-slate-800">
        {formattedValue}
      </p>
    );
  };


  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-slate-100">
      <Sidebar />

      <main className="min-w-0 flex-1 px-4 py-5 sm:p-6 md:p-8">

        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="shrink-0 rounded-xl bg-indigo-100 p-2.5 sm:p-3">
              <BrainCircuit className="text-indigo-600" size={26} />
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                AI Command Center
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Turn natural language into secure business workflows.
              </p>
            </div>
          </div>
        </div>

        {/* AI Workspace */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 md:p-8">

          {/* Workspace Header */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="shrink-0 rounded-xl bg-indigo-600 p-2.5 text-white sm:p-3">
                <Sparkles size={22} />
              </div>

              <div className="min-w-0">
                <h2 className="font-semibold text-slate-900">
                  IntentFlow AI Assistant
                </h2>

                <p className="text-xs text-slate-500">
                  Powered by Google Gemini
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              AI Ready
            </span>
          </div>

          {/* Command Input */}
          <form onSubmit={analyzeCommand}>
            <label className="mb-3 block text-sm font-semibold text-slate-700">
              What would you like IntentFlow AI to do?
            </label>

            <textarea
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Example: Show me all pending orders from Mumbai..."
              maxLength={1000}
              className="min-h-32 w-full min-w-0 resize-y rounded-xl border border-slate-300 p-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:min-h-36 sm:p-5 sm:text-base"
            />

            <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
              <span>Enter a business command in plain English.</span>
              <span>{command.length}/1000</span>
            </div>

            <button
              type="submit"
              disabled={loading || !command.trim()}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-7"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" size={19} />
              ) : (
                <Send size={19} />
              )}

              {loading ? "Analyzing Command..." : "Analyze Command"}
            </button>
          </form>

          {/* Example Commands */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="mb-4 text-sm font-semibold text-slate-700">
              Try these example commands
            </h3>

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
              {examples.map((example) => {
                const Icon = example.icon;

                return (
                  <button
                    key={example.label}
                    type="button"
                    onClick={() => {
                      setCommand(example.command);
                      setResult(null);
                      setPreview(null);
                      setExecution(null);
                      setError("");
                    }}
                    className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:border-indigo-300 hover:bg-indigo-50 sm:p-4"
                  >
                    <Icon size={20} className="mt-1 shrink-0 text-indigo-600" />

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800">
                        {example.label}
                      </p>

                      <p className="mt-1 break-words text-xs text-slate-500">
                        {example.command}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-6 flex min-w-0 items-start gap-3 break-words rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} className="shrink-0" />
              {error}
            </div>
          )}

          {/* AI Analysis */}
          {result && (
            <div className="mt-8 min-w-0 rounded-xl border border-indigo-200 bg-indigo-50 p-4 sm:p-6">

              <div className="mb-5 flex items-center gap-3">
                <BrainCircuit className="shrink-0 text-indigo-600" size={24} />

                <div className="min-w-0">
                  <h3 className="font-bold text-indigo-950">
                    AI Analysis Result
                  </h3>

                  <p className="text-xs text-indigo-700">
                    Gemini has interpreted your command.
                  </p>
                </div>
              </div>

              <p className="mb-5 break-words text-sm text-slate-700">
                {result.description}
              </p>

              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="min-w-0 rounded-xl bg-white p-4 sm:p-5">
                  <p className="text-xs font-medium text-slate-500">
                    DETECTED INTENT
                  </p>

                  <p className="mt-2 break-words text-lg font-bold capitalize text-indigo-700">
                    {result.intent.replaceAll("_", " ")}
                  </p>
                </div>

                <div className="min-w-0 rounded-xl bg-white p-4 sm:p-5">
                  <p className="text-xs font-medium text-slate-500">
                    EXTRACTED PARAMETERS
                  </p>

                  <div className="mt-3 space-y-2">
                    {Object.entries(result.parameters || {}).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex min-w-0 flex-wrap justify-between gap-2 text-sm"
                        >
                          <span className="text-slate-500">
                            {key}
                          </span>

                          <span className="break-all text-right font-medium text-slate-800">
                            {value ?? "Not specified"}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Preview Button */}
              <button
                onClick={previewWorkflow}
                disabled={previewLoading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 disabled:opacity-50 sm:w-auto sm:justify-start sm:px-6"
              >
                {previewLoading ? (
                  <LoaderCircle className="animate-spin" size={18} />
                ) : (
                  <Workflow size={18} />
                )}

                {previewLoading
                  ? "Generating Preview..."
                  : "Preview Workflow"}
              </button>

              {/* Workflow Preview */}
              {preview && (
                <div className="mt-6 min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">

                  <div className="mb-5 flex items-center gap-3">
                    <Workflow className="shrink-0 text-indigo-600" size={23} />

                    <h3 className="text-lg font-bold text-slate-900">
                      Workflow Preview
                    </h3>
                  </div>

                  <div className="mb-5 flex items-center gap-2">
                    {preview.success ? (
                      <>
                        <CheckCircle className="text-green-600" size={19} />
                        <span className="text-sm font-semibold text-green-700">
                          Workflow Ready
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="text-red-600" size={19} />
                        <span className="text-sm font-semibold text-red-700">
                          Workflow Failed
                        </span>
                      </>
                    )}
                  </div>

                  {preview.preview?.steps && (
                    <div className="space-y-3">
                      {preview.preview.steps.map((step, index) => (
                        <div
                          key={index}
                          className="flex min-w-0 items-center gap-3 rounded-lg bg-slate-50 p-3 sm:p-4"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                            {index + 1}
                          </span>

                          <p className="min-w-0 break-words text-sm text-slate-700">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {preview.preview?.requiresConfirmation && (
                    <div className="mt-5 flex min-w-0 items-start gap-3 rounded-lg bg-orange-50 p-4 text-sm text-orange-700">
                      <ShieldCheck size={20} className="shrink-0" />

                      <p>
                        This operation requires your confirmation and
                        appropriate permissions before execution.
                      </p>
                    </div>
                  )}

                  {/* Execute Button */}
                  <button
                    onClick={executeWorkflow}
                    disabled={
                      executionLoading ||
                      !preview.success
                    }
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:justify-start sm:px-6"
                  >
                    {executionLoading ? (
                      <LoaderCircle className="animate-spin" size={18} />
                    ) : (
                      <Play size={18} />
                    )}

                    {executionLoading
                      ? "Executing Workflow..."
                      : "Execute Workflow"}
                  </button>

                  {/* Execution Result */}
                  {execution && (
                    <div
                      className={`mt-6 min-w-0 rounded-xl border p-4 sm:p-5 ${
                        execution.success
                          ? "border-green-200 bg-green-50"
                          : "border-red-200 bg-red-50"
                      }`}
                    >
                      <div className="mb-3 flex items-center gap-2">
                        {execution.success ? (
                          <CheckCircle className="shrink-0 text-green-600" size={21} />
                        ) : (
                          <AlertCircle className="shrink-0 text-red-600" size={21} />
                        )}

                        <h3 className="font-bold text-slate-900">
                          Workflow Execution Result
                        </h3>
                      </div>

                      <p className="mb-4 break-words text-sm text-slate-700">
                        {execution.message}
                      </p>

                      {execution.success &&
                      Array.isArray(execution.data?.orders) ? (
                        <div className="min-w-0">
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-semibold text-slate-800">
                              Retrieved Orders
                            </h4>

                            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                              {execution.data.total} Orders Found
                            </span>
                          </div>

                          {execution.data.orders.length > 0 ? (
                            <>
                              {/* Mobile Order Cards */}
                              <div className="space-y-3 sm:hidden">
                                {execution.data.orders.map((order) => (
                                  <div
                                    key={order._id}
                                    className="min-w-0 rounded-xl border border-slate-200 bg-white p-4"
                                  >
                                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                      <span className="break-all font-semibold text-indigo-700">
                                        {order.orderId}
                                      </span>

                                      <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                          order.status === "completed"
                                            ? "bg-green-100 text-green-700"
                                            : order.status === "pending"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-red-100 text-red-700"
                                        }`}
                                      >
                                        {order.status}
                                      </span>
                                    </div>

                                    <p className="break-words font-medium text-slate-800">
                                      {order.product}
                                    </p>

                                    <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                                      <div>
                                        <p className="text-xs text-slate-500">
                                          Amount
                                        </p>
                                        <p className="font-semibold text-slate-800">
                                          ₹{Number(order.amount).toLocaleString("en-IN")}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs text-slate-500">
                                          City
                                        </p>
                                        <p className="break-words font-medium text-slate-800">
                                          {order.city}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Desktop Orders Table */}
                              <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white sm:block">
                                <table className="w-full text-left text-sm">
                                  <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                                    <tr>
                                      <th className="px-4 py-3">Order ID</th>
                                      <th className="px-4 py-3">Product</th>
                                      <th className="px-4 py-3">Amount</th>
                                      <th className="px-4 py-3">City</th>
                                      <th className="px-4 py-3">Status</th>
                                    </tr>
                                  </thead>

                                  <tbody className="divide-y divide-slate-100">
                                    {execution.data.orders.map((order) => (
                                      <tr key={order._id}>
                                        <td className="px-4 py-3 font-semibold text-indigo-700">
                                          {order.orderId}
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                          {order.product}
                                        </td>

                                        <td className="px-4 py-3 font-medium text-slate-800">
                                          ₹{Number(order.amount).toLocaleString("en-IN")}
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                          {order.city}
                                        </td>

                                        <td className="px-4 py-3">
                                          <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                              order.status === "completed"
                                                ? "bg-green-100 text-green-700"
                                                : order.status === "pending"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-red-100 text-red-700"
                                            }`}
                                          >
                                            {order.status}
                                          </span>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </>
                          ) : (
                            <p className="rounded-lg bg-white p-5 text-center text-sm text-slate-500">
                              No matching orders found.
                            </p>
                          )}
                        </div>
                      ) : (
                       <div className="mt-3 min-w-0 space-y-3">
  {renderData(execution.data ?? execution)}
</div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          IntentFlow AI • Intelligent and secure business automation
        </p>

      </main>
    </div>
  );
}

export default Commands;
