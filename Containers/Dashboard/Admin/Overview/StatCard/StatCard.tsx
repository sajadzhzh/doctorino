
import {
  FiUsers,
  FiUserCheck,
  FiCalendar,
  FiClock,
} from "react-icons/fi";


import "./StatCard.css";
import StatCard, { AdminStat } from "@/Components/StatCard/StatCard";


const stats: AdminStat[] = [
  {
    title: "کل کاربران",
    value: "۲,۴۸۰",
    description: "کاربران ثبت‌نام‌شده",
    icon: FiUsers,
    color: "blue",
  },
  {
    title: "پزشکان فعال",
    value: "۱۲۸",
    description: "پزشکان تأییدشده",
    icon: FiUserCheck,
    color: "green",
  },
  {
    title: "کل نوبت‌ها",
    value: "۳,۸۴۰",
    description: "نوبت‌های ثبت‌شده",
    icon: FiCalendar,
    color: "purple",
  },
  {
    title: "درخواست‌های پزشک",
    value: "۱۲",
    description: "در انتظار بررسی",
    icon: FiClock,
    color: "orange",
  },
];

export default function AdminStatCards() {
  return (
    <section className="admin-stat-cards">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </section>
  );
}
