
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

import AppointmentList from "./AppointmentList";
import type { AdminAppointmentData } from "./AppointmentCard";

import "./RecentAppointments.css";

const sampleAppointments: AdminAppointmentData[] = [
  {
    id: 1,
    patientName: "علی محمدی",
    doctorName: "دکتر سارا احمدی",
    specialty: "متخصص قلب و عروق",
    date: "۱۴۰۵/۰۹/۲۴",
    time: "۱۰:۳۰",
    status: "confirmed",
  },
  {
    id: 2,
    patientName: "مریم رضایی",
    doctorName: "دکتر امیر کریمی",
    specialty: "متخصص پوست و مو",
    date: "۱۴۰۵/۰۹/۲۴",
    time: "۱۲:۰۰",
    status: "pending",
  },
  {
    id: 3,
    patientName: "محمد حسینی",
    doctorName: "دکتر نرگس صادقی",
    specialty: "متخصص مغز و اعصاب",
    date: "۱۴۰۵/۰۹/۲۳",
    time: "۱۶:۰۰",
    status: "completed",
  },
  {
    id: 4,
    patientName: "زهرا کریمی",
    doctorName: "دکتر علی رضایی",
    specialty: "متخصص داخلی",
    date: "۱۴۰۵/۰۹/۲۳",
    time: "۱۸:۳۰",
    status: "cancelled",
  },
];

export default function RecentAppointmentsContainer() {
  return (
    <section className="admin-recent-appointments">
      <header className="admin-recent-appointments-header">
        <div>
          <h2>آخرین نوبت‌های ثبت‌شده</h2>
          <p>آخرین فعالیت‌های رزرو نوبت در دکتریـنو</p>
        </div>

        <Link
          href="/dashboard/admin/appointments"
          className="admin-all-appointments-link"
        >
          مشاهده همه
          <FiArrowLeft />
        </Link>
      </header>

      <AppointmentList appointments={sampleAppointments} />
    </section>
  );
}
