


import { FiUsers } from "react-icons/fi";
import "./PatientsList.css";
import PatientCard, { PatientData } from "@/Components/PatientCard/PatientCard";

interface PatientsListProps {
  patients: PatientData[];
}

export default function PatientsList({ patients }: PatientsListProps) {
  if (patients.length === 0) {
    return (
      <section className="patients-empty">
        <span className="patients-empty-icon">
          <FiUsers />
        </span>

        <h3>بیماری پیدا نشد</h3>
        <p>موردی مطابق با جست‌وجوی شما وجود ندارد.</p>
      </section>
    );
  }

  return (
    <section className="patients-list" aria-label="فهرست بیماران">
      {patients.map((patient) => (
        <PatientCard key={patient.id} patient={patient} />
      ))}
    </section>
  );
}
