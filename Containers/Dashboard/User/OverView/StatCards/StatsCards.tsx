
import {
  FiCalendar,
  FiCheckCircle,
  FiMessageSquare,
} from "react-icons/fi";

import "./StatsCards.css";
import StatCard from "@/Components/StatCard/StatCard";

const stats = [
  {
    id: 1,
    title: "نوبت‌های پیش‌رو",
    value: 3,
    description: "نوبت در انتظار مراجعه",
    icon: FiCalendar,
    color: "blue" as const,
  },
  {
    id: 2,
    title: "نوبت‌های انجام‌شده",
    value: 12,
    description: "مراجعه موفق به پزشک",
    icon: FiCheckCircle,
    color: "green" as const,
  },
  {
    id: 3,
    title: "نظرات ثبت‌شده",
    value: 8,
    description: "نظر درباره پزشکان",
    icon: FiMessageSquare,
    color: "purple" as const,
  },
];

export default function StatsCards() {
  return (
    <section className="stats-section" aria-label="آمار حساب کاربری">
      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>
    </section>
  );
}
