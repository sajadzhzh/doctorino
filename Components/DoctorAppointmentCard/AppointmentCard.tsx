
import Image from "next/image";
import Link from "next/link";
import {
  FiCalendar,
  FiClock,
  FiPhone,
  FiUser,
  FiEye,
} from "react-icons/fi";
import "./AppointmentCard.css";

export type DoctorAppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface DoctorAppointmentData {
  id: number;
  patientName: string;
  patientImage: string;
  phone: string;
  date: string;
  time: string;
  visitType: string;
  status: DoctorAppointmentStatus;
}

interface DoctorAppointmentCardProps {
  appointment: DoctorAppointmentData;
}

const statusLabels: Record<DoctorAppointmentStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  completed: "تکمیل شده",
  cancelled: "لغو شده",
};

export default function DoctorAppointmentCard({
  appointment,
}: DoctorAppointmentCardProps) {
  return (
    <article className="doctor-appointment-card">
      <div className="doctor-appointment-patient">
        <div className="doctor-appointment-avatar">
          {appointment.patientImage ? (
            <Image
              src={appointment.patientImage}
              alt={appointment.patientName}
              width={48}
              height={48}
            />
          ) : (
            <FiUser />
          )}
        </div>

        <div>
          <h3>{appointment.patientName}</h3>
          <span>{appointment.visitType}</span>
        </div>
      </div>

      <div className="doctor-appointment-details">
        <div>
          <FiCalendar />
          <span>{appointment.date}</span>
        </div>

        <div>
          <FiClock />
          <span>{appointment.time}</span>
        </div>

        <div>
          <FiPhone />
          <span dir="ltr">{appointment.phone}</span>
        </div>
      </div>

      <div className="doctor-appointment-actions">
        <span className={`appointment-status ${appointment.status}`}>
          {statusLabels[appointment.status]}
        </span>

        <Link
          href={`/dashboard/doctor/appointments/${appointment.id}`}
          className="appointment-details-link"
        >
          <FiEye />
          مشاهده جزئیات
        </Link>
      </div>
    </article>
  );
}
