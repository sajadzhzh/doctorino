
import Link from "next/link";
import { FiArrowRight, FiPhone, FiUser } from "react-icons/fi";
import "./PatientDetailsHeader.css";

interface PatientDetailsHeaderProps {
  patient: {
    fullName: string;
    phone: string;
    age: number;
  };
}

export default function PatientDetailsHeader({
  patient,
}: PatientDetailsHeaderProps) {
  return (
    <header className="patient-details-header">
      <div className="patient-details-heading">
        <Link
          href="/dashboard/doctor/patients"
          className="patient-details-back"
        >
          <FiArrowRight />
          بازگشت به بیماران
        </Link>

        <div className="patient-details-title">
          <div className="patient-details-avatar">
            <FiUser />
          </div>

          <div>
            <h1>{patient.fullName}</h1>
            <p>پرونده پزشکی بیمار</p>
          </div>
        </div>
      </div>

      <div className="patient-details-contact">
        <span>{patient.age} سال</span>

        <a href={`tel:${patient.phone}`} dir="ltr">
          <FiPhone />
          {patient.phone}
        </a>
      </div>
    </header>
  );
}
