
"use client";

import { useState } from "react";

import AppointmentsHeader from "./AppointmentsHeader/AppointmentsHeader";
import AppointmentFilters, {
  type AppointmentFilterType,
} from "./AppointmentFilters/AppointmentFilters";

import "./Appointments.css";

const sampleAppointments = [
  { id: 1, status: "upcoming" },
  { id: 2, status: "upcoming" },
  { id: 3, status: "completed" },
  { id: 4, status: "completed" },
  { id: 5, status: "cancelled" },
];

export default function AppointmentsContainer() {
  const [activeFilter, setActiveFilter] =
    useState<AppointmentFilterType>("all");

  const counts: Record<AppointmentFilterType, number> = {
    all: sampleAppointments.length,
    upcoming: sampleAppointments.filter(
      (item) => item.status === "upcoming"
    ).length,
    completed: sampleAppointments.filter(
      (item) => item.status === "completed"
    ).length,
    cancelled: sampleAppointments.filter(
      (item) => item.status === "cancelled"
    ).length,
  };

  return (
    <div className="appointments-page-content">
      <AppointmentsHeader totalCount={counts.all} />

      <AppointmentFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />
    </div>
  );
}
