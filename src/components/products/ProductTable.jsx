import { motion } from "framer-motion";
import { Edit, Search, Trash, Trash2 } from "lucide-react";
import { useState } from "react";
import { PRODUCT_TABLE_DATA } from "../../constants/products-data";

const ProductTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(PRODUCT_TABLE_DATA);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const updatedProducts = PRODUCT_TABLE_DATA.filter(
      (item) =>
        item["name"]?.toLocaleLowerCase().includes(term) ||
        item["category"].toLocaleLowerCase().includes(term)
    );
    setFilteredProducts(updatedProducts);
  };
  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl
      p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex justify-between items-center mb-6">
        <div className="text-xl font-semibold text-gray-100">Product List</div>
        <div className="relative">
          <input
            value={searchTerm}
            onChange={(e) => handleSearch(e)}
            className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Search products..."
          />
          <Search className="absolute left-3 top-2 text-gray-400" size={18} />
        </div>
      </div>
      <div className="overflow-x-auto ">
        <table className="min-w-full divide-y divide-gray-700 ">
          <thead>
            <tr>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Category
              </th>{" "}
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Price
              </th>{" "}
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Stock
              </th>{" "}
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Sales
              </th>
              <th className="px-6 py-3 text-sx font-medium text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="dividy-y divide-gray-700 ">
            {filteredProducts.map((item) => {
              return (
                <motion.tr
                  key={item.id}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  initial={{ opacity: 0 }}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100 flex gap-2">
                    {item.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {item.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {item.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {item.stock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {item.sales}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <button>
                      {" "}
                      <Edit className="text-indigo-400 hover:text-indigo-300 mr-2" />{" "}
                    </button>
                    <button
                      className="text-red-400 hover:text-red-300
                    "
                    >
                      <Trash />
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ProductTable;
