import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";
import { USER_ACTIVITY_DATA } from "../../constants/user-data";

const UserActivityHeatMap = () => {
  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h2 className="text-lg font-medium mb-4 text-gray-100">
        User Activity Heat Map
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={USER_ACTIVITY_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey={"name"} stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(31,41,55,0.8",
              borderColor: "#4B5563",
            }}
            itemStyle={{ color: "#ESE7EB" }}
          />
          <Legend />
          <Bar dataKey="0-4" stackId="a" fill="#6366F1" />
          <Bar dataKey="4-8" stackId="a" fill="#8B5cf6" />
          <Bar dataKey="8-12" stackId="a" fill="#ec4899" />
          <Bar dataKey="12-16" stackId="a" fill="#10b981" />
          <Bar dataKey="16-20" stackId="a" fill="#f59e0b" />
          <Bar dataKey="20-24" stackId="a" fill="#2b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default UserActivityHeatMap;
