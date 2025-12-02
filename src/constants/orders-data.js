import { CheckCircle, Clock, DollarSign, ShoppingBag } from "lucide-react";

export const ORDER_STATS = {
  totalOrders: "1,234",
  pendingOrders: "56",
  completeOrders: "1,178",
  totalRevenue: "$98,765",
};

export const ORDER_DETAILS = [
  {
    name: "Total Orders",
    icon: ShoppingBag,
    value: ORDER_STATS.totalOrders,
    color: "#6366f1",
  },
  {
    name: "Pending Orders",
    icon: Clock,
    value: ORDER_STATS.pendingOrders,
    color: "#f59e0b",
  },
  {
    name: "Completed Orders",
    icon: CheckCircle,
    value: ORDER_STATS.completeOrders,
    color: "#10b981",
  },
  {
    name: "Total Revenue",
    icon: DollarSign,
    value: ORDER_STATS.totalRevenue,
    color: "#ef4444",
  },
];

export const DAILY_ORDER_DATA = [
  { date: "07/01", orders: 45 },
  { date: "07/02", orders: 52 },
  { date: "07/03", orders: 48 },
  { date: "07/04", orders: 60 },
  { date: "07/05", orders: 55 },
  { date: "07/06", orders: 62 },
  { date: "07/07", orders: 58 },
];

export const ORDER_STATUS_DATA = [
  { name: "Pending", value: 30 },
  { name: "Processing", value: 45 },
  { name: "Skipped", value: 60 },
  { name: "Delivered", value: 120 },
];

export const ORDER_DATA = [
  {
    id: "ORD001",
    customer: "John Doe",
    total: 235.4,
    status: "Delivered",
    date: "2024-07-01",
  },
  {
    id: "ORD002",
    customer: "Emma Wilson",
    total: 120.99,
    status: "Pending",
    date: "2024-07-02",
  },
  {
    id: "ORD003",
    customer: "Michael Brown",
    total: 540.0,
    status: "Processing",
    date: "2024-07-03",
  },
  {
    id: "ORD004",
    customer: "Sophia Johnson",
    total: 89.5,
    status: "Cancelled",
    date: "2024-07-04",
  },
  {
    id: "ORD005",
    customer: "Daniel Smith",
    total: 310.25,
    status: "Delivered",
    date: "2024-07-05",
  },
  {
    id: "ORD006",
    customer: "Olivia Martinez",
    total: 455.75,
    status: "Shipped",
    date: "2024-07-06",
  },
];
