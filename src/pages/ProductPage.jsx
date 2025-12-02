import { motion } from "framer-motion";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import { PRODUCT_DATA } from "../constants/products-data";
import ProductTable from "../components/products/ProductTable";
import CategoryDistributionChar from "../components/Overview/CategoryDistributionChar";
import SalesTrendChart from "../components/products/SalesTrendChart";

const ProductPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Products" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {PRODUCT_DATA.map((item) => {
            return <StatCard key={item.name} {...item} />;
          })}
        </motion.div>

        <ProductTable />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <SalesTrendChart />
          <CategoryDistributionChar />
        </div>
      </main>
    </div>
  );
};

export default ProductPage;
