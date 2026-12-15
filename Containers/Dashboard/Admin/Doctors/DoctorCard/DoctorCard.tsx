
import Link from "next/link";
import {
  FiUser,
  FiPhone,
  FiMapPin,
  FiStar,
  FiCalendar,
} from "react-icons/fi";

import "./DoctorCard.css";

export type DoctorAccountStatus = "active" | "inactive";

export interface DoctorData {
  id: number;
  fullName: string;
  specialty: string;
  medicalCode: string;
  phone: string;
  city: string;
  rating: number;
  appointmentsCount: number;
  status: DoctorAccountStatus;
  joinedAt: string;
}

interface Props {
  doctor: DoctorData;
}

export default function DoctorCard({ doctor }: Props) {
  return (
    <article className="admin-doctor-card">
      <div className="admin-doctor-card-main">
        <div className="admin-doctor-avatar">
          <FiUser />
        </div>

        <div className="admin-doctor-info">
          <div className="admin-doctor-name-row">
            <h3>{doctor.fullName}</h3>

            <span className={`admin-doctor-status ${doctor.status}`}>
              {doctor.status === "active" ? "فعال" : "غیرفعال"}
            </span>
          </div>

          <p className="admin-doctor-specialty">
            {doctor.specialty}
          </p>

          <div className="admin-doctor-meta">
            <span>
              <FiPhone />
              {doctor.phone}
            </span>

            <span>
              <FiMapPin />
              {doctor.city}
            </span>

            <span>
              <FiCalendar />
              عضویت: {doctor.joinedAt}
            </span>
          </div>
        </div>
      </div>

      <div className="admin-doctor-card-stats">
        <div>
          <FiStar />
          <strong>{doctor.rating.toLocaleString("fa-IR")}</strong>
          <span>امتیاز</span>
        </div>

        <div>
          <FiCalendar />
          <strong>
            {doctor.appointmentsCount.toLocaleString("fa-IR")}
          </strong>
          <span>نوبت</span>
        </div>
      </div>

      <div className="admin-doctor-card-action">
        <Link
          href={`/dashboard/admin/doctors/${doctor.id}`}
          className="admin-doctor-details-link"
        >
          مشاهده جزئیات
        </Link>
      </div>
    </article>
  );
}
