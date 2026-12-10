
import { FiCalendar, FiClock, FiHash, FiCreditCard, FiDollarSign } from "react-icons/fi";
import "./AppointmentInfo.css";
import { AppointmentDetailsStatus } from "../Header/AppointmentDetailsHeader";

interface AppointmentInfoProps {
  trackingCode: string;
  date: string;
  time: string;
  status: AppointmentDetailsStatus;
  visitPrice: number;
  paymentMethod: string;
}

const statusLabels: Record<AppointmentDetailsStatus, string> = {
  upcoming: "تأیید شده",
  pending: "در انتظار تأیید",
  completed: "انجام شده",
  cancelled: "لغو شده",
};

export default function AppointmentInfo({
  trackingCode,
  date,
  time,
  status,
  visitPrice,
  paymentMethod,
}: AppointmentInfoProps) {
  return (
    <section className="appointment-info-card">
      <header className="appointment-info-header">
        <h2>اطلاعات نوبت</h2>
        <span className={`appointment-info-status status-${status}`}>
          {statusLabels[status]}
        </span>
      </header>

      <div className="appointment-info-grid">
        <div className="appointment-info-item">
          <span className="appointment-info-icon">
            <FiHash />
          </span>
          <div>
            <span>کد پیگیری</span>
            <strong>{trackingCode}</strong>
          </div>
        </div>

        <div className="appointment-info-item">
          <span className="appointment-info-icon">
            <FiCalendar />
          </span>
          <div>
            <span>تاریخ مراجعه</span>
            <strong>{date}</strong>
          </div>
        </div>

        <div className="appointment-info-item">
          <span className="appointment-info-icon">
            <FiClock />
          </span>
          <div>
            <span>ساعت مراجعه</span>
            <strong>{time}</strong>
          </div>
        </div>

        <div className="appointment-info-item">
          <span className="appointment-info-icon">
            <FiDollarSign />
          </span>
          <div>
            <span>هزینه ویزیت</span>
            <strong>
              {visitPrice.toLocaleString("fa-IR")} تومان
            </strong>
          </div>
        </div>

        <div className="appointment-info-item">
          <span className="appointment-info-icon">
            <FiCreditCard />
          </span>
          <div>
            <span>روش پرداخت</span>
            <strong>{paymentMethod}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
