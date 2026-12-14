
"use client";

import { useMemo } from "react";

import DetailsHeader from "./Header/DetailsHeader";
import PersonalDetails from "./PersonalDetails/PersonalDetails";
import MedicalDetails from "./MedicalDetails/MedicalDetails";
import ClinicDetails from "./ClinicDetails/ClinicDetails";
import RequestActions from "./RequestActions/RequestActions";

import "./DoctorRequestDetails.css";

interface DoctorRequestRecord {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  nationalCode: string;
  birthDate: string;
  gender: string;
  specialty: string;
  subSpecialty: string;
  medicalCode: string;
  degree: string;
  university: string;
  graduationYear: string;
  experience: string;
  clinicName: string;
  province: string;
  city: string;
  address: string;
  clinicPhone: string;
  floor: string;
  unit: string;
  description: string;
  status: "pending" | "approved" | "rejected";
}

const sampleRequests: DoctorRequestRecord[] = [
  {
    id: 1,
    firstName: "علی",
    lastName: "رضایی",
    phone: "09123456789",
    email: "ali@example.com",
    nationalCode: "۱۲۳۴۵۶۷۸۹۰",
    birthDate: "۱۳۶۵/۰۵/۱۲",
    gender: "مرد",
    specialty: "قلب و عروق",
    subSpecialty: "اینترونشنال کاردیولوژی",
    medicalCode: "۱۲۳۴۵۶",
    degree: "متخصص",
    university: "دانشگاه علوم پزشکی تهران",
    graduationYear: "۱۳۹۲",
    experience: "۱۲ سال",
    clinicName: "مطب دکتر رضایی",
    province: "تهران",
    city: "تهران",
    address: "خیابان ولیعصر، بالاتر از میدان ونک",
    clinicPhone: "02188776655",
    floor: "۳",
    unit: "۱۲",
    description: "ارائه خدمات تخصصی قلب و عروق.",
    status: "pending",
  },
  {
    id: 2,
    firstName: "مریم",
    lastName: "احمدی",
    phone: "09123456780",
    email: "maryam@example.com",
    nationalCode: "۲۳۴۵۶۷۸۹۰۱",
    birthDate: "۱۳۶۸/۰۳/۲۰",
    gender: "زن",
    specialty: "پوست و مو",
    subSpecialty: "",
    medicalCode: "۲۳۴۵۶۷",
    degree: "متخصص",
    university: "دانشگاه علوم پزشکی شهید بهشتی",
    graduationYear: "۱۳۹۵",
    experience: "۹ سال",
    clinicName: "مطب دکتر احمدی",
    province: "تهران",
    city: "تهران",
    address: "سعادت‌آباد، بلوار دریا",
    clinicPhone: "02122334455",
    floor: "۲",
    unit: "۵",
    description: "خدمات تخصصی پوست و زیبایی.",
    status: "pending",
  },
];

interface DoctorRequestDetailsContainerProps {
  requestId: string;
}

export default function DoctorRequestDetailsContainer({
  requestId,
}: DoctorRequestDetailsContainerProps) {
  const request = useMemo(
    () => sampleRequests.find((item) => item.id === Number(requestId)),
    [requestId],
  );

  if (!request) {
    return (
      <div className="admin-request-not-found">
        درخواست موردنظر پیدا نشد.
      </div>
    );
  }

  return (
    <div className="admin-doctor-request-details-page">
      <DetailsHeader
        doctorName={`${request.firstName} ${request.lastName}`}
      />

      <PersonalDetails
        firstName={request.firstName}
        lastName={request.lastName}
        phone={request.phone}
        email={request.email}
        nationalCode={request.nationalCode}
        birthDate={request.birthDate}
        gender={request.gender}
      />

      <MedicalDetails
        specialty={request.specialty}
        subSpecialty={request.subSpecialty}
        medicalCode={request.medicalCode}
        degree={request.degree}
        university={request.university}
        graduationYear={request.graduationYear}
        experience={request.experience}
      />

      <ClinicDetails
        clinicName={request.clinicName}
        province={request.province}
        city={request.city}
        address={request.address}
        phone={request.clinicPhone}
        floor={request.floor}
        unit={request.unit}
        description={request.description}
      />

      <RequestActions status={request.status} />
    </div>
  );
}
