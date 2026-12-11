
"use client";

import { useMemo, useState } from "react";


import "./Patients.css";
import { PatientData } from "@/Components/PatientCard/PatientCard";
import PatientsHeader from "./Header/PatientsHeader";
import PatientSearch from "@/Components/PatientSearch/PatientSearch";
import PatientsList from "./List/PatientsList";

const samplePatients: PatientData[] = [
  {
    id: 1,
    fullName: "علی رضایی",
    phone: "09123456789",
    lastVisit: "۱۴۰۵/۰۹/۱۸",
    visitsCount: 5,
  },
  {
    id: 2,
    fullName: "محمد محمدی",
    phone: "09187654321",
    lastVisit: "۱۴۰۵/۰۹/۱۵",
    visitsCount: 3,
  },
  {
    id: 3,
    fullName: "سارا احمدی",
    phone: "09351234567",
    lastVisit: "۱۴۰۵/۰۹/۱۲",
    visitsCount: 8,
  },
  {
    id: 4,
    fullName: "مریم کریمی",
    phone: "09121112233",
    lastVisit: "۱۴۰۵/۰۹/۰۸",
    visitsCount: 2,
  },
  {
    id: 5,
    fullName: "رضا حسینی",
    phone: "09361234567",
    lastVisit: "۱۴۰۵/۰۹/۰۵",
    visitsCount: 4,
  },
];

export default function PatientsContainer() {
  const [search, setSearch] = useState("");

  const filteredPatients = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) return samplePatients;

    return samplePatients.filter((patient) => {
      return (
        patient.fullName.toLowerCase().includes(normalizedSearch) ||
        patient.phone.includes(normalizedSearch)
      );
    });
  }, [search]);

  return (
    <section className="doctor-patients">
      <PatientsHeader totalPatients={samplePatients.length} />

      <div className="patients-toolbar">
        <PatientSearch value={search} onChange={setSearch} />
      </div>

      <PatientsList patients={filteredPatients} />
    </section>
  );
}
