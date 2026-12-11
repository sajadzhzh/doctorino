
import StatCard from "@/Components/StatCard/StatCard";
import "./DoctorStatsCards.css";
import { FiCalendar, FiClock, FiUsers, FiStar } from "react-icons/fi";

const stats = [
  {
    title: "نوبت‌های امروز",
    value: 8,
    description: "۲ نوبت باقی‌مانده",
    icon: FiCalendar,
    color: "blue" as const,
  },
  {
    title: "نوبت‌های در انتظار",
    value: 5,
    description: "نیازمند بررسی",
    icon: FiClock,
    color: "orange" as const,
  },
  {
    title: "کل بیماران",
    value: 128,
    description: "در مجموع",
    icon: FiUsers,
    color: "green" as const,
  },
  {
    title: "میانگین امتیاز",
    value: "4.8",
    description: "از ۵ امتیاز",
    icon: FiStar,
    color: "purple" as const,
  },
];

export default function DoctorStatsCards() {
  return (
    <section className="doctor-stats-cards">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </section>
  );
}
