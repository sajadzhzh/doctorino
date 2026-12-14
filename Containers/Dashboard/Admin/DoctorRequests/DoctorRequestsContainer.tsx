
"use client";

import { useMemo, useState } from "react";

import RequestsHeader from "./Header/RequestsHeader";
import RequestsFilters, {
  type RequestFilter,
} from "./Filters/RequestsFilters";
import RequestsList from "./List/RequestsList";

import type { DoctorRequestData } from "./RequestCard/RequestCard";

import "./DoctorRequests.css";

const sampleRequests: DoctorRequestData[] = [
  {
    id: 1,
    fullName: "دکتر علی رضایی",
    specialty: "متخصص قلب و عروق",
    medicalCode: "۱۲۳۴۵۶",
    phone: "09123456789",
    submittedAt: "۱۴۰۵/۰۹/۱۲",
    status: "pending",
  },
  {
    id: 2,
    fullName: "دکتر مریم احمدی",
    specialty: "متخصص پوست و مو",
    medicalCode: "۲۳۴۵۶۷",
    phone: "09123456780",
    submittedAt: "۱۴۰۵/۰۹/۱۱",
    status: "pending",
  },
  {
    id: 3,
    fullName: "دکتر محمد کریمی",
    specialty: "متخصص مغز و اعصاب",
    medicalCode: "۳۴۵۶۷۸",
    phone: "09123456781",
    submittedAt: "۱۴۰۵/۰۹/۱۰",
    status: "approved",
  },
  {
    id: 4,
    fullName: "دکتر سارا حسینی",
    specialty: "متخصص داخلی",
    medicalCode: "۴۵۶۷۸۹",
    phone: "09123456782",
    submittedAt: "۱۴۰۵/۰۹/۰۹",
    status: "rejected",
  },
  {
    id: 5,
    fullName: "دکتر نرگس صادقی",
    specialty: "متخصص کودکان",
    medicalCode: "۵۶۷۸۹۰",
    phone: "09123456783",
    submittedAt: "۱۴۰۵/۰۹/۰۸",
    status: "pending",
  },
];

export default function DoctorRequestsContainer() {
  const [activeFilter, setActiveFilter] = useState<RequestFilter>("all");
  const [search, setSearch] = useState("");

  const filteredRequests = useMemo(() => {
    return sampleRequests.filter((request) => {
      const matchesFilter =
        activeFilter === "all" || request.status === activeFilter;

      const searchTerm = search.trim().toLowerCase();

      const matchesSearch =
        request.fullName.toLowerCase().includes(searchTerm) ||
        request.medicalCode.includes(searchTerm);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const pendingCount = sampleRequests.filter(
    (request) => request.status === "pending",
  ).length;

  return (
    <div className="admin-doctor-requests-page">
      <RequestsHeader
        total={sampleRequests.length}
        pending={pendingCount}
      />

      <RequestsFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        search={search}
        onSearchChange={setSearch}
      />

      <RequestsList requests={filteredRequests} />
    </div>
  );
}
