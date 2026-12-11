
import "./AppointmentsHeader.css";

interface AppointmentsHeaderProps {
  totalCount: number;
  pendingCount: number;
}

export default function AppointmentsHeader({
  totalCount,
  pendingCount,
}: AppointmentsHeaderProps) {
  return (
    <header className="doctor-appointments-header">
      <div>
        <h2>مدیریت نوبت‌ها</h2>
        <p>نوبت‌های بیماران خود را مدیریت و بررسی کنید.</p>
      </div>

      <div className="doctor-appointments-summary">
        <div>
          <strong>{totalCount}</strong>
          <span>کل نوبت‌ها</span>
        </div>

        <div>
          <strong>{pendingCount}</strong>
          <span>در انتظار تأیید</span>
        </div>
      </div>
    </header>
  );
}
