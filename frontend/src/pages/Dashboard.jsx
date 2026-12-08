
import { useEffect, useState } from "react";
import {
  BarChart3,
  ShoppingCart,
  IndianRupee,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw
} from "lucide-react";

import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user } = useAuth();

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/analytics");
      setAnalytics(response.data.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load analytics"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount || 0);

  const overview = analytics?.overview || {};

  const orderStatusData = [
    { name: "Completed", value: overview.completedOrders || 0 },
    { name: "Pending", value: overview.pendingOrders || 0 },
    { name: "Failed", value: overview.failedOrders || 0 }
  ];

  const chartColors = ["#16a34a", "#f59e0b", "#dc2626"];

  const cards = [
    {
      title: "Total Orders",
      value: overview.totalOrders || 0,
      icon: ShoppingCart,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Total Revenue",
      value: formatCurrency(overview.totalRevenue),
      icon: IndianRupee,
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      title: "Pending Orders",
      value: overview.pendingOrders || 0,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
    {
      title: "Completed Orders",
      value: overview.completedOrders || 0,
      icon: CheckCircle,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "Failed Orders",
      value: overview.failedOrders || 0,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50"
    }
  ];

  if (loading && !analytics) {
    return (
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar />
        <main className="min-w-0 flex-1 p-6 text-slate-600 md:p-8">
          Loading dashboard...
        </main>
      </div>
    );
  }

  if (error && !analytics) {
    return (
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar />
        <main className="min-w-0 flex-1 p-6 md:p-8">
          <p className="mb-4 text-red-600">{error}</p>
          <button
            onClick={fetchAnalytics}
            className="rounded-lg bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
          >
            Try Again
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 md:p-8">

        {/* Dashboard Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Welcome back, {user?.name || "User"}!
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Here's your business operations overview for today.
            </p>
          </div>

          <button
            onClick={fetchAnalytics}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            {loading ? "Refreshing..." : "Refresh Data"}
          </button>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error} — Showing previously loaded data.
          </p>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="min-w-0 rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-slate-500">
                    {card.title}
                  </p>

                  <div className={`rounded-lg p-2 ${card.bg}`}>
                    <Icon className={card.color} size={22} />
                  </div>
                </div>

                <h2 className="mt-4 break-words text-2xl font-bold text-slate-900">
                  {card.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Order Status Pie Chart */}
        <div className="mt-6 rounded-xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Order Status Distribution
          </h2>

          <div className="h-64 w-full sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius="65%"
                  label
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={chartColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend
                  verticalAlign="bottom"
                  height={30}
                  wrapperStyle={{ fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* City Revenue Bar Chart */}
        <div className="mt-6 rounded-xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            City-wise Revenue
          </h2>

          <div className="h-64 w-full sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={analytics?.citySales || []}
                margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="_id"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  width={55}
                />

                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                />

                <Legend />

                <Bar
                  dataKey="totalRevenue"
                  name="Revenue"
                  fill="#6366f1"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* City Sales and Recent Orders */}
        <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2 sm:mt-8">

          {/* City-wise Sales */}
          <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              City-wise Sales
            </h2>

            {analytics?.citySales?.map((city) => (
              <div
                key={city._id}
                className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3"
              >
                <div>
                  <p className="font-medium text-slate-800">
                    {city._id}
                  </p>

                  <p className="text-sm text-slate-500">
                    {city.totalOrders} orders
                  </p>
                </div>

                <p className="font-semibold text-green-600">
                  {formatCurrency(city.totalRevenue)}
                </p>
              </div>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
              <BarChart3 size={20} />
              Recent Orders
            </h2>

            {analytics?.recentOrders?.map((order) => (
              <div
                key={order._id}
                className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-3"
              >
                <div className="min-w-0">
                  <p className="break-words font-medium text-slate-800">
                    {order.orderId} — {order.product}
                  </p>

                  <p className="text-sm text-slate-500">
                    {order.city}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-slate-800">
                    {formatCurrency(order.amount)}
                  </p>

                  <p className="text-xs capitalize text-slate-500">
                    {order.status}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        <p className="mt-8 pb-2 text-center text-xs text-slate-400">
          IntentFlow AI • Intelligent and secure business automation
        </p>

      </main>
    </div>
  );
}

export default Dashboard;
