
import "./AppointmentItem.css";
import { FiClock, FiUser } from "react-icons/fi";

export type DoctorAppointmentStatus =
  | "confirmed"
  | "pending"
  | "completed"
  | "cancelled";

export interface DoctorAppointmentData {
  id: number;
  patientName: string;
  patientImage: string;
  time: string;
  visitType: string;
  status: DoctorAppointmentStatus;
}

interface AppointmentItemProps {
  appointment: DoctorAppointmentData;
}

const statusLabels: Record<DoctorAppointmentStatus, string> = {
  confirmed: "تأیید شده",
  pending: "در انتظار تأیید",
  completed: "انجام شده",
  cancelled: "لغو شده",
};

export default function AppointmentItem({
  appointment,
}: AppointmentItemProps) {
  return (
    <article className="doctor-appointment-item">
      <time className="doctor-appointment-time">
        <FiClock />
        {appointment.time}
      </time>

      <div className="doctor-appointment-patient">
        <span className="doctor-patient-avatar">
          {appointment.patientImage ? (
            <img src={appointment.patientImage} alt={appointment.patientName} />
          ) : (
            <FiUser />
          )}
        </span>

        <div>
          <h4>{appointment.patientName}</h4>
          <p>{appointment.visitType}</p>
        </div>
      </div>

      <span className={`doctor-appointment-status ${appointment.status}`}>
        {statusLabels[appointment.status]}
      </span>
    </article>
  );
}
