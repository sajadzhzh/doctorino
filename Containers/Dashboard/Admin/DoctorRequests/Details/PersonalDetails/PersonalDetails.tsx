
import { FiUser } from "react-icons/fi";
import "./PersonalDetails.css";

interface PersonalDetailsProps {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  nationalCode: string;
  birthDate: string;
  gender: string;
}

export default function PersonalDetails({
  firstName,
  lastName,
  phone,
  email,
  nationalCode,
  birthDate,
  gender,
}: PersonalDetailsProps) {
  const details = [
    { label: "نام", value: firstName },
    { label: "نام خانوادگی", value: lastName },
    { label: "شماره تماس", value: phone },
    { label: "ایمیل", value: email },
    { label: "کد ملی", value: nationalCode },
    { label: "تاریخ تولد", value: birthDate },
    { label: "جنسیت", value: gender },
  ];

  return (
    <section className="admin-doctor-details-section">
      <header className="admin-doctor-details-section-header">
        <FiUser />
        <h2>اطلاعات شخصی</h2>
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
