
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiUserCheck,
} from "react-icons/fi";

import "./AppointmentCard.css";

export type AdminAppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface AdminAppointmentData {
  id: number;
  patientName: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: AdminAppointmentStatus;
}

interface AppointmentCardProps {
  appointment: AdminAppointmentData;
}

const statusLabels: Record<AdminAppointmentStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  completed: "تکمیل شده",
  cancelled: "لغو شده",
};

export default function AppointmentCard({
  appointment,
}: AppointmentCardProps) {
  return (
    <article className="admin-appointment-card">
      <div className="admin-appointment-people">
        <div className="admin-appointment-person">
          <span className="admin-appointment-icon patient">
            <FiUser />
          </span>
          <div>
            <small>بیمار</small>
            <strong>{appointment.patientName}</strong>
          </div>
        </div>

        <div className="admin-appointment-person">
          <span className="admin-appointment-icon doctor">
            <FiUserCheck />
          </span>
          <div>
            <small>پزشک</small>
            <strong>{appointment.doctorName}</strong>
            <small>{appointment.specialty}</small>
          </div>
        </div>
      </div>

      <div className="admin-appointment-date">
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
        className={`admin-appointment-status ${appointment.status}`}
      >
        {statusLabels[appointment.status]}
      </span>
    </article>
  );
}
