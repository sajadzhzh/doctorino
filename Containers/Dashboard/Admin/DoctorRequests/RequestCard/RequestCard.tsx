
import Link from "next/link";
import {
  FiUser,
  FiCalendar,
  FiArrowLeft,
  FiHash,
} from "react-icons/fi";

import "./RequestCard.css";

export type DoctorRequestStatus = "pending" | "approved" | "rejected";

export interface DoctorRequestData {
  id: number;
  fullName: string;
  specialty: string;
  medicalCode: string;
  phone: string;
  submittedAt: string;
  status: DoctorRequestStatus;
}

interface RequestCardProps {
  request: DoctorRequestData;
}

const statusLabels: Record<DoctorRequestStatus, string> = {
  pending: "در انتظار بررسی",
  approved: "تأیید شده",
  rejected: "رد شده",
};

export default function RequestCard({ request }: RequestCardProps) {
  return (
    <article className="admin-doctor-request-card">
      <div className="admin-doctor-request-avatar">
        <FiUser />
      </div>

      <div className="admin-doctor-request-info">
        <h3>{request.fullName}</h3>
        <p>{request.specialty}</p>

        <div className="admin-doctor-request-meta">
          <span>
            <FiHash />
            {request.medicalCode}
          </span>

          <span>
            <FiCalendar />
            {request.submittedAt}
          </span>
        </div>
      </div>

      <div className="admin-doctor-request-actions">
        <span className={`admin-doctor-request-status ${request.status}`}>
          {statusLabels[request.status]}
        </span>

        <Link
          href={`/dashboard/admin/doctor-requests/${request.id}`}
          className="admin-doctor-request-link"
        >
          مشاهده جزئیات
          <FiArrowLeft />
        </Link>
      </div>
    </article>
  );
}
