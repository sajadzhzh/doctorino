
import Link from "next/link";
import Image from "next/image";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";

import "./NextAppointment.css";

export interface NextAppointmentData {
  doctorName: string;
  specialty: string;
  image: string;
  date: string;
  time: string;
  address: string;
  status: "confirmed" | "pending";
  detailsHref: string;
}

interface NextAppointmentProps {
  appointment?: NextAppointmentData;
}

export default function NextAppointment({
  appointment,
}: NextAppointmentProps) {
  if (!appointment) {
    return (
      <section className="next-appointment">
        <header className="next-appointment-header">
          <h2>نوبت بعدی</h2>
        </header>

        <div className="next-appointment-empty">
          <span className="next-appointment-empty-icon">
            <FiCalendar />
          </span>
          <h3>نوبت فعالی نداری</h3>
          <p>برای دریافت نوبت جدید، پزشک موردنظرت رو انتخاب کن.</p>
          <Link href="/doctors" className="next-appointment-empty-link">
            مشاهده پزشکان
            <FiArrowLeft />
          </Link>
        </div>
      </section>
    );
  }

  const isConfirmed = appointment.status === "confirmed";

  return (
    <section className="next-appointment">
      <header className="next-appointment-header">
        <div>
          <h2>نوبت بعدی</h2>
          <p>اطلاعات مراجعه پیش‌روی شما</p>
        </div>

        <span
          className={`appointment-status ${
            isConfirmed ? "confirmed" : "pending"
          }`}
        >
          {isConfirmed ? <FiCheckCircle /> : <FiClock />}
          {isConfirmed ? "تأیید شده" : "در انتظار تأیید"}
        </span>
      </header>

      <article className="next-appointment-card">
        <div className="appointment-doctor">
          <Image
            src={appointment.image}
            alt={appointment.doctorName}
            width={75}
            height={75}
            className="appointment-doctor-image"
          />

          <div className="appointment-doctor-info">
            <h3>{appointment.doctorName}</h3>
            <span>{appointment.specialty}</span>
          </div>
        </div>

        <div className="appointment-details">
          <div className="appointment-detail-item">
            <FiCalendar />
            <div>
              <span>تاریخ مراجعه</span>
              <strong>{appointment.date}</strong>
            </div>
          </div>

          <div className="appointment-detail-item">
            <FiClock />
            <div>
              <span>ساعت مراجعه</span>
              <strong>{appointment.time}</strong>
            </div>
          </div>

          <div className="appointment-detail-item appointment-address">
            <FiMapPin />
            <div>
              <span>آدرس مطب</span>
              <strong>{appointment.address}</strong>
            </div>
          </div>
        </div>

        <footer className="appointment-card-footer">
          <Link
            href={appointment.detailsHref}
            className="appointment-details-link"
          >
            مشاهده جزئیات نوبت
            <FiArrowLeft />
          </Link>
        </footer>
      </article>
    </section>
  );
}
