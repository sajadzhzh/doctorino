
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import "./AppointmentDetailsHeader.css";

export type AppointmentDetailsStatus =
  | "upcoming"
  | "pending"
  | "completed"
  | "cancelled";

interface AppointmentDetailsHeaderProps {
  status: AppointmentDetailsStatus;
}

const statusLabels: Record<AppointmentDetailsStatus, string> = {
  upcoming: "تأیید شده",
  pending: "در انتظار تأیید",
  completed: "انجام شده",
  cancelled: "لغو شده",
};

export default function AppointmentDetailsHeader({
  status,
}: AppointmentDetailsHeaderProps) {
  return (
    <header className="appointment-details-header">
      <div className="appointment-details-heading">
        <h1>جزئیات نوبت</h1>
        <p>اطلاعات کامل نوبت و مراجعه خود را مشاهده کنید.</p>
      </div>

      <div className="appointment-details-header-actions">
        <span className={`appointment-details-status status-${status}`}>
          {statusLabels[status]}
        </span>

        <Link
          href="/dashboard/appointments"
          className="appointment-details-back"
        >
          <FiArrowRight />
          <span>بازگشت به نوبت‌ها</span>
        </Link>
      </div>
    </header>
  );
}
