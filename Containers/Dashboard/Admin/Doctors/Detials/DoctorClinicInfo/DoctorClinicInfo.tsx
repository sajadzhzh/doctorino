
import {
  FiMapPin,
  FiPhone,
  FiHome,
  FiLayers,
} from "react-icons/fi";

import type { DoctorDetailsData } from "../DoctorDetailsContainer";
import "./DoctorClinicInfo.css";

interface Props {
  doctor: DoctorDetailsData;
}

export default function DoctorClinicInfo({ doctor }: Props) {
  const fields = [
    { label: "نام مطب", value: doctor.clinicName, icon: FiHome },
    { label: "استان", value: doctor.province, icon: FiMapPin },
    { label: "شهر", value: doctor.city, icon: FiMapPin },
    { label: "شماره تماس مطب", value: doctor.clinicPhone, icon: FiPhone },
    { label: "طبقه", value: doctor.floor, icon: FiLayers },
    { label: "واحد", value: doctor.unit, icon: FiLayers },
    { label: "آدرس مطب", value: doctor.address, icon: FiMapPin },
  ];

  return (
    <section className="admin-doctor-clinic-info">
      <h2 className="admin-doctor-section-title">اطلاعات مطب</h2>

      <div className="admin-doctor-clinic-grid">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <article className="admin-doctor-clinic-item" key={field.label}>
              <div className="admin-doctor-clinic-icon">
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
