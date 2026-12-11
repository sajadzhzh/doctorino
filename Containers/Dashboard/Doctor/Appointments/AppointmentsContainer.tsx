
"use client";

import { useMemo, useState } from "react";



import "./Appointments.css";
import { DoctorAppointmentData } from "@/Components/DoctorAppointmentCard/AppointmentCard";
import AppointmentFilters, { AppointmentFilterType } from "./Filters/AppointmentFilters";
import AppointmentsHeader from "./Header/AppointmentsHeader";
import AppointmentList from "./List/AppointmentList";

const sampleAppointments: DoctorAppointmentData[] = [
  {
    id: 1,
    patientName: "علی محمدی",
    patientImage: "",
    phone: "09123456789",
    date: "۲۵ آذر ۱۴۰۵",
    time: "۰۹:۰۰",
    visitType: "ویزیت حضوری",
    status: "pending",
  },
  {
    id: 2,
    patientName: "سارا احمدی",
    patientImage: "",
    phone: "09123456780",
    date: "۲۵ آذر ۱۴۰۵",
    time: "۱۰:۳۰",
    visitType: "ویزیت حضوری",
    status: "confirmed",
  },
  {
    id: 3,
    patientName: "محمد رضایی",
    patientImage: "",
    phone: "09123456781",
    date: "۲۴ آذر ۱۴۰۵",
    time: "۱۱:۰۰",
    visitType: "ویزیت حضوری",
    status: "completed",
  },
  {
    id: 4,
    patientName: "نگار کریمی",
    patientImage: "",
    phone: "09123456782",
    date: "۲۶ آذر ۱۴۰۵",
    time: "۱۲:۰۰",
    visitType: "ویزیت حضوری",
    status: "cancelled",
  },
  {
    id: 5,
    patientName: "رضا حسینی",
    patientImage: "",
    phone: "09123456783",
    date: "۲۶ آذر ۱۴۰۵",
    time: "۱۶:۰۰",
    visitType: "ویزیت حضوری",
    status: "pending",
  },
];

export default function AppointmentsContainer() {
  const [activeFilter, setActiveFilter] =
    useState<AppointmentFilterType>("all");

  const counts = useMemo(() => {
    return {
      all: sampleAppointments.length,
      pending: sampleAppointments.filter(
        (item) => item.status === "pending"
      ).length,
      confirmed: sampleAppointments.filter(
        (item) => item.status === "confirmed"
      ).length,
      completed: sampleAppointments.filter(
        (item) => item.status === "completed"
      ).length,
      cancelled: sampleAppointments.filter(
        (item) => item.status === "cancelled"
      ).length,
    };
  }, []);

  const filteredAppointments = useMemo(() => {
    if (activeFilter === "all") {
      return sampleAppointments;
    }

    return sampleAppointments.filter(
      (item) => item.status === activeFilter
    );
  }, [activeFilter]);

  return (
    <div className="doctor-appointments-page">
      <AppointmentsHeader
        totalCount={counts.all}
        pendingCount={counts.pending}
      />

      <AppointmentFilters
        activeFilter={activeFilter}
        onChange={setActiveFilter}
        counts={counts}
      />

      <AppointmentList appointments={filteredAppointments} />
    </div>
  );
}
