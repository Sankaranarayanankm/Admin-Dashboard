import { CheckCircle, UserCheck, UserIcon, UserPlus } from "lucide-react";

const userStatus = {
  totalUsers: 152845,
  newUsersToday: 235,
  activeUsers: 9845,
  churnRate: "2.4%",
};

export const USER_DETAILS = [
  {
    name: "Total Hours",
    icon: UserIcon,
    value: userStatus.totalUsers,
    color: "#6366F1",
  },
  {
    name: "New Users Today",
    icon: UserPlus,
    value: userStatus.newUsersToday,
    color: "#10B981", // green
  },
  {
    name: "Completed Tasks",
    icon: CheckCircle,
    value: userStatus.activeUsers,
    color: "#F59E0B",
  },
  {
    name: "Active Users",
    icon: UserCheck,
    value: userStatus.churnRate,
    color: "#EF4444",
  },
];

export const USERS_LIST = [
  {
    id: 1,
    name: "Sankara Komana",
    email: "sankara@example.com",
    role: "admin",
    status: "active",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@example.com",
    role: "customer",
    status: "inactive",
  },
  {
    id: 3,
    name: "Arun Kumar",
    email: "arun@example.com",
    role: "moderator",
    status: "active",
  },
  {
    id: 4,
    name: "Meera Joshi",
    email: "meera@example.com",
    role: "customer",
    status: "active",
  },
  {
    id: 5,
    name: "Vikram Rao",
    email: "vikram@example.com",
    role: "admin",
    status: "inactive",
  },
];

export const USER_GROWTH_DATA = [
  { month: "Jan", users: 1000 },
  { month: "Feb", users: 1500 },
  { month: "Mar", users: 1800 },
  { month: "Apr", users: 2200 },
  { month: "May", users: 2600 },
  { month: "Jun", users: 3000 },
];

export const USER_ACTIVITY_DATA = [
  {
    name: "Mon",
    "0-4": 20,
    "4-8": 40,
    "8-12": 60,
    "12-16": 80,
    "16-20": 100,
    "20-24": 30,
  },
  {
    name: "Tue",
    "0-4": 25,
    "4-8": 45,
    "8-12": 70,
    "12-16": 90,
    "16-20": 110,
    "20-24": 35,
  },
  {
    name: "Wed",
    "0-4": 22,
    "4-8": 42,
    "8-12": 65,
    "12-16": 85,
    "16-20": 105,
    "20-24": 32,
  },
  {
    name: "Thu",
    "0-4": 18,
    "4-8": 38,
    "8-12": 58,
    "12-16": 78,
    "16-20": 98,
    "20-24": 28,
  },
  {
    name: "Fri",
    "0-4": 26,
    "4-8": 48,
    "8-12": 72,
    "12-16": 95,
    "16-20": 120,
    "20-24": 40,
  },
  {
    name: "Sat",
    "0-4": 15,
    "4-8": 35,
    "8-12": 55,
    "12-16": 75,
    "16-20": 95,
    "20-24": 25,
  },
  {
    name: "Sun",
    "0-4": 10,
    "4-8": 30,
    "8-12": 50,
    "12-16": 70,
    "16-20": 90,
    "20-24": 20,
  },
];

export const USER_DEMOGRAPHICS_DATA = [
  { name: "18-24", value: 20 },
  { name: "25-34", value: 35 },
  { name: "35-44", value: 25 },
  { name: "45-54", value: 15 },
  { name: "55+", value: 10 },
];
