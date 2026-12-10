
"use client";

import { useMemo } from "react";
import "./AppointmentDetails.css";

import AppointmentDetailsHeader, { AppointmentDetailsStatus } from "./Header/AppointmentDetailsHeader";
import AppointmentInfo from "./AppointmentInfo/AppointmentInfo";
import DoctorInfo from "./DoctorInfo/DoctorInfo";
import PatientInfo from "./PatientInfo/PatientInfo";
import AppointmentActions from "./AppointmentActions/AppointmentActions";

interface AppointmentDetailsContainerProps {
  appointmentId: string;
}

interface AppointmentDetailsData {
  id: number;
  status: AppointmentDetailsStatus;
  trackingCode: string;

  doctor: {
    name: string;
    specialty: string;
    image: string;
    phone: string;
    address: string;
  };

  patient: {
    name: string;
    phone: string;
    nationalCode: string;
    description: string;
  };

  date: string;
  time: string;
  visitPrice: number;
  paymentMethod: string;
}

const appointments: AppointmentDetailsData[] = [
  {
    id: 1,
    status: "upcoming",
    trackingCode: "DOC-582941",

    doctor: {
      name: "دکتر محمد رضایی",
      specialty: "متخصص قلب و عروق",
      image: "/doctor.png",
      phone: "021-12345678",
      address: "تهران، خیابان ولیعصر، پلاک ۱۲۵",
    },

    patient: {
      name: "سجاد ژیانجو",
      phone: "09123456789",
      nationalCode: "0012345678",
      description: "برای بررسی وضعیت قلب و انجام معاینه مراجعه می‌کنم.",
    },

    date: "۱۴۰۵/۰۹/۲۵",
    time: "۱۱:۳۰",
    visitPrice: 450000,
    paymentMethod: "پرداخت حضوری در مطب",
  },
];

export default function AppointmentDetailsContainer({
  appointmentId,
}: AppointmentDetailsContainerProps) {
  const appointment = useMemo(
    () => appointments.find((item) => item.id === Number(appointmentId)),
    [appointmentId]
  );

  if (!appointment) {
    return (
      <section className="appointment-details-not-found">
        <h2>نوبت موردنظر پیدا نشد!</h2>
        <p>ممکن است نوبت حذف شده باشد یا شناسه آن معتبر نباشد.</p>
      </section>
    );
  }

  return (
    <main className="appointment-details-page">
      <AppointmentDetailsHeader status={appointment.status} />

      <div className="appointment-details-content">
        <AppointmentInfo
          trackingCode={appointment.trackingCode}
          date={appointment.date}
          time={appointment.time}
          status={appointment.status}
          visitPrice={appointment.visitPrice}
          paymentMethod={appointment.paymentMethod}
        />

        <DoctorInfo doctor={appointment.doctor} />

        <PatientInfo patient={appointment.patient} />

        <AppointmentActions
          status={appointment.status}
          appointmentId={appointment.id}
        />
      </div>
    </main>
  );
}
