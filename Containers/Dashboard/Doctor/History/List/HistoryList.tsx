

import DoctorAppointmentCard, { DoctorAppointmentData } from "@/Components/DoctorAppointmentCard/AppointmentCard";
import "./HistoryList.css";

interface HistoryListProps {
  appointments: DoctorAppointmentData[];
}

export default function HistoryList({
  appointments,
}: HistoryListProps) {
  if (appointments.length === 0) {
    return (
      <section className="doctor-history-empty">
        <h3>سابقه‌ای پیدا نشد!</h3>
        <p>در این دسته‌بندی هنوز سابقه‌ای ثبت نشده است.</p>
      </section>
    );
  }

  return (
    <section className="doctor-history-list">
      {appointments.map((appointment) => (
        <DoctorAppointmentCard
          key={appointment.id}
          appointment={appointment}
        />
      ))}
    </section>
  );
}
