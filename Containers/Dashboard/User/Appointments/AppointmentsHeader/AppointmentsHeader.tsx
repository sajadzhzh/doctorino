
import { FiCalendar } from "react-icons/fi";
import "./AppointmentsHeader.css";

interface AppointmentsHeaderProps {
  totalCount: number;
}

export default function AppointmentsHeader({
  totalCount,
}: AppointmentsHeaderProps) {
  return (
    <header className="appointments-header">
      <div className="appointments-header-title">
        <span className="appointments-header-icon">
          <FiCalendar />
        </span>

        <div>
          <h2>نوبت‌های من</h2>
          <p>مدیریت و پیگیری تمام نوبت‌های پزشکی شما</p>
        </div>
      </div>

      <span className="appointments-total">
        {totalCount.toLocaleString("fa-IR")} نوبت
      </span>
    </header>
  );
}
