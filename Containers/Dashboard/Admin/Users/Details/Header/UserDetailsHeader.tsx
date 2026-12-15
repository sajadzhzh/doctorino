
import Link from "next/link";
import { FiArrowRight, FiUser } from "react-icons/fi";

import "./UserDetailsHeader.css";
import { UserDetailsData } from "../UserDetailsContainer";

interface Props {
  user: UserDetailsData;
}

const roleLabels = {
  patient: "بیمار",
  doctor: "پزشک",
  admin: "مدیر",
};

export default function UserDetailsHeader({ user }: Props) {
  return (
    <header className="user-details-header">
      <div className="user-details-header-top">
        <Link
          href="/dashboard/admin/users"
          className="user-details-back"
        >
          <FiArrowRight />
          بازگشت به کاربران
        </Link>
      </div>

      <div className="user-details-header-content">
        <div className="user-details-avatar">
          <FiUser />
        </div>

        <div className="user-details-header-info">
          <h1>{user.fullName}</h1>
          <p>{user.email}</p>

          <div className="user-details-badges">
            <span className={`user-role-badge role-${user.role}`}>
              {roleLabels[user.role]}
            </span>

            <span
              className={`user-status-badge status-${user.status}`}
            >
              {user.status === "active" ? "حساب فعال" : "حساب غیرفعال"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
