
import {
  FiCalendar,
  FiClock,
  FiMapPin,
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
  trackingCode: string;
  patientName: string;
  patientPhone: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  visitType: string;
  status: AdminAppointmentStatus;
}

interface Props {
  appointment: AdminAppointmentData;
}

const statusLabels: Record<AdminAppointmentStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  completed: "تکمیل شده",
  cancelled: "لغو شده",
};

export default function AppointmentCard({ appointment }: Props) {
  return (
    <article className="admin-appointment-card">
      <div className="admin-appointment-card-header">
        <div className="admin-appointment-code">
          <span>کد پیگیری</span>
          <strong>{appointment.trackingCode}</strong>
        </div>

        <span className={`admin-appointment-status ${appointment.status}`}>
          {statusLabels[appointment.status]}
        </span>
      </div>

      <div className="admin-appointment-card-body">
        <div className="admin-appointment-person">
          <div className="admin-appointment-person-icon">
            <FiUser />
          </div>

          <div>
            <span>بیمار</span>
            <strong>{appointment.patientName}</strong>
            <small>{appointment.patientPhone}</small>
          </div>
        </div>

        <div className="admin-appointment-person">
          <div className="admin-appointment-person-icon doctor">
            <FiUserCheck />
          </div>

          <div>
            <span>پزشک</span>
            <strong>{appointment.doctorName}</strong>
            <small>{appointment.specialty}</small>
          </div>
        </div>
      </div>

      <div className="admin-appointment-card-footer">
        <div>
          <FiCalendar />
          <span>{appointment.date}</span>
        </div>

        <div>
          <FiClock />
          <span>{appointment.time}</span>
        </div>

        <div>
          <FiMapPin />
          <span>{appointment.visitType}</span>
        </div>
      </div>
    </article>
  );
}
