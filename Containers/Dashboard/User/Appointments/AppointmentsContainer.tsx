"use client";

import { useMemo, useState } from "react";

import AppointmentsHeader from "./AppointmentsHeader/AppointmentsHeader";
import AppointmentFilters, {
  type AppointmentFilterType,
} from "./AppointmentFilters/AppointmentFilters";

import "./Appointments.css";
import { AppointmentData } from "@/Components/UserAppointmentCard/AppointmentCard";
import AppointmentList from "./List/AppointmentList";

const appointments: AppointmentData[] = [
  {
    id: 1,
    doctorName: "دکتر علی محمدی",
    specialty: "متخصص قلب و عروق",
    image: "/doctor.png",
    date: "۲۰ آذر ۱۴۰۵",
    time: "۱۶:۳۰",
    address: "تهران، سعادت‌آباد",
    status: "upcoming",
    detailsHref: "/dashboard/appointments/1",
  },
  {
    id: 2,
    doctorName: "دکتر سارا احمدی",
    specialty: "متخصص پوست و مو",
    image: "/DocSample-2.jpg",
    date: "۲۲ آذر ۱۴۰۵",
    time: "۱۰:۰۰",
    address: "تهران، شهرک غرب",
    status: "pending",
    detailsHref: "/dashboard/appointments/2",
  },
  {
    id: 3,
    doctorName: "دکتر امیر رضایی",
    specialty: "متخصص مغز و اعصاب",
    image: "/DocSample-1.jpg",
    date: "۱۵ آذر ۱۴۰۵",
    time: "۱۲:۰۰",
    address: "تهران، ونک",
    status: "completed",
    detailsHref: "/dashboard/appointments/3",
  },
  {
    id: 4,
    doctorName: "دکتر مریم کریمی",
    specialty: "متخصص داخلی",
    image: "/DocSample-2.jpg",
    date: "۱۰ آذر ۱۴۰۵",
    time: "۱۱:۳۰",
    address: "تهران، جردن",
    status: "cancelled",
    detailsHref: "/dashboard/appointments/4",
  },
];

export default function AppointmentsContainer() {
  const [activeFilter, setActiveFilter] =
    useState<AppointmentFilterType>("all");

  const counts: Record<AppointmentFilterType, number> = {
    all: appointments.length,
    upcoming: appointments.filter(
      (item) => item.status === "upcoming" || item.status === "pending",
    ).length,
    completed: appointments.filter((item) => item.status === "completed")
      .length,
    cancelled: appointments.filter((item) => item.status === "cancelled")
      .length,
  };

  const filteredAppointments = useMemo(() => {
    if (activeFilter === "all") return appointments;

    if (activeFilter === "upcoming") {
      return appointments.filter(
        (item) => item.status === "upcoming" || item.status === "pending",
      );
    }

    return appointments.filter((item) => item.status === activeFilter);
  }, [activeFilter]);

  return (
    <div className="appointments-page-content">
      <AppointmentsHeader totalCount={counts.all} />

      <AppointmentFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />

      <AppointmentList appointments={filteredAppointments} />
    </div>
  );
}
