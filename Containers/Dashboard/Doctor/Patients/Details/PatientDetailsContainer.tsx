
"use client";

import { useState } from "react";
import "./PatientDetails.css";
import { PatientData } from "@/Components/PatientCard/PatientCard";
import PatientDetailsHeader from "./Header/PatientDetailsHeader";
import PatientOverview from "./Overview/PatientOverview";
import PatientAppointments from "./PatientAppointments/PatientAppointments";
import PatientNotes from "./PatientNotes/PatientNotes";

interface PatientAppointment {
  id: number;
  date: string;
  time: string;
  visitType: string;
  status: "completed" | "cancelled" | "upcoming";
}

interface PatientRecord extends PatientData {
  age: number;
  nationalCode: string;
  gender: string;
  firstVisit: string;
  appointments: PatientAppointment[];
  notes: string[];
}

const samplePatients: PatientRecord[] = [
  {
    id: 1,
    fullName: "علی رضایی",
    phone: "09123456789",
    lastVisit: "۱۴۰۵/۰۹/۱۸",
    visitsCount: 5,
    age: 32,
    nationalCode: "۰۰۱۲۳۴۵۶۷۸",
    gender: "مرد",
    firstVisit: "۱۴۰۵/۰۵/۱۰",
    appointments: [
      {
        id: 1,
        date: "۱۴۰۵/۰۹/۱۸",
        time: "۱۰:۳۰",
        visitType: "ویزیت عمومی",
        status: "completed",
      },
      {
        id: 2,
        date: "۱۴۰۵/۰۸/۲۰",
        time: "۱۱:۰۰",
        visitType: "پیگیری درمان",
        status: "completed",
      },
      {
        id: 3,
        date: "۱۴۰۵/۰۷/۱۵",
        time: "۰۹:۳۰",
        visitType: "ویزیت عمومی",
        status: "cancelled",
      },
      {
        id: 4,
        date: "۱۴۰۵/۰۶/۱۲",
        time: "۱۲:۰۰",
        visitType: "معاینه",
        status: "completed",
      },
    ],
    notes: [
      "بیمار برای پیگیری روند درمان مراجعه کرده است.",
      "توصیه به مراجعه مجدد در صورت ادامه علائم.",
    ],
  },
  {
    id: 2,
    fullName: "محمد محمدی",
    phone: "09187654321",
    lastVisit: "۱۴۰۵/۰۹/۱۵",
    visitsCount: 3,
    age: 28,
    nationalCode: "۰۰۲۳۴۵۶۷۸۹",
    gender: "مرد",
    firstVisit: "۱۴۰۵/۰۷/۰۵",
    appointments: [
      {
        id: 1,
        date: "۱۴۰۵/۰۹/۱۵",
        time: "۱۲:۰۰",
        visitType: "ویزیت عمومی",
        status: "completed",
      },
      {
        id: 2,
        date: "۱۴۰۵/۰۸/۱۰",
        time: "۱۰:۰۰",
        visitType: "پیگیری درمان",
        status: "completed",
      },
    ],
    notes: ["نیاز به بررسی مجدد در مراجعه بعدی."],
  },
];

interface PatientDetailsContainerProps {
  patientId: string;
}

export default function PatientDetailsContainer({
  patientId,
}: PatientDetailsContainerProps) {
  const patient = samplePatients.find(
    (item) => item.id === Number(patientId)
  );

  const [notes, setNotes] = useState<string[]>(patient?.notes ?? []);

  if (!patient) {
    return (
      <div className="patient-details-not-found">
        <h2>پرونده بیمار پیدا نشد</h2>
        <p>اطلاعاتی برای این بیمار در دسترس نیست.</p>
      </div>
    );
  }

  return (
    <div className="patient-details">
      <PatientDetailsHeader patient={patient} />

      <PatientOverview patient={patient} />

      <PatientAppointments appointments={patient.appointments} />

      <PatientNotes notes={notes} onNotesChange={setNotes} />
    </div>
  );
}
