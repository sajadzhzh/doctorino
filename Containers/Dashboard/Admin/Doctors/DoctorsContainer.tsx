
"use client";

import { useMemo, useState } from "react";

import DoctorsHeader from "./Header/DoctorsHeader";
import DoctorsFilters from "./Filters/DoctorsFilters";
import DoctorsList from "./List/DoctorsList";

import type { DoctorData } from "./DoctorCard/DoctorCard";

import "./Doctors.css";

const sampleDoctors: DoctorData[] = [
  {
    id: 1,
    fullName: "دکتر محمد احمدی",
    specialty: "قلب و عروق",
    medicalCode: "123456",
    phone: "09123456789",
    city: "تهران",
    rating: 4.8,
    appointmentsCount: 245,
    status: "active",
    joinedAt: "1405/02/10",
  },
  {
    id: 2,
    fullName: "دکتر سارا محمدی",
    specialty: "پوست و مو",
    medicalCode: "234567",
    phone: "09112223344",
    city: "کرج",
    rating: 4.9,
    appointmentsCount: 186,
    status: "active",
    joinedAt: "1405/03/15",
  },
  {
    id: 3,
    fullName: "دکتر امیر کریمی",
    specialty: "داخلی",
    medicalCode: "345678",
    phone: "09135556677",
    city: "اصفهان",
    rating: 4.6,
    appointmentsCount: 98,
    status: "inactive",
    joinedAt: "1405/01/20",
  },
  {
    id: 4,
    fullName: "دکتر نرگس حسینی",
    specialty: "زنان و زایمان",
    medicalCode: "456789",
    phone: "09121112233",
    city: "شیراز",
    rating: 4.9,
    appointmentsCount: 312,
    status: "active",
    joinedAt: "1405/04/05",
  },
  {
    id: 5,
    fullName: "دکتر رضا موسوی",
    specialty: "ارتوپدی",
    medicalCode: "567890",
    phone: "09137778899",
    city: "مشهد",
    rating: 4.7,
    appointmentsCount: 154,
    status: "active",
    joinedAt: "1405/05/12",
  },
  {
    id: 6,
    fullName: "دکتر نگار جعفری",
    specialty: "قلب و عروق",
    medicalCode: "678901",
    phone: "09139998877",
    city: "تبریز",
    rating: 4.5,
    appointmentsCount: 76,
    status: "inactive",
    joinedAt: "1405/06/18",
  },
];

export default function DoctorsContainer() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [status, setStatus] = useState("all");

  const specialties = useMemo(
    () => [...new Set(sampleDoctors.map((doctor) => doctor.specialty))],
    []
  );

  const filteredDoctors = useMemo(() => {
    return sampleDoctors.filter((doctor) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        doctor.fullName.toLowerCase().includes(searchValue) ||
        doctor.phone.includes(searchValue) ||
        doctor.medicalCode.includes(searchValue);

      const matchesSpecialty =
        specialty === "all" || doctor.specialty === specialty;

      const matchesStatus =
        status === "all" || doctor.status === status;

      return matchesSearch && matchesSpecialty && matchesStatus;
    });
  }, [search, specialty, status]);

  const activeDoctors = sampleDoctors.filter(
    (doctor) => doctor.status === "active"
  ).length;

  const inactiveDoctors = sampleDoctors.filter(
    (doctor) => doctor.status === "inactive"
  ).length;

  return (
    <section className="admin-doctors-page">
      <DoctorsHeader
        totalDoctors={sampleDoctors.length}
        activeDoctors={activeDoctors}
        inactiveDoctors={inactiveDoctors}
      />

      <DoctorsFilters
        search={search}
        specialty={specialty}
        status={status}
        specialties={specialties}
        onSearchChange={setSearch}
        onSpecialtyChange={setSpecialty}
        onStatusChange={setStatus}
      />

      <div className="admin-doctors-results">
        <span>
          {filteredDoctors.length.toLocaleString("fa-IR")} پزشک یافت شد
        </span>
      </div>

      <DoctorsList doctors={filteredDoctors} />
    </section>
  );
}
