

import AppointmentCard, { AppointmentData } from "@/Components/UserAppointmentCard/AppointmentCard";
import "./AppointmentList.css";

interface AppointmentListProps {
  appointments: AppointmentData[];
}

export default function AppointmentList({
  appointments,
}: AppointmentListProps) {
  if (appointments.length === 0) {
    return (
      <div className="appointment-list-empty">
        <p>نوبتی با این وضعیت پیدا نشد.</p>
      </div>
    );
  }

  return (
    <section className="appointment-list" aria-label="لیست نوبت‌ها">
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
        />
      ))}
    </section>
  );
}
