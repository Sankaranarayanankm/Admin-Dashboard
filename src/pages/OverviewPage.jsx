import Header from "../components/Header";
import { motion } from "framer-motion";
import StartCard from "../components/StatCard";
import { STATS_DATA } from "../constants/overview-data";
import SalesOverviewChart from "../components/Overview/SalesOverviewChart";
import CategoryDistributionChar from "../components/Overview/CategoryDistributionChar";
import SalesChannelChart from "../components/Overview/SalesChannelChart";
import StatCard from "../components/StatCard";

const OverviewPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Overview" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {STATS_DATA.map((item) => {
            return <StatCard key={item.name} {...item} />;
          })}
        </motion.div>

        {/* adding charts here  */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SalesOverviewChart />
          <CategoryDistributionChar />
          {/* <SalesChannelChart /> */}
          <div className="lg:col-span-2">
            <SalesChannelChart />
          </div>
        </div>
      </main>
    </div>
  );
};

export default OverviewPage;
