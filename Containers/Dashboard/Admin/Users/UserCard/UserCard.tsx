
import Link from "next/link";
import {
  FiUser,
  FiPhone,
  FiCalendar,
  FiArrowLeft,
} from "react-icons/fi";

import "./UserCard.css";

export type UserRole = "patient" | "doctor" | "admin";
export type UserStatus = "active" | "inactive";

export interface UserData {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  registeredAt: string;
}

interface UserCardProps {
  user: UserData;
}

const roleLabels: Record<UserRole, string> = {
  patient: "بیمار",
  doctor: "پزشک",
  admin: "مدیر",
};

const statusLabels: Record<UserStatus, string> = {
  active: "فعال",
  inactive: "غیرفعال",
};

export default function UserCard({ user }: UserCardProps) {
  return (
    <article className="admin-user-card">
      <div className="admin-user-avatar">
        <FiUser />
      </div>

      <div className="admin-user-info">
        <h3>{user.fullName}</h3>
        <span className="admin-user-email">{user.email}</span>

        <div className="admin-user-meta">
          <span>
            <FiPhone />
            {user.phone}
          </span>

          <span>
            <FiCalendar />
            {user.registeredAt}
          </span>
        </div>
      </div>

      <div className="admin-user-labels">
        <span className={`admin-user-role ${user.role}`}>
          {roleLabels[user.role]}
        </span>

        <span className={`admin-user-status ${user.status}`}>
          {statusLabels[user.status]}
        </span>
      </div>

      <Link
        href={`/dashboard/admin/users/${user.id}`}
        className="admin-user-details-link"
      >
        جزئیات
        <FiArrowLeft />
      </Link>
    </article>
  );
}
