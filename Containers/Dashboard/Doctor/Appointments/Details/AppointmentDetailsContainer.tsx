
"use client";

import { useMemo } from "react";


import type { PatientData } from "./PatientInfo/PatientInfo";

import "./AppointmentDetails.css";
import { DoctorAppointmentStatus } from "@/Components/DoctorAppointmentCard/AppointmentCard";
import AppointmentDetailsHeader from "./Header/AppointmentDetailsHeader";
import AppointmentInfo from "./Info/AppointmentInfo";
import PatientInfo from "./PatientInfo/PatientInfo";
import AppointmentActions from "./Actions/AppointmentActions";

interface DoctorAppointmentDetails {
  id: number;
  trackingCode: string;
  date: string;
  time: string;
  visitType: string;
  status: DoctorAppointmentStatus;
  patient: PatientData;
}

interface AppointmentDetailsContainerProps {
  appointmentId: string;
}

const sampleAppointments: DoctorAppointmentDetails[] = [
  {
    id: 1,
    trackingCode: "DOC-582941",
    date: "۲۵ آذر ۱۴۰۵",
    time: "۰۹:۰۰",
    visitType: "ویزیت حضوری",
    status: "pending",
    patient: {
      fullName: "علی محمدی",
      phone: "09123456789",
      nationalCode: "0012345678",
      description: "چند روزی است که دچار سردرد و سرگیجه هستم.",
    },
  },
  {
    id: 2,
    trackingCode: "DOC-582942",
    date: "۲۵ آذر ۱۴۰۵",
    time: "۱۰:۳۰",
    visitType: "ویزیت حضوری",
    status: "confirmed",
    patient: {
      fullName: "سارا احمدی",
      phone: "09123456780",
      nationalCode: "0023456789",
      description: "برای بررسی نتیجه آزمایش مراجعه می‌کنم.",
    },
  },
  {
    id: 3,
    trackingCode: "DOC-582943",
    date: "۲۴ آذر ۱۴۰۵",
    time: "۱۱:۰۰",
    visitType: "ویزیت حضوری",
    status: "completed",
    patient: {
      fullName: "محمد رضایی",
      phone: "09123456781",
      nationalCode: "0034567890",
      description: "",
    },
  },
  {
    id: 4,
    trackingCode: "DOC-582944",
    date: "۲۶ آذر ۱۴۰۵",
    time: "۱۲:۰۰",
    visitType: "ویزیت حضوری",
    status: "cancelled",
    patient: {
      fullName: "نگار کریمی",
      phone: "09123456782",
      nationalCode: "0045678901",
      description: "",
    },
  },
  {
    id: 5,
    trackingCode: "DOC-582945",
    date: "۲۶ آذر ۱۴۰۵",
    time: "۱۶:۰۰",
    visitType: "ویزیت حضوری",
    status: "pending",
    patient: {
      fullName: "رضا حسینی",
      phone: "09123456783",
      nationalCode: "0056789012",
      description: "برای معاینه دوره‌ای مراجعه می‌کنم.",
    },
  },
];

const statusLabels: Record<DoctorAppointmentStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  completed: "تکمیل شده",
  cancelled: "لغو شده",
};

export default function AppointmentDetailsContainer({
  appointmentId,
}: AppointmentDetailsContainerProps) {
  const appointment = useMemo(
    () =>
      sampleAppointments.find(
        (item) => item.id === Number(appointmentId)
      ),
    [appointmentId]
  );

  if (!appointment) {
    return (
      <section className="doctor-appointment-not-found">
        <h2>نوبت موردنظر پیدا نشد!</h2>
        <p>ممکن است نوبت حذف شده یا شناسه آن اشتباه باشد.</p>
      </section>
    );
  }

  return (
    <div className="doctor-appointment-details-page">
      <AppointmentDetailsHeader
        patientName={appointment.patient.fullName}
      />

      <AppointmentInfo
        trackingCode={appointment.trackingCode}
        date={appointment.date}
        time={appointment.time}
        visitType={appointment.visitType}
        status={statusLabels[appointment.status]}
      />

      <PatientInfo patient={appointment.patient} />

      <AppointmentActions status={appointment.status} />
    </div>
  );
}
