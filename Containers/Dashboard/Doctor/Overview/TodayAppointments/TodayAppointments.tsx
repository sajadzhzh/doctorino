
import AppointmentItem, { DoctorAppointmentData } from "@/Components/AppointmentItem/AppointmentItem";
import "./TodayAppointments.css";
import Link from "next/link";

const todayAppointments: DoctorAppointmentData[] = [
  {
    id: 1,
    patientName: "علی محمدی",
    patientImage: "",
    time: "۰۹:۰۰",
    visitType: "ویزیت عمومی",
    status: "completed",
  },
  {
    id: 2,
    patientName: "سارا احمدی",
    patientImage: "",
    time: "۱۰:۳۰",
    visitType: "ویزیت تخصصی",
    status: "confirmed",
  },
  {
    id: 3,
    patientName: "محمد رضایی",
    patientImage: "",
    time: "۱۲:۰۰",
    visitType: "ویزیت عمومی",
    status: "pending",
  },
  {
    id: 4,
    patientName: "نگار کریمی",
    patientImage: "",
    time: "۱۴:۰۰",
    visitType: "ویزیت تخصصی",
    status: "confirmed",
  },
];

export default function TodayAppointmentsContainer() {
  return (
    <section className="today-appointments">
      <header className="today-appointments-header">
        <div>
          <h3>نوبت‌های امروز</h3>
          <p>برنامه مراجعه بیماران در امروز</p>
        </div>

        <Link href="/dashboard/doctor/appointments">
          مشاهده همه
        </Link>
      </header>

      <div className="today-appointments-list">
        {todayAppointments.length ? (
          todayAppointments.map((appointment) => (
            <AppointmentItem
              key={appointment.id}
              appointment={appointment}
            />
          ))
        ) : (
          <p className="today-appointments-empty">
            برای امروز نوبتی ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
}
