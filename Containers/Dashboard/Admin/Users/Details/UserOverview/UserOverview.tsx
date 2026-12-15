
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiXCircle,
} from "react-icons/fi";

import "./UserOverview.css";

interface Props {
  totalAppointments: number;
  completedAppointments: number;
  upcomingAppointments: number;
  cancelledAppointments: number;
}

export default function UserOverview({
  totalAppointments,
  completedAppointments,
  upcomingAppointments,
  cancelledAppointments,
}: Props) {
  const stats = [
    {
      title: "کل نوبت‌ها",
      value: totalAppointments,
      icon: FiCalendar,
      color: "blue",
    },
    {
      title: "نوبت‌های تکمیل‌شده",
      value: completedAppointments,
      icon: FiCheckCircle,
      color: "green",
    },
    {
      title: "نوبت‌های پیش‌رو",
      value: upcomingAppointments,
      icon: FiClock,
      color: "orange",
    },
    {
      title: "نوبت‌های لغوشده",
      value: cancelledAppointments,
      icon: FiXCircle,
      color: "red",
    },
  ] as const;

  return (
    <section className="user-overview">
      <h2 className="user-details-section-title">آمار فعالیت کاربر</h2>

      <div className="user-overview-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className={`user-overview-card ${stat.color}`}
              key={stat.title}
            >
              <div className="user-overview-icon">
                <Icon />
              </div>

              <div>
                <span>{stat.title}</span>
                <strong>{stat.value.toLocaleString("fa-IR")}</strong>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
