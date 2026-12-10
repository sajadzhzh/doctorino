
import Link from "next/link";
import Image from "next/image";
import {
  FiCalendar,
  FiClock,
  FiArrowLeft,
} from "react-icons/fi";

import "./RecentAppointments.css";

export interface RecentAppointmentData {
  id: number;
  doctorName: string;
  specialty: string;
  image: string;
  date: string;
  time: string;
  status: "completed" | "cancelled" | "pending" | "confirmed";
}

interface RecentAppointmentsProps {
  appointments: RecentAppointmentData[];
}

const statusLabels = {
  completed: "انجام‌شده",
  cancelled: "لغوشده",
  pending: "در انتظار تأیید",
  confirmed: "تأییدشده",
};

export default function RecentAppointments({
  appointments,
}: RecentAppointmentsProps) {
  return (
    <section className="recent-appointments">
      <header className="recent-appointments-header">
        <div>
          <h2>آخرین نوبت‌ها</h2>
          <p>نگاهی به آخرین مراجعات و رزروهای شما</p>
        </div>

        <Link
          href="/dashboard/appointments"
          className="recent-appointments-all"
        >
          مشاهده همه
          <FiArrowLeft />
        </Link>
      </header>

      {appointments.length === 0 ? (
        <div className="recent-appointments-empty">
          <FiCalendar />
          <p>هنوز نوبتی برای نمایش وجود نداره.</p>
        </div>
      ) : (
        <div className="recent-appointments-list">
          {appointments.map((appointment) => (
            <article
              className="recent-appointment-item"
              key={appointment.id}
            >
              <div className="recent-appointment-doctor">
                <Image
                  src={appointment.image}
                  alt={appointment.doctorName}
                  width={52}
                  height={52}
                  className="recent-appointment-image"
                />

                <div>
                  <h3>{appointment.doctorName}</h3>
                  <span>{appointment.specialty}</span>
                </div>
              </div>

              <div className="recent-appointment-date">
                <span>
                  <FiCalendar />
                  {appointment.date}
                </span>

                <span>
                  <FiClock />
                  {appointment.time}
                </span>
              </div>

              <span
                className={`recent-appointment-status ${appointment.status}`}
              >
                {statusLabels[appointment.status]}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
