
import {
  FiUser,
  FiCreditCard,
  FiCalendar,
  FiUsers,
} from "react-icons/fi";

import "./PersonalInfo.css";

export interface PersonalInfoData {
  firstName: string;
  lastName: string;
  nationalCode: string;
  birthDate: string;
  gender: "male" | "female" | "other";
}

interface PersonalInfoProps {
  info: PersonalInfoData;
}

const genderLabels = {
  male: "مرد",
  female: "زن",
  other: "سایر",
};

export default function PersonalInfo({ info }: PersonalInfoProps) {
  return (
    <section className="personal-info">
      <header className="personal-info-header">
        <div>
          <h3>اطلاعات شخصی</h3>
          <p>مشخصات هویتی حساب کاربری</p>
        </div>
      </header>

      <div className="personal-info-grid">
        <div className="personal-info-item">
          <span><FiUser /></span>
          <div>
            <small>نام و نام خانوادگی</small>
            <strong>{info.firstName} {info.lastName}</strong>
          </div>
        </div>

        <div className="personal-info-item">
          <span><FiCreditCard /></span>
          <div>
            <small>کد ملی</small>
            <strong>{info.nationalCode}</strong>
          </div>
        </div>

        <div className="personal-info-item">
          <span><FiCalendar /></span>
          <div>
            <small>تاریخ تولد</small>
            <strong>{info.birthDate}</strong>
          </div>
        </div>

        <div className="personal-info-item">
          <span><FiUsers /></span>
          <div>
            <small>جنسیت</small>
            <strong>{genderLabels[info.gender]}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
