
import { useEffect, useState } from "react";
import {
  History as HistoryIcon,
  CheckCircle,
  XCircle,
  ShieldAlert,
  Activity,
  RefreshCw,
  Search,
  Filter,
  X
} from "lucide-react";

import API from "../api/axios";
import Sidebar from "../components/Sidebar";

function History() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/audit");
      setLogs(response.data.logs || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load action history"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const totalActions = logs.length;

  const successfulActions = logs.filter(
    (log) => log.status === "success"
  ).length;

  const failedActions = logs.filter(
    (log) => log.status === "failed"
  ).length;

  const blockedActions = logs.filter(
    (log) => log.status === "blocked"
  ).length;

  // Filter action history
  const filteredLogs = logs.filter((log) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      (log.action || "").toLowerCase().includes(searchText) ||
      (log.details || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "all" || log.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
  };

  const cards = [
    {
      title: "Total Actions",
      value: totalActions,
      icon: Activity,
      color: "text-blue-600",
      background: "bg-blue-50"
    },
    {
      title: "Successful",
      value: successfulActions,
      icon: CheckCircle,
      color: "text-green-600",
      background: "bg-green-50"
    },
    {
      title: "Failed",
      value: failedActions,
      icon: XCircle,
      color: "text-red-600",
      background: "bg-red-50"
    },
    {
      title: "Blocked",
      value: blockedActions,
      icon: ShieldAlert,
      color: "text-orange-600",
      background: "bg-orange-50"
    }
  ];

  const statusStyle = {
    success: "bg-green-100 text-green-700",
    failed: "bg-red-100 text-red-700",
    blocked: "bg-orange-100 text-orange-700"
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString("en-IN");
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-slate-100">
      <Sidebar />

      <main className="min-w-0 flex-1 px-4 pb-6 pt-16 sm:p-6 md:p-8">

        {/* Header */}
        <div className="mb-6 flex min-w-0 flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

          <div className="min-w-0">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 sm:gap-3 sm:text-3xl">
              <HistoryIcon size={27} className="shrink-0 sm:h-[30px] sm:w-[30px]" />
              Action History
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Track business operations and system activity.
            </p>
          </div>

          <button
            onClick={fetchHistory}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 sm:w-auto"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            {loading ? "Refreshing..." : "Refresh History"}
          </button>
        </div>

        {/* Summary Cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-5 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="min-w-0 rounded-xl bg-white p-3 shadow-sm sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="min-w-0 text-xs text-slate-500 sm:text-sm">
                    {card.title}
                  </p>

                  <div className={`shrink-0 rounded-lg p-2 sm:p-3 ${card.background}`}>
                    <Icon className={card.color} size={19} />
                  </div>
                </div>

                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:mt-4 sm:text-3xl">
                  {card.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Search and Filters */}
        <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

          <div className="mb-4 flex items-center gap-2">
            <Filter size={19} className="text-indigo-600" />
            <h2 className="font-semibold text-slate-800">
              Search & Filters
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            {/* Search Input */}
            <div className="relative min-w-0">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search action or details..."
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="all">All Statuses</option>
              <option value="success">Successful</option>
              <option value="failed">Failed</option>
              <option value="blocked">Blocked</option>
            </select>

          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {filteredLogs.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800">
                {totalActions}
              </span>{" "}
              actions
            </p>

            {(search || statusFilter !== "all") && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
              >
                <X size={16} />
                Reset Filters
              </button>
            )}

          </div>
        </div>

        {/* Action History */}
        <div className="min-w-0 overflow-hidden rounded-xl bg-white shadow-sm">

          {loading && logs.length === 0 ? (
            <p className="p-6 text-slate-500">
              Loading history...
            </p>
          ) : error && logs.length === 0 ? (
            <div className="p-6">
              <p className="mb-4 break-words text-red-600">{error}</p>

              <button
                onClick={fetchHistory}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
              >
                Try Again
              </button>
            </div>
          ) : filteredLogs.length === 0 ? (
            <div className="p-8 text-center">
              <HistoryIcon size={35} className="mx-auto mb-3 text-slate-300" />

              <h3 className="font-semibold text-slate-700">
                No matching actions found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or status filter.
              </p>

              <button
                onClick={resetFilters}
                className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Mobile Action Cards */}
              <div className="space-y-3 p-3 sm:hidden">
                {filteredLogs.map((log) => (
                  <div
                    key={log._id}
                    className="min-w-0 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="break-all text-sm font-bold text-slate-800">
                        {log.action}
                      </span>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                          statusStyle[log.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {log.status}
                      </span>
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase text-slate-400">
                        Details
                      </p>

                      <p className="break-words text-sm leading-5 text-slate-600">
                        {log.details}
                      </p>
                    </div>

                    <div className="mt-3 border-t border-slate-100 pt-3">
                      <p className="text-xs text-slate-400">
                        Date & Time
                      </p>

                      <p className="mt-1 break-words text-xs text-slate-600">
                        {formatDate(log.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop History Table */}
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="p-4">Action</th>
                      <th className="p-4">Details</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredLogs.map((log) => (
                      <tr
                        key={log._id}
                        className="border-t border-slate-100 hover:bg-slate-50"
                      >
                        <td className="p-4 font-medium text-slate-800">
                          {log.action}
                        </td>

                        <td className="max-w-xs break-words p-4 text-slate-600">
                          {log.details}
                        </td>

                        <td className="p-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyle[log.status] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {log.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap p-4 text-slate-500">
                          {formatDate(log.timestamp)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {error && logs.length > 0 && (
          <p className="mt-3 text-sm text-red-600">{error}</p>
        )}

      </main>
    </div>
  );
}

export default History;
