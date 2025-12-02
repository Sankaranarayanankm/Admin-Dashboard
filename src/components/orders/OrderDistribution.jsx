import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { ORDER_STATUS_DATA } from "../../constants/orders-data";

import { COLORS } from "../../constants/overview-data";
const OrderDistribution = () => {
  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h2 className="text-lg font-medium mb-4 text-gray-100">
        Order Status Distribution
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={ORDER_STATUS_DATA}
            cx={"50%"}
            cy={"50%"}
            outerRadius={80}
            fill="#8884d8"
            dataKey={"value"}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)} %`
            }
          >
            {ORDER_STATUS_DATA.map((item, index) => {
              return <Cell key={index} fill={COLORS[index % COLORS.length]} />;
            })}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(31,41,55,0.8",
              borderColor: "#4b5563",
            }}
            itemStyle={{ color: "#E5E7EB" }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default OrderDistribution;
