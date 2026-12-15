
"use client";

import { useState } from "react";

import DoctorDetailsHeader from "./DoctorDetailsHeader/DoctorDetailsHeader";
import DoctorOverview from "./DoctorOverview/DoctorOverview";
import DoctorPersonalInfo from "./DoctorPersonalInfo/DoctorPersonalInfo";
import DoctorMedicalInfo from "./DoctorMedicalInfo/DoctorMedicalInfo";
import DoctorClinicInfo from "./DoctorClinicInfo/DoctorClinicInfo";
import DoctorAppointments from "./DoctorAppointments/DoctorAppointments";
import DoctorActions from "./DoctorActions/DoctorActions";

import "./DoctorDetails.css";

export interface DoctorAppointment {
  id: number;
  patientName: string;
  date: string;
  time: string;
  visitType: string;
  status: "completed" | "upcoming" | "cancelled";
}

export interface DoctorDetailsData {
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
  experience: number;
  clinicName: string;
  province: string;
  city: string;
  address: string;
  clinicPhone: string;
  floor: string;
  unit: string;
  rating: number;
  patientsCount: number;
  status: "active" | "inactive";
  joinedAt: string;
  appointments: DoctorAppointment[];
}

const sampleDoctors: DoctorDetailsData[] = [
  {
    id: 1,
    firstName: "محمد",
    lastName: "احمدی",
    phone: "09123456789",
    email: "m.ahmadi@example.com",
    nationalCode: "0012345678",
    birthDate: "1358/04/12",
    gender: "مرد",
    specialty: "قلب و عروق",
    subSpecialty: "اکوکاردیوگرافی",
    medicalCode: "123456",
    degree: "متخصص",
    university: "دانشگاه علوم پزشکی تهران",
    graduationYear: "1385",
    experience: 18,
    clinicName: "مطب دکتر محمد احمدی",
    province: "تهران",
    city: "تهران",
    address: "تهران، خیابان ولیعصر، خیابان توانیر",
    clinicPhone: "02188776655",
    floor: "3",
    unit: "12",
    rating: 4.8,
    patientsCount: 128,
    status: "active",
    joinedAt: "1405/02/10",
    appointments: [
      {
        id: 101,
        patientName: "علی رضایی",
        date: "1405/09/25",
        time: "10:30",
        visitType: "حضوری",
        status: "upcoming",
      },
      {
        id: 102,
        patientName: "سارا محمدی",
        date: "1405/08/12",
        time: "14:00",
        visitType: "حضوری",
        status: "completed",
      },
      {
        id: 103,
        patientName: "رضا کریمی",
        date: "1405/07/05",
        time: "09:00",
        visitType: "آنلاین",
        status: "cancelled",
      },
    ],
  },
  {
    id: 2,
    firstName: "سارا",
    lastName: "محمدی",
    phone: "09112223344",
    email: "sara.m@example.com",
    nationalCode: "0023456789",
    birthDate: "1362/08/21",
    gender: "زن",
    specialty: "پوست و مو",
    subSpecialty: "زیبایی",
    medicalCode: "234567",
    degree: "متخصص",
    university: "دانشگاه علوم پزشکی شهید بهشتی",
    graduationYear: "1390",
    experience: 13,
    clinicName: "کلینیک پوست و زیبایی",
    province: "البرز",
    city: "کرج",
    address: "کرج، عظیمیه، بلوار شریعتی",
    clinicPhone: "02632223344",
    floor: "2",
    unit: "5",
    rating: 4.9,
    patientsCount: 96,
    status: "active",
    joinedAt: "1405/03/15",
    appointments: [
      {
        id: 201,
        patientName: "نگار موسوی",
        date: "1405/08/18",
        time: "11:00",
        visitType: "حضوری",
        status: "completed",
      },
    ],
  },
  {
    id: 3,
    firstName: "امیر",
    lastName: "کریمی",
    phone: "09135556677",
    email: "amir.k@example.com",
    nationalCode: "0034567890",
    birthDate: "1365/02/10",
    gender: "مرد",
    specialty: "داخلی",
    subSpecialty: "بیماری‌های گوارشی",
    medicalCode: "345678",
    degree: "متخصص",
    university: "دانشگاه علوم پزشکی اصفهان",
    graduationYear: "1392",
    experience: 11,
    clinicName: "مطب دکتر کریمی",
    province: "اصفهان",
    city: "اصفهان",
    address: "اصفهان، خیابان آمادگاه",
    clinicPhone: "03132221122",
    floor: "1",
    unit: "4",
    rating: 4.6,
    patientsCount: 72,
    status: "inactive",
    joinedAt: "1405/01/20",
    appointments: [],
  },
  {
    id: 4,
    firstName: "نرگس",
    lastName: "حسینی",
    phone: "09121112233",
    email: "n.hosseini@example.com",
    nationalCode: "0045678901",
    birthDate: "1360/11/05",
    gender: "زن",
    specialty: "زنان و زایمان",
    subSpecialty: "نازایی",
    medicalCode: "456789",
    degree: "فوق تخصص",
    university: "دانشگاه علوم پزشکی شیراز",
    graduationYear: "1388",
    experience: 16,
    clinicName: "مطب دکتر نرگس حسینی",
    province: "فارس",
    city: "شیراز",
    address: "شیراز، خیابان زند",
    clinicPhone: "07132223344",
    floor: "2",
    unit: "8",
    rating: 4.9,
    patientsCount: 210,
    status: "active",
    joinedAt: "1405/04/05",
    appointments: [],
  },
  {
    id: 5,
    firstName: "رضا",
    lastName: "موسوی",
    phone: "09137778899",
    email: "r.mousavi@example.com",
    nationalCode: "0056789012",
    birthDate: "1355/06/17",
    gender: "مرد",
    specialty: "ارتوپدی",
    subSpecialty: "جراحی زانو",
    medicalCode: "567890",
    degree: "متخصص",
    university: "دانشگاه علوم پزشکی مشهد",
    graduationYear: "1380",
    experience: 23,
    clinicName: "مطب دکتر موسوی",
    province: "خراسان رضوی",
    city: "مشهد",
    address: "مشهد، احمدآباد، خیابان عارف",
    clinicPhone: "05132223344",
    floor: "3",
    unit: "7",
    rating: 4.7,
    patientsCount: 154,
    status: "active",
    joinedAt: "1405/05/12",
    appointments: [],
  },
  {
    id: 6,
    firstName: "نگار",
    lastName: "جعفری",
    phone: "09139998877",
    email: "negar.j@example.com",
    nationalCode: "0067890123",
    birthDate: "1368/03/25",
    gender: "زن",
    specialty: "قلب و عروق",
    subSpecialty: "نوار قلب",
    medicalCode: "678901",
    degree: "متخصص",
    university: "دانشگاه علوم پزشکی تبریز",
    graduationYear: "1394",
    experience: 9,
    clinicName: "مطب دکتر جعفری",
    province: "آذربایجان شرقی",
    city: "تبریز",
    address: "تبریز، خیابان آزادی",
    clinicPhone: "04132223344",
    floor: "1",
    unit: "3",
    rating: 4.5,
    patientsCount: 65,
    status: "inactive",
    joinedAt: "1405/06/18",
    appointments: [],
  },
];

