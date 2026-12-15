
import Link from "next/link";
import { FiArrowRight, FiUserCheck } from "react-icons/fi";

import type { DoctorDetailsData } from "../DoctorDetailsContainer";
import "./DoctorDetailsHeader.css";

interface Props {
  doctor: DoctorDetailsData;
}

export default function DoctorDetailsHeader({ doctor }: Props) {
  return (
    <header className="admin-doctor-details-header">
      <Link
        href="/dashboard/admin/doctors"
        className="admin-doctor-details-back"
      >
        <FiArrowRight />
        بازگشت به پزشکان
      </Link>

      <div className="admin-doctor-details-header-content">
        <div className="admin-doctor-details-avatar">
          <FiUserCheck />
        </div>

        <div className="admin-doctor-details-header-info">
          <h1>
            دکتر {doctor.firstName} {doctor.lastName}
          </h1>

          <p>{doctor.specialty}</p>

          <div className="admin-doctor-details-badges">
            <span className="admin-doctor-verified">
              پزشک تأییدشده
            </span>

            <span
              className={`admin-doctor-details-status ${doctor.status}`}
            >
              {doctor.status === "active" ? "حساب فعال" : "حساب غیرفعال"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
