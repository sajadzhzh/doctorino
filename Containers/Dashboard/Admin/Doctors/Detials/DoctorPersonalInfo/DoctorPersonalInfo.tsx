
import {
  FiCalendar,
  FiCreditCard,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";

import type { DoctorDetailsData } from "../DoctorDetailsContainer";
import "./DoctorPersonalInfo.css";

interface Props {
  doctor: DoctorDetailsData;
}

export default function DoctorPersonalInfo({ doctor }: Props) {
  const fields = [
    { label: "نام و نام خانوادگی", value: `دکتر ${doctor.firstName} ${doctor.lastName}`, icon: FiUser },
    { label: "شماره تماس", value: doctor.phone, icon: FiPhone },
    { label: "آدرس ایمیل", value: doctor.email, icon: FiMail },
    { label: "کد ملی", value: doctor.nationalCode, icon: FiCreditCard },
    { label: "تاریخ تولد", value: doctor.birthDate, icon: FiCalendar },
    { label: "جنسیت", value: doctor.gender, icon: FiUser },
    { label: "تاریخ عضویت", value: doctor.joinedAt, icon: FiCalendar },
  ];

  return (
    <section className="admin-doctor-info-section">
      <h2 className="admin-doctor-section-title">اطلاعات شخصی</h2>

      <div className="admin-doctor-info-grid">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <article className="admin-doctor-info-item" key={field.label}>
              <div className="admin-doctor-info-icon">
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
