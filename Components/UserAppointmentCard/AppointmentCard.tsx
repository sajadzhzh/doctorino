
import Image from "next/image";
import Link from "next/link";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiArrowLeft,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
} from "react-icons/fi";

import "./AppointmentCard.css";

export type AppointmentStatus =
  | "upcoming"
  | "completed"
  | "cancelled"
  | "pending";

export interface AppointmentData {
  id: number;
  doctorName: string;
  specialty: string;
  image: string;
  date: string;
  time: string;
  address: string;
  status: AppointmentStatus;
  detailsHref: string;
}

interface AppointmentCardProps {
  appointment: AppointmentData;
}

const statusConfig = {
  upcoming: {
    label: "تأیید شده",
    className: "upcoming",
    icon: FiCheckCircle,
  },
  completed: {
    label: "انجام شده",
    className: "completed",
    icon: FiCheckCircle,
  },
  cancelled: {
    label: "لغو شده",
    className: "cancelled",
    icon: FiXCircle,
  },
  pending: {
    label: "در انتظار تأیید",
    className: "pending",
    icon: FiAlertCircle,
  },
};

export default function AppointmentCard({
  appointment,
}: AppointmentCardProps) {
  const status = statusConfig[appointment.status];
  const StatusIcon = status.icon;

  return (
    <article className="appointment-card">
      <div className="appointment-card-main">
        <div className="appointment-card-doctor">
          <Image
            src={appointment.image}
            alt={appointment.doctorName}
            width={68}
            height={68}
            className="appointment-card-image"
          />

          <div className="appointment-card-doctor-info">
            <h3>{appointment.doctorName}</h3>
            <span>{appointment.specialty}</span>
          </div>
        </div>

        <span className={`appointment-card-status ${status.className}`}>
          <StatusIcon />
          {status.label}
        </span>
      </div>

      <div className="appointment-card-details">
        <div>
          <FiCalendar />
          <span>{appointment.date}</span>
        </div>

        <div>
          <FiClock />
          <span>{appointment.time}</span>
        </div>

        <div className="appointment-card-address">
          <FiMapPin />
          <span>{appointment.address}</span>
        </div>
      </div>

      <footer className="appointment-card-footer">
        <Link href={appointment.detailsHref}>
          مشاهده جزئیات
          <FiArrowLeft />
        </Link>
      </footer>
    </article>
  );
}
