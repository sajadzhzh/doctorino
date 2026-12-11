
import { FiUsers } from "react-icons/fi";
import "./PatientsHeader.css";

interface PatientsHeaderProps {
  totalPatients: number;
}

export default function PatientsHeader({
  totalPatients,
}: PatientsHeaderProps) {
  return (
    <header className="patients-header">
      <div>
        <h1>بیماران من</h1>
        <p>مدیریت و مشاهده اطلاعات بیمارانی که تاکنون به شما مراجعه کرده‌اند.</p>
      </div>

      <div className="patients-header-count">
        <FiUsers />
        <span>{totalPatients} بیمار</span>
      </div>
    </header>
  );
}
