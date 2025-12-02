import {
  BarChart2,
  Settings,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  {
    name: "Overview",
    icon: BarChart2,
    color: "#6366f1",
    path: "/",
  },
  {
    name: "Products",
    icon: ShoppingBag,
    color: "#8B5CF6",
    path: "/products",
  },
  {
    name: "Users",
    icon: Users,
    color: "#EC4899",
    path: "/users",
  },
  {
    name: "Sales",
    icon: ShoppingBag,
    color: "#108981",
    path: "/sales",
  },
  {
    name: "Orders",
    icon: ShoppingCart,
    color: "#F59E0B",
    path: "/orders",
  },
  // {
  //   name: "Analytics",
  //   icon: TrendingUp,
  //   color: "#3BB2G6",
  //   path: "/analytics",
  // },
  // {
  //   name: "Settings",
  //   icon: Settings,
  //   color: "#6EE7B7",
  //   path: "/settings",
  // },
];
