

import "./AppointmentList.css";
import DoctorAppointmentCard, { DoctorAppointmentData } from "@/Components/DoctorAppointmentCard/AppointmentCard";

interface AppointmentListProps {
  appointments: DoctorAppointmentData[];
}

export default function AppointmentList({
  appointments,
}: AppointmentListProps) {
  if (appointments.length === 0) {
    return (
      <section className="doctor-appointment-empty">
        <h3>نوبتی پیدا نشد!</h3>
        <p>در این دسته‌بندی هنوز نوبتی ثبت نشده است.</p>
      </section>
    );
  }

  return (
    <section className="doctor-appointment-list">
      {appointments.map((appointment) => (
        <DoctorAppointmentCard
          key={appointment.id}
          appointment={appointment}
        />
      ))}
    </section>
  );
}
