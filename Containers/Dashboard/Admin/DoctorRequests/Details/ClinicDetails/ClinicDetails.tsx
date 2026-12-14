
import { FiMapPin } from "react-icons/fi";
import "./ClinicDetails.css";

interface ClinicDetailsProps {
  clinicName: string;
  province: string;
  city: string;
  address: string;
  phone: string;
  floor: string;
  unit: string;
  description: string;
}

export default function ClinicDetails({
  clinicName,
  province,
  city,
  address,
  phone,
  floor,
  unit,
  description,
}: ClinicDetailsProps) {
  const details = [
    { label: "نام مطب", value: clinicName },
    { label: "استان", value: province },
    { label: "شهر", value: city },
    { label: "شماره تماس مطب", value: phone },
    { label: "طبقه", value: floor },
    { label: "واحد", value: unit },
  ];

  return (
    <section className="admin-doctor-details-section">
      <header className="admin-doctor-details-section-header">
        <FiMapPin />
        <h2>اطلاعات مطب</h2>
      </header>

      <div className="admin-doctor-details-grid">
        {details.map((item) => (
          <div className="admin-doctor-detail-item" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value || "ثبت نشده"}</strong>
          </div>
        ))}
      </div>

      <div className="admin-doctor-clinic-address">
        <span>آدرس کامل</span>
        <p>{address || "ثبت نشده"}</p>
      </div>

      <div className="admin-doctor-clinic-description">
        <span>توضیحات مطب</span>
        <p>{description || "توضیحاتی ثبت نشده است."}</p>
      </div>
    </section>
  );
}
