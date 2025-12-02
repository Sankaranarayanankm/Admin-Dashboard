import Header from "../components/Header";
import StatCard from "../components/StatCard";
import { motion } from "framer-motion";
import { ORDER_DETAILS } from "../constants/orders-data";
import OrderDistribution from "../components/orders/OrderDistribution";
import DailyOrders from "../components/orders/DailyOrders";
import OrdersTable from "../components/orders/OrdersTable";

const OrdersPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Orders" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {ORDER_DETAILS.map((item) => {
            return <StatCard key={item.name} {...item} />;
          })}
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <DailyOrders />
          <OrderDistribution />
        </div>
        <OrdersTable />
      </main>
    </div>
  );
};

export default OrdersPage;
