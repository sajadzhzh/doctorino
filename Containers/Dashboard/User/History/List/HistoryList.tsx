

import AppointmentCard, { AppointmentData } from "@/Components/UserAppointmentCard/AppointmentCard";
import "./HistoryList.css";

interface HistoryListProps {
  appointments: AppointmentData[];
}

export default function HistoryList({
  appointments,
}: HistoryListProps) {
  if (appointments.length === 0) {
    return (
      <section className="history-empty">
        <h3>موردی پیدا نشد!</h3>
        <p>در این دسته‌بندی هنوز سابقه‌ای برای نمایش وجود ندارد.</p>
      </section>
    );
  }

  return (
    <section className="history-list" aria-label="فهرست سوابق نوبت‌ها">
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
        />
      ))}
    </section>
  );
}
