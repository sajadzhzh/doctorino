import Link from "next/link";
import { FiPhone, FiCalendar, FiActivity, FiUser } from "react-icons/fi";

import "./PatientCard.css";

export interface PatientData {
  id: number;
  fullName: string;
  phone: string;
  lastVisit: string;
  visitsCount: number;
}

interface PatientCardProps {
  patient: PatientData;
}

export default function PatientCard({ patient }: PatientCardProps) {
  return (
    <article className="patient-card">
      <div className="patient-card-main">
        <div className="patient-card-avatar">
          <FiUser />
        </div>

        <div className="patient-card-info">
          <h3>{patient.fullName}</h3>

          <a
            href={`tel:${patient.phone}`}
            className="patient-card-phone"
            dir="ltr"
          >
            <FiPhone />
            <span>{patient.phone}</span>
          </a>
        </div>
      </div>

      <div className="patient-card-details">
        <div className="patient-card-detail">
          <span className="patient-card-detail-icon">
            <FiCalendar />
          </span>

          <div>
            <span className="patient-card-label">آخرین مراجعه</span>
            <strong>{patient.lastVisit}</strong>
          </div>
        </div>

        <div className="patient-card-detail">
          <span className="patient-card-detail-icon">
            <FiActivity />
          </span>

          <div>
            <span className="patient-card-label">تعداد مراجعات</span>
            <strong>{patient.visitsCount} بار</strong>
          </div>
        </div>
      </div>

      <Link
        href={`/dashboard/doctor/patients/${patient.id}`}
        className="patient-card-link"
      >
        مشاهده پرونده
      </Link>
    </article>
  );
}