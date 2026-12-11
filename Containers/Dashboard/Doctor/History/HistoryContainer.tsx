
"use client";

import { useMemo, useState } from "react";


import "./History.css";
import { DoctorAppointmentData } from "@/Components/DoctorAppointmentCard/AppointmentCard";
import HistoryFilters, { DoctorHistoryFilter } from "./Filters/HistoryFilters";
import HistoryHeader from "./Header/HistoryHeader";
import HistoryList from "./List/HistoryList";

const sampleHistory: DoctorAppointmentData[] = [
  {
    id: 101,
    patientName: "علی محمدی",
    patientImage: "",
    phone: "09123456789",
    date: "۲۰ آذر ۱۴۰۵",
    time: "۰۹:۰۰",
    visitType: "ویزیت حضوری",
    status: "completed",
  },
  {
    id: 102,
    patientName: "سارا احمدی",
    patientImage: "",
    phone: "09123456780",
    date: "۱۸ آذر ۱۴۰۵",
    time: "۱۰:۳۰",
    visitType: "ویزیت حضوری",
    status: "completed",
  },
  {
    id: 103,
    patientName: "محمد رضایی",
    patientImage: "",
    phone: "09123456781",
    date: "۱۵ آذر ۱۴۰۵",
    time: "۱۱:۰۰",
    visitType: "ویزیت حضوری",
    status: "cancelled",
  },
  {
    id: 104,
    patientName: "نگار کریمی",
    patientImage: "",
    phone: "09123456782",
    date: "۱۲ آذر ۱۴۰۵",
    time: "۱۲:۰۰",
    visitType: "ویزیت حضوری",
    status: "cancelled",
  },
];

export default function HistoryContainer() {
  const [activeFilter, setActiveFilter] =
    useState<DoctorHistoryFilter>("all");

  const counts = useMemo(
    () => ({
      all: sampleHistory.length,
      completed: sampleHistory.filter(
        (item) => item.status === "completed"
      ).length,
      cancelled: sampleHistory.filter(
        (item) => item.status === "cancelled"
      ).length,
    }),
    []
  );

  const filteredHistory = useMemo(() => {
    if (activeFilter === "all") return sampleHistory;

    return sampleHistory.filter(
      (item) => item.status === activeFilter
    );
  }, [activeFilter]);

  return (
    <div className="doctor-history-page">
      <HistoryHeader
        totalCount={counts.all}
        completedCount={counts.completed}
        cancelledCount={counts.cancelled}
      />

      <HistoryFilters
        activeFilter={activeFilter}
        onChange={setActiveFilter}
        counts={counts}
      />

      <HistoryList appointments={filteredHistory} />
    </div>
  );
}
