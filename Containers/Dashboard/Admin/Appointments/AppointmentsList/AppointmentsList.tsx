
import AppointmentCard, {
  type AdminAppointmentData,
} from "../AppointmentCard/AppointmentCard";

import "./AppointmentsList.css";

interface Props {
  appointments: AdminAppointmentData[];
}

export default function AppointmentsList({ appointments }: Props) {
  if (appointments.length === 0) {
    return (
      <div className="admin-appointments-empty">
        <span>📅</span>
        <h3>نوبتی پیدا نشد!</h3>
        <p>با تغییر عبارت جست‌وجو یا فیلترها دوباره امتحان کن.</p>
      </div>
    );
  }

  return (
    <section className="admin-appointments-list">
      <div className="admin-appointments-list-heading">
        <h2>فهرست نوبت‌ها</h2>
        <span>{appointments.length.toLocaleString("fa-IR")} نتیجه</span>
      </div>

      <div className="admin-appointments-list-grid">
        {appointments.map((appointment) => (
          <AppointmentCard
            key={appointment.id}
            appointment={appointment}
          />
        ))}
      </div>
    </section>
  );
}
