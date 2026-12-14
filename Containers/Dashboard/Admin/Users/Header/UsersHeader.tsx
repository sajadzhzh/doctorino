
import { FiUsers } from "react-icons/fi";
import "./UsersHeader.css";

interface UsersHeaderProps {
  total: number;
  active: number;
  inactive: number;
}

export default function UsersHeader({
  total,
  active,
  inactive,
}: UsersHeaderProps) {
  return (
    <section className="admin-users-header">
      <div className="admin-users-heading">
        <span>
          <FiUsers />
        </span>

        <div>
          <h1>مدیریت کاربران</h1>
          <p>کاربران ثبت‌نام‌شده در دکتریـنو را مشاهده و مدیریت کن.</p>
        </div>
      </div>

      <div className="admin-users-summary">
        <div>
          <span>کل کاربران</span>
          <strong>{total}</strong>
        </div>

        <div>
          <span>کاربران فعال</span>
          <strong>{active}</strong>
        </div>

        <div>
          <span>کاربران غیرفعال</span>
          <strong>{inactive}</strong>
        </div>
      </div>
    </section>
  );
}
