import React, { useEffect, useState } from "react";
import { Gem, Sparkle } from "lucide-react";
import { Protect, useAuth } from "@clerk/clerk-react";
import CreationItem from "../components/CreationItem";
import ReviewResume from "./ReviewResume";
import ShimmerLoader from "../components/ShimmerLoader";
import axios from "axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Dashboard = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCreation, setSelectedCreation] = useState(null);
  const { getToken } = useAuth();

  const getDashboardData = async () => {
    try {
      const { data } = await axios.get("/api/user/get-user-creations", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) setCreations(data.creations);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  // Prepare data for charts
  const creationTypes = creations.reduce((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(creationTypes).map(([type, count]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    value: count,
  }));

  const COLORS = [
    "#667eea",
    "#764ba2",
    "#f093fb",
    "#f5576c",
    "#4facfe",
    "#00f2fe",
  ];

  return (
    <motion.div
      className="h-full overflow-y-scroll p-6 max-w-6xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Cards */}
      <div className="flex justify-start gap-4 flex-wrap mb-8">
        {/* Total Creations */}
        <motion.div
          className="flex justify-between items-center w-72 p-4 px-6 glass rounded-xl glow-hover"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <div style={{ color: "var(--text-secondary)" }}>
            <p className="text-sm">Total Creations</p>
            <h2
              className="text-xl font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {creations.length}
            </h2>
          </div>
          <div className="w-10 h-10 rounded-lg gradient-bg text-white flex justify-center items-center">
            <Sparkle className="w-5 text-white" />
          </div>
        </motion.div>

        {/* Active Plan */}
        <motion.div
          className="flex justify-between items-center w-72 p-4 px-6 glass rounded-xl glow-hover"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <div style={{ color: "var(--text-secondary)" }}>
            <p className="text-sm">Active Plan</p>
            <h2
              className="text-xl font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              <Protect plan="premium" fallback="Free">
                Premium
              </Protect>
            </h2>
          </div>
          <div className="w-10 h-10 rounded-lg gradient-bg-secondary text-white flex justify-center items-center">
            <Gem className="w-5 text-white" />
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            className="glass p-6 rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ShimmerLoader className="h-4 w-32 mb-4 rounded" />
            <ShimmerLoader className="h-40 rounded" />
          </motion.div>
          <motion.div
            className="glass p-6 rounded-xl"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <ShimmerLoader className="h-4 w-32 mb-4 rounded" />
            <ShimmerLoader className="h-40 rounded" />
          </motion.div>
        </div>
      ) : (
        creations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.div
              className="glass p-6 rounded-xl glow-hover"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3
                className="text-lg font-semibold mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                Creation Types
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border-color)"
                  />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <Tooltip
                    contentStyle={{
                      background: "var(--glass-bg)",
                      border: "1px solid var(--glass-border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar
                    dataKey="value"
                    fill="#667eea"
                    animationBegin={0}
                    animationDuration={1000}
                  />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              className="glass p-6 rounded-xl glow-hover"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3
                className="text-lg font-semibold mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                Distribution
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    animationBegin={0}
                    animationDuration={1000}
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        )
      )}

      {/* Main Content */}
      {loading ? (
        <div className="flex justify-center items-center h-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <ShimmerLoader key={i} className="h-32 rounded-xl" />
            ))}
          </div>
        </div>
      ) : (
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p
            className="mt-6 mb-4 text-lg font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Recent Creations
          </p>
          {creations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <CreationItem
                item={item}
                onSelect={() => setSelectedCreation(item)}
                onDelete={(deletedId) =>
                  setCreations((prev) => prev.filter((c) => c.id !== deletedId))
                }
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Conditionally render Review Resume */}
      {selectedCreation && selectedCreation.type === "resume-review" && (
        <motion.div
          className="mt-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ReviewResume data={selectedCreation} />
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;
