
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiHash,
} from "react-icons/fi";

import type { DoctorDetailsData } from "../DoctorDetailsContainer";
import "./DoctorMedicalInfo.css";

interface Props {
  doctor: DoctorDetailsData;
}

export default function DoctorMedicalInfo({ doctor }: Props) {
  const fields = [
    { label: "تخصص اصلی", value: doctor.specialty, icon: FiBriefcase },
    { label: "تخصص تکمیلی", value: doctor.subSpecialty, icon: FiAward },
    { label: "کد نظام پزشکی", value: doctor.medicalCode, icon: FiHash },
    { label: "مدرک تحصیلی", value: doctor.degree, icon: FiAward },
    { label: "دانشگاه محل تحصیل", value: doctor.university, icon: FiBookOpen },
    { label: "سال فارغ‌التحصیلی", value: doctor.graduationYear, icon: FiCalendar },
    { label: "سابقه فعالیت", value: `${doctor.experience} سال`, icon: FiBriefcase },
  ];

  return (
    <section className="admin-doctor-medical-info">
      <h2 className="admin-doctor-section-title">اطلاعات پزشکی و تخصصی</h2>

      <div className="admin-doctor-medical-grid">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <article className="admin-doctor-medical-item" key={field.label}>
              <div className="admin-doctor-medical-icon">
                <Icon />
              </div>

              <div>
                <span>{field.label}</span>
                <strong>{field.value || "ثبت نشده"}</strong>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
