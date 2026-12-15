
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiStar,
  FiUsers,
  FiXCircle,
} from "react-icons/fi";

import "./DoctorOverview.css";

interface Props {
  rating: number;
  patientsCount: number;
  totalAppointments: number;
  completedAppointments: number;
  upcomingAppointments: number;
  cancelledAppointments: number;
}

export default function DoctorOverview({
  rating,
  patientsCount,
  totalAppointments,
  completedAppointments,
  upcomingAppointments,
  cancelledAppointments,
}: Props) {
  const stats = [
    {
      title: "امتیاز پزشک",
      value: rating.toLocaleString("fa-IR"),
      icon: FiStar,
      color: "orange",
    },
    {
      title: "تعداد بیماران",
      value: patientsCount.toLocaleString("fa-IR"),
      icon: FiUsers,
      color: "purple",
    },
    {
      title: "کل نوبت‌ها",
      value: totalAppointments.toLocaleString("fa-IR"),
      icon: FiCalendar,
      color: "blue",
    },
    {
      title: "نوبت‌های تکمیل‌شده",
      value: completedAppointments.toLocaleString("fa-IR"),
      icon: FiCheckCircle,
      color: "green",
    },
    {
      title: "نوبت‌های پیش‌رو",
      value: upcomingAppointments.toLocaleString("fa-IR"),
      icon: FiClock,
      color: "blue",
    },
    {
      title: "نوبت‌های لغوشده",
      value: cancelledAppointments.toLocaleString("fa-IR"),
      icon: FiXCircle,
      color: "red",
    },
  ] as const;

  return (
    <section className="admin-doctor-overview">
      <h2 className="admin-doctor-section-title">آمار عملکرد پزشک</h2>

      <div className="admin-doctor-overview-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className={`admin-doctor-overview-card ${stat.color}`}
              key={stat.title}
            >
              <div className="admin-doctor-overview-icon">
                <Icon />
              </div>

              <div>
                <span>{stat.title}</span>
                <strong>{stat.value}</strong>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
