
import { FiActivity } from "react-icons/fi";
import "./MedicalDetails.css";

interface MedicalDetailsProps {
  specialty: string;
  subSpecialty: string;
  medicalCode: string;
  degree: string;
  university: string;
  graduationYear: string;
  experience: string;
}

export default function MedicalDetails({
  specialty,
  subSpecialty,
  medicalCode,
  degree,
  university,
  graduationYear,
  experience,
}: MedicalDetailsProps) {
  const details = [
    { label: "تخصص", value: specialty },
    { label: "فوق تخصص", value: subSpecialty },
    { label: "کد نظام پزشکی", value: medicalCode },
    { label: "مدرک تحصیلی", value: degree },
    { label: "دانشگاه محل تحصیل", value: university },
    { label: "سال فارغ‌التحصیلی", value: graduationYear },
    { label: "سابقه فعالیت", value: experience },
  ];

  return (
    <section className="admin-doctor-details-section">
      <header className="admin-doctor-details-section-header">
        <FiActivity />
        <h2>اطلاعات پزشکی و تخصصی</h2>
      </header>

      <div className="admin-doctor-details-grid">
        {details.map((item) => (
          <div className="admin-doctor-detail-item" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value || "ثبت نشده"}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
