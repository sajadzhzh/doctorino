
import AppointmentCard, {
  type AdminAppointmentData,
} from "./AppointmentCard";

import "./AppointmentList.css";

interface AppointmentListProps {
  appointments: AdminAppointmentData[];
}

export default function AppointmentList({
  appointments,
}: AppointmentListProps) {
  if (appointments.length === 0) {
    return (
      <div className="admin-appointments-empty">
        هنوز نوبتی ثبت نشده است.
      </div>
    );
  }

  return (
    <div className="admin-appointments-list">
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
        />
      ))}
    </div>
  );
}
