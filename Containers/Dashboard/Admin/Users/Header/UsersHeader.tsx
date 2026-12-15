import { FiUsers, FiUserCheck, FiUserX } from "react-icons/fi";
import "./UsersHeader.css";

interface UsersHeaderProps {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
}

export default function UsersHeader({
  totalUsers,
  activeUsers,
  inactiveUsers,
}: UsersHeaderProps) {
  return (
    <section className="admin-users-header">
      <div className="admin-users-header-content">
        <h1>مدیریت کاربران</h1>
        <p>مدیریت و بررسی حساب‌های کاربری سامانه دکتریـنو</p>
      </div>

      <div className="admin-users-stats">
        <div className="admin-users-stat">
          <span><FiUsers /></span>
          <div>
            <strong>{totalUsers.toLocaleString("fa-IR")}</strong>
            <small>کل کاربران</small>
          </div>
        </div>

        <div className="admin-users-stat">
          <span><FiUserCheck /></span>
          <div>
            <strong>{activeUsers.toLocaleString("fa-IR")}</strong>
            <small>کاربران فعال</small>
          </div>
        </div>

        <div className="admin-users-stat">
          <span><FiUserX /></span>
          <div>
            <strong>{inactiveUsers.toLocaleString("fa-IR")}</strong>
            <small>کاربران غیرفعال</small>
          </div>
        </div>
      </div>
    </section>
  );
}