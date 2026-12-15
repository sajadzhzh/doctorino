
"use client";

import { useMemo, useState } from "react";

import AppointmentsHeader from "./AppointmentsHeader/AppointmentsHeader";
import AppointmentsFilters, {
  type AppointmentFilter,
} from "./AppointmentsFilters/AppointmentsFilters";
import AppointmentsList from "./AppointmentsList/AppointmentsList";

import type { AdminAppointmentData } from "./AppointmentCard/AppointmentCard";

import "./Appointments.css";

const sampleAppointments: AdminAppointmentData[] = [
  {
    id: 1,
    trackingCode: "DOC-582941",
    patientName: "علی رضایی",
    patientPhone: "09123456789",
    doctorName: "محمد احمدی",
    specialty: "قلب و عروق",
    date: "1405/09/25",
    time: "10:30",
    visitType: "حضوری",
    status: "confirmed",
  },
  {
    id: 2,
    trackingCode: "DOC-582942",
    patientName: "سارا محمدی",
    patientPhone: "09112223344",
    doctorName: "نرگس حسینی",
    specialty: "زنان و زایمان",
    date: "1405/09/26",
    time: "12:00",
    visitType: "حضوری",
    status: "pending",
  },
  {
    id: 3,
    trackingCode: "DOC-582943",
    patientName: "رضا کریمی",
    patientPhone: "09135556677",
    doctorName: "امیر کریمی",
    specialty: "داخلی",
    date: "1405/08/12",
    time: "09:00",
    visitType: "آنلاین",
    status: "completed",
  },
  {
    id: 4,
    trackingCode: "DOC-582944",
    patientName: "نگار موسوی",
    patientPhone: "09137778899",
    doctorName: "سارا محمدی",
    specialty: "پوست و مو",
    date: "1405/09/27",
    time: "15:30",
    visitType: "حضوری",
    status: "confirmed",
  },
  {
    id: 5,
    trackingCode: "DOC-582945",
    patientName: "مریم احمدی",
    patientPhone: "09128889900",
    doctorName: "محمد احمدی",
    specialty: "قلب و عروق",
    date: "1405/07/15",
    time: "11:00",
    visitType: "حضوری",
    status: "cancelled",
  },
  {
    id: 6,
    trackingCode: "DOC-582946",
    patientName: "حسین رضایی",
    patientPhone: "09121112233",
    doctorName: "رضا موسوی",
    specialty: "ارتوپدی",
    date: "1405/09/28",
    time: "16:00",
    visitType: "آنلاین",
    status: "pending",
  },
  {
    id: 7,
    trackingCode: "DOC-582947",
    patientName: "فاطمه جعفری",
    patientPhone: "09139998877",
    doctorName: "نگار جعفری",
    specialty: "قلب و عروق",
    date: "1405/08/20",
    time: "13:00",
    visitType: "حضوری",
    status: "completed",
  },
  {
    id: 8,
    trackingCode: "DOC-582948",
    patientName: "مهدی حیدری",
    patientPhone: "09120001122",
    doctorName: "سارا محمدی",
    specialty: "پوست و مو",
    date: "1405/09/29",
    time: "10:00",
    visitType: "حضوری",
    status: "confirmed",
  },
];

export default function AppointmentsContainer() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<AppointmentFilter>("all");

  const counts = useMemo(() => {
    return {
      total: sampleAppointments.length,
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
    const normalizedSearch = search.trim().toLowerCase();

    return sampleAppointments.filter((appointment) => {
      const matchesFilter =
        activeFilter === "all" ||
        appointment.status === activeFilter;

      const matchesSearch =
        !normalizedSearch ||
        appointment.patientName.toLowerCase().includes(normalizedSearch) ||
        appointment.doctorName.toLowerCase().includes(normalizedSearch) ||
        appointment.trackingCode.toLowerCase().includes(normalizedSearch) ||
        appointment.patientPhone.includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  return (
    <main className="admin-appointments-page">
      <AppointmentsHeader {...counts} />

      <AppointmentsFilters
        search={search}
        onSearchChange={setSearch}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <AppointmentsList appointments={filteredAppointments} />
    </main>
  );
}
