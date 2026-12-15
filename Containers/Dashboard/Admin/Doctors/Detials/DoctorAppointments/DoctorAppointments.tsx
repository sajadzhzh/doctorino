
import {
  FiCalendar,
  FiClock,
  FiUser,
} from "react-icons/fi";

import type { DoctorAppointment } from "../DoctorDetailsContainer";
import "./DoctorAppointments.css";

interface Props {
  appointments: DoctorAppointment[];
}

const statusLabels = {
  completed: "تکمیل‌شده",
  upcoming: "پیش‌رو",
  cancelled: "لغوشده",
};

export default function DoctorAppointments({ appointments }: Props) {
  return (
    <section className="admin-doctor-appointments">
      <div className="admin-doctor-appointments-header">
        <div>
          <h2 className="admin-doctor-section-title">سوابق نوبت‌ها</h2>
          <p>آخرین نوبت‌های ثبت‌شده برای این پزشک</p>
        </div>

        <span>
          {appointments.length.toLocaleString("fa-IR")} نوبت
        </span>
      </div>

      {appointments.length > 0 ? (
        <div className="admin-doctor-appointments-list">
          {appointments.map((appointment) => (
            <article
              className="admin-doctor-appointment-item"
              key={appointment.id}
            >
              <div className="admin-doctor-appointment-patient">
                <div className="admin-doctor-appointment-avatar">
                  <FiUser />
                </div>

                <div>
                  <h3>{appointment.patientName}</h3>
                  <span>بیمار</span>
                </div>
              </div>

              <div className="admin-doctor-appointment-meta">
                <span>
                  <FiCalendar />
                  {appointment.date}
                </span>

                <span>
                  <FiClock />
                  {appointment.time}
                </span>
              </div>

              <div className="admin-doctor-appointment-side">
                <span className="admin-doctor-appointment-type">
                  {appointment.visitType}
                </span>

                <span
                  className={`admin-doctor-appointment-status ${appointment.status}`}
                >
                  {statusLabels[appointment.status]}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="admin-doctor-appointments-empty">
          <FiCalendar />
          <p>هنوز نوبتی برای این پزشک ثبت نشده است.</p>
        </div>
      )}
    </section>
  );
}
