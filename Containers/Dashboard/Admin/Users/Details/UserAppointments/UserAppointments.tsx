
import Link from "next/link";
import {
  FiCalendar,
  FiClock,
  FiArrowLeft,
} from "react-icons/fi";

import type { UserAppointment } from "../UserDetailsContainer";
import "./UserAppointments.css";

interface Props {
  appointments: UserAppointment[];
}

const statusLabels = {
  completed: "تکمیل‌شده",
  upcoming: "پیش‌رو",
  cancelled: "لغوشده",
};

export default function UserAppointments({ appointments }: Props) {
  return (
    <section className="user-appointments">
      <div className="user-appointments-header">
        <div>
          <h2 className="user-details-section-title">سوابق نوبت‌ها</h2>
          <p>لیست نوبت‌های ثبت‌شده توسط این کاربر</p>
        </div>

        <span className="user-appointments-count">
          {appointments.length.toLocaleString("fa-IR")} نوبت
        </span>
      </div>

      {appointments.length > 0 ? (
        <div className="user-appointments-list">
          {appointments.map((appointment) => (
            <article
              className="user-appointment-item"
              key={appointment.id}
            >
              <div className="user-appointment-main">
                <div className="user-appointment-icon">
                  <FiCalendar />
                </div>

                <div className="user-appointment-info">
                  <h3>{appointment.doctorName}</h3>
                  <span>{appointment.specialty}</span>

                  <div className="user-appointment-meta">
                    <span>
                      <FiCalendar />
                      {appointment.date}
                    </span>

                    <span>
                      <FiClock />
                      {appointment.time}
                    </span>
                  </div>
                </div>
              </div>

              <div className="user-appointment-side">
                <span
                  className={`user-appointment-status ${appointment.status}`}
                >
                  {statusLabels[appointment.status]}
                </span>

                <Link
                  href={`/dashboard/admin/appointments/${appointment.id}`}
                  className="user-appointment-link"
                  aria-label={`مشاهده نوبت ${appointment.id}`}
                >
                  <FiArrowLeft />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="user-appointments-empty">
          <FiCalendar />
          <p>این کاربر تاکنون نوبتی ثبت نکرده است.</p>
        </div>
      )}
    </section>
  );
}