interface Props {
  doctorId: number;
}

export default function DoctorDetailsContainer({ doctorId }: Props) {
  const initialDoctor = sampleDoctors.find(
    (doctor) => doctor.id === doctorId
  );

  const [doctor, setDoctor] = useState<DoctorDetailsData | null>(
    initialDoctor ?? null
  );

  if (!doctor) {
    return (
      <section className="admin-doctor-details-not-found">
        <h2>پزشک پیدا نشد!</h2>
        <p>اطلاعات پزشک موردنظر در دسترس نیست.</p>
      </section>
    );
  }

  const completedAppointments = doctor.appointments.filter(
    (item) => item.status === "completed"
  ).length;

  const upcomingAppointments = doctor.appointments.filter(
    (item) => item.status === "upcoming"
  ).length;

  const cancelledAppointments = doctor.appointments.filter(
    (item) => item.status === "cancelled"
  ).length;

  const handleStatusChange = () => {
    setDoctor((previous) =>
      previous
        ? {
            ...previous,
            status:
              previous.status === "active" ? "inactive" : "active",
          }
        : null
    );
  };

  return (
    <section className="admin-doctor-details">
      <DoctorDetailsHeader doctor={doctor} />

      <DoctorOverview
        rating={doctor.rating}
        patientsCount={doctor.patientsCount}
        totalAppointments={doctor.appointments.length}
        completedAppointments={completedAppointments}
        upcomingAppointments={upcomingAppointments}
        cancelledAppointments={cancelledAppointments}
      />

      <DoctorPersonalInfo doctor={doctor} />
      <DoctorMedicalInfo doctor={doctor} />
      <DoctorClinicInfo doctor={doctor} />

      <DoctorAppointments appointments={doctor.appointments} />

      <DoctorActions
        status={doctor.status}
        onStatusChange={handleStatusChange}
      />
    </section>
  );
}
