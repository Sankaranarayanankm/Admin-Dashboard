import { Zap, Users, ShoppingBag, BarChart2 } from "lucide-react";

export const CATEGORY_DATA = [
  { name: "Electronics", value: 4500 },
  { name: "Fashion", value: 3800 },
  { name: "Home Appliances", value: 2900 },
  { name: "Beauty & Personal Care", value: 2100 },
  { name: "Sports & Fitness", value: 1700 },
];

export const COLORS = ["#6366F1", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B"];

export const STATS_DATA = [
  {
    name: "Total Sales",
    icon: Zap,
    value: "$12,345",
    color: "#6366F1",
  },
  {
    name: "New Users",
    icon: Users,
    value: "$1,234",
    color: "#8B5CF6",
  },
  {
    name: "Total Products",
    icon: ShoppingBag,
    value: "$567",
    color: "#EC4899",
  },
  {
    name: "Conversion Rate",
    icon: BarChart2,
    value: "12.5%",
    color: "#10B981",
  },
];

export const SALES_DATA = [
  { name: "Jan", sales: 4200 },
  { name: "Feb", sales: 4500 },
  { name: "Mar", sales: 4800 },
  { name: "Apr", sales: 5200 },
  { name: "May", sales: 5600 },
  { name: "Jun", sales: 6000 },
  { name: "Jul", sales: 6300 },
  { name: "Aug", sales: 6700 },
  { name: "Sep", sales: 7000 },
  { name: "Oct", sales: 7200 },
  { name: "Nov", sales: 7400 },
  { name: "Dec", sales: 7500 },
];

export const SALES_CHANNEL_DATA = [
  { name: "Online Store", value: 4500 },
  { name: "Retail Stores", value: 3800 },
  { name: "Wholesale", value: 2900 },
  { name: "Mobile App", value: 2100 },
  { name: "Social Media Sales", value: 1700 },
];
