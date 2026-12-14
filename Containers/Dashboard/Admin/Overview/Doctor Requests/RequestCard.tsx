
import Link from "next/link";
import { FiUser, FiCalendar, FiArrowLeft } from "react-icons/fi";
import "./RequestCard.css";

export interface DoctorRequest {
  id: number;
  fullName: string;
  specialty: string;
  medicalCode: string;
  submittedAt: string;
}

interface RequestCardProps {
  request: DoctorRequest;
}

export default function RequestCard({ request }: RequestCardProps) {
  return (
    <article className="admin-request-card">
      <div className="admin-request-avatar">
        <FiUser />
      </div>

      <div className="admin-request-info">
        <h3>{request.fullName}</h3>
        <p>{request.specialty}</p>

        <div className="admin-request-meta">
          <span>
            کد نظام پزشکی: {request.medicalCode}
          </span>
          <span>
            <FiCalendar />
            {request.submittedAt}
          </span>
        </div>
      </div>

      <Link
        href={`/dashboard/admin/doctor-requests/${request.id}`}
        className="admin-request-link"
      >
        بررسی درخواست
        <FiArrowLeft />
      </Link>
    </article>
  );
}
