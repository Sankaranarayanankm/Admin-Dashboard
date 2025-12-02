import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Eye } from "lucide-react";
import { ORDER_DATA } from "../../constants/orders-data";

const OrdersTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredOrders, setFilteredOrders] = useState(ORDER_DATA);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const updatedItems = ORDER_DATA.filter(
      (item) =>
        item.customer.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term)
    );
    setFilteredOrders(updatedItems);
  };
  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-medium mb-4 text-gray-100">Order List</h2>
        <div className="relative">
          <input
            value={searchTerm}
            onChange={handleSearch}
            type="text"
            placeholder="Search orders"
            className="bg-gray-700 placeholder-gray-400 rounded-lg pl-10 py-2 focus:outline-none focus:ring-2 foucs:ring-blue-500"
          />
          <Search
            className="absolute left-3 top-2.5 text-gray-4
        "
            size={18}
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide divide-gray-700">
            {ORDER_DATA.map((item) => {
              return (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                    {item.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                    {item.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                    {item.total.toFixed(2)}
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      item.status === "Delivered"
                        ? " text-green-800"
                        : item.status == "Processing"
                        ? " text-yellow-800"
                        : item.status == "Shipped"
                        ? " text-blue-800"
                        : " text-red-800"
                    } `}
                  >
                    {item.status}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                    <Eye color="white" />
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
          s
        </table>
      </div>
    </motion.div>
  );
};

export default OrdersTable;
