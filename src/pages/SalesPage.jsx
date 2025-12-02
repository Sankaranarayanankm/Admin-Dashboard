import Header from "../components/Header";
import DailySalesTrend from "../components/sales/DailySalesTrend";
import SalesByCategoryChart from "../components/sales/SalesByCategoryChart";
import SalesPageOverviewChart from "../components/sales/SalesPageOverviewChart";
import StatCard from "../components/StatCard";
import { USER_DETAILS } from "../constants/user-data";
import { motion } from "framer-motion";

const SalesPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Sales" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {USER_DETAILS.map((item) => {
            return <StatCard key={item.name} {...item} />;
          })}
        </motion.div>
        <SalesPageOverviewChart />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <SalesByCategoryChart />
          <DailySalesTrend />
        </div>
      </main>
    </div>
  );
};

export default SalesPage;
