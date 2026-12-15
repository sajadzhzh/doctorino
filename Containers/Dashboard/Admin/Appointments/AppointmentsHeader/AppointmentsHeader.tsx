
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiXCircle,
} from "react-icons/fi";

import "./AppointmentsHeader.css";

interface Props {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
}

export default function AppointmentsHeader({
  total,
  pending,
  confirmed,
  completed,
  cancelled,
}: Props) {
  const stats = [
    { label: "کل نوبت‌ها", value: total, icon: FiCalendar, color: "blue" },
    { label: "در انتظار تأیید", value: pending, icon: FiClock, color: "orange" },
    { label: "تأیید شده", value: confirmed, icon: FiCheckCircle, color: "green" },
    { label: "تکمیل شده", value: completed, icon: FiCheckCircle, color: "purple" },
    { label: "لغو شده", value: cancelled, icon: FiXCircle, color: "red" },
  ];

  return (
    <header className="admin-appointments-header">
      <div className="admin-appointments-heading">
        <div>
          <h1>مدیریت نوبت‌ها</h1>
          <p>مشاهده و بررسی تمام نوبت‌های ثبت‌شده در دکترینو</p>
        </div>
      </div>

      <div className="admin-appointments-summary">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className={`admin-appointments-summary-card ${stat.color}`}
              key={stat.label}
            >
              <div className="admin-appointments-summary-icon">
                <Icon />
              </div>

              <div>
                <span>{stat.label}</span>
                <strong>{stat.value.toLocaleString("fa-IR")}</strong>
              </div>
            </article>
          );
        })}
      </div>
    </header>
  );
}
