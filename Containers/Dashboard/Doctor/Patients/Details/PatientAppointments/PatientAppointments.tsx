
import { FiCalendar, FiClock } from "react-icons/fi";
import "./PatientAppointments.css";

interface PatientAppointment {
  id: number;
  date: string;
  time: string;
  visitType: string;
  status: "completed" | "cancelled" | "upcoming";
}

interface PatientAppointmentsProps {
  appointments: PatientAppointment[];
}

const statusLabels = {
  completed: "تکمیل شده",
  cancelled: "لغو شده",
  upcoming: "پیش‌رو",
};

export default function PatientAppointments({
  appointments,
}: PatientAppointmentsProps) {
  return (
    <section className="patient-appointments">
      <div className="patient-appointments-header">
        <h2>سوابق نوبت‌ها</h2>
        <span>{appointments.length} نوبت</span>
      </div>

      {appointments.length === 0 ? (
        <p className="patient-appointments-empty">
          هنوز سابقه نوبتی برای این بیمار ثبت نشده است.
        </p>
      ) : (
        <div className="patient-appointments-list">
          {appointments.map((appointment) => (
            <article
              className="patient-appointment-item"
              key={appointment.id}
            >
              <div className="patient-appointment-type">
                <span className="patient-appointment-icon">
                  <FiCalendar />
                </span>
                <div>
                  <h3>{appointment.visitType}</h3>
                  <span>نوبت شماره {appointment.id}</span>
                </div>
              </div>

              <div className="patient-appointment-datetime">
                <span>
                  <FiCalendar />
                  {appointment.date}
                </span>
                <span>
                  <FiClock />
                  {appointment.time}
                </span>
              </div>

              <span
                className={`patient-appointment-status ${appointment.status}`}
              >
                {statusLabels[appointment.status]}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
