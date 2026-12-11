
"use client";

import { useMemo, useState } from "react";



import "./History.css";
import { AppointmentData } from "@/Components/UserAppointmentCard/AppointmentCard";
import HistoryFilters, { HistoryFilterType } from "./Filters/HistoryFilters";
import HistoryHeader from "./Header/HistoryHeader";
import HistoryList from "./List/HistoryList";

const historyData: AppointmentData[] = [
  {
    id: 101,
    doctorName: "دکتر علی رضایی",
    specialty: "متخصص قلب و عروق",
    image: "/doctor.png",
    date: "۱۴۰۵/۰۸/۱۲",
    time: "۱۰:۳۰",
    address: "تهران، خیابان ولیعصر",
    status: "completed",
    detailsHref: "/dashboard/appointments/101",
  },
  {
    id: 102,
    doctorName: "دکتر سارا محمدی",
    specialty: "متخصص پوست و مو",
    image: "/DocSample-2.jpg",
    date: "۱۴۰۵/۰۸/۰۵",
    time: "۱۶:۰۰",
    address: "تهران، سعادت‌آباد",
    status: "cancelled",
    detailsHref: "/dashboard/appointments/102",
  },
  {
    id: 103,
    doctorName: "دکتر محمد کریمی",
    specialty: "متخصص داخلی",
    image: "/DocSample-1.jpg",
    date: "۱۴۰۵/۰۷/۲۸",
    time: "۱۲:۰۰",
    address: "تهران، میدان ونک",
    status: "completed",
    detailsHref: "/dashboard/appointments/103",
  },
  {
    id: 104,
    doctorName: "دکتر نرگس احمدی",
    specialty: "متخصص مغز و اعصاب",
    image: "/DocSample-2.jpg",
    date: "۱۴۰۵/۰۷/۲۰",
    time: "۰۹:۰۰",
    address: "تهران، پاسداران",
    status: "cancelled",
    detailsHref: "/dashboard/appointments/104",
  },
];

export default function HistoryContainer() {
  const [activeFilter, setActiveFilter] =
    useState<HistoryFilterType>("all");

  const counts = useMemo(
    () => ({
      all: historyData.length,
      completed: historyData.filter(
        (item) => item.status === "completed"
      ).length,
      cancelled: historyData.filter(
        (item) => item.status === "cancelled"
      ).length,
    }),
    []
  );

  const filteredAppointments = useMemo(() => {
    if (activeFilter === "all") return historyData;

    return historyData.filter(
      (item) => item.status === activeFilter
    );
  }, [activeFilter]);

  return (
    <div className="history-page">
      <HistoryHeader totalCount={historyData.length} />

      <HistoryFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />

      <HistoryList appointments={filteredAppointments} />
    </div>
  );
}
