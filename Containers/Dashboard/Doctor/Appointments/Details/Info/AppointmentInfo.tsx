
import {
  FiCalendar,
  FiClock,
  FiClipboard,
  FiActivity,
} from "react-icons/fi";

import "./AppointmentInfo.css";

interface AppointmentInfoProps {
  trackingCode: string;
  date: string;
  time: string;
  visitType: string;
  status: string;
}

export default function AppointmentInfo({
  trackingCode,
  date,
  time,
  visitType,
  status,
}: AppointmentInfoProps) {
  const items = [
    { label: "کد پیگیری", value: trackingCode, icon: FiClipboard },
    { label: "تاریخ نوبت", value: date, icon: FiCalendar },
    { label: "ساعت نوبت", value: time, icon: FiClock },
    { label: "نوع ویزیت", value: visitType, icon: FiActivity },
  ];

  return (
    <section className="doctor-appointment-info">
      <header>
        <h3>اطلاعات نوبت</h3>
        <span>{status}</span>
      </header>

      <div className="doctor-appointment-info-grid">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div className="doctor-appointment-info-item" key={item.label}>
              <div className="appointment-info-icon">
                <Icon />
              </div>

              <div>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
