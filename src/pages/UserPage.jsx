import { motion } from "framer-motion";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import { UserCheck, UserIcon } from "lucide-react";
import { USER_DETAILS } from "../constants/user-data";
import UserTable from "../components/Users/UserTable";
import UserGrowthChart from "../components/Users/UserGrowthChart";
import UserActivityHeatMap from "../components/Users/UserActivityHeatMap";
import UserDemographicChart from "../components/Users/UserDemographicChart";

const UserPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Users" />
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

        <UserTable />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <UserGrowthChart />
          <UserActivityHeatMap />
          <div className="lg:col-span-2">
            <UserDemographicChart />
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserPage;
