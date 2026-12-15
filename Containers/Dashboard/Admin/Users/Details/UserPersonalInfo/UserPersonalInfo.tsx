
import {
  FiCalendar,
  FiClock,
  FiCreditCard,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";

import type { UserDetailsData } from "../UserDetailsContainer";
import "./UserPersonalInfo.css";

interface Props {
  user: UserDetailsData;
}

export default function UserPersonalInfo({ user }: Props) {
  const fields = [
    { label: "نام و نام خانوادگی", value: user.fullName, icon: FiUser },
    { label: "شماره تماس", value: user.phone, icon: FiPhone },
    { label: "آدرس ایمیل", value: user.email, icon: FiMail },
    { label: "کد ملی", value: user.nationalCode, icon: FiCreditCard },
    { label: "تاریخ تولد", value: user.birthDate, icon: FiCalendar },
    { label: "جنسیت", value: user.gender, icon: FiUser },
    { label: "تاریخ عضویت", value: user.registeredAt, icon: FiCalendar },
    { label: "آخرین فعالیت", value: user.lastActivity, icon: FiClock },
  ];

  return (
    <section className="user-personal-info">
      <h2 className="user-details-section-title">اطلاعات کاربر</h2>

      <div className="user-personal-info-grid">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <article className="user-personal-info-item" key={field.label}>
              <div className="user-personal-info-icon">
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
