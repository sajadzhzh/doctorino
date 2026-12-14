
import type { UserRole, UserStatus } from "../UserCard/UserCard";
import "./UsersFilters.css";

export type UserRoleFilter = "all" | UserRole;
export type UserStatusFilter = "all" | UserStatus;

interface UsersFiltersProps {
  role: UserRoleFilter;
  status: UserStatusFilter;
  search: string;
  onRoleChange: (value: UserRoleFilter) => void;
  onStatusChange: (value: UserStatusFilter) => void;
  onSearchChange: (value: string) => void;
}

export default function UsersFilters({
  role,
  status,
  search,
  onRoleChange,
  onStatusChange,
  onSearchChange,
}: UsersFiltersProps) {
  return (
    <section className="admin-users-filters">
      <input
        type="search"
        placeholder="جست‌وجوی نام، ایمیل یا شماره تماس..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        aria-label="جست‌وجوی کاربران"
      />

      <select
        value={role}
        onChange={(event) =>
          onRoleChange(event.target.value as UserRoleFilter)
        }
        aria-label="فیلتر نقش کاربر"
      >
        <option value="all">همه نقش‌ها</option>
        <option value="patient">بیمار</option>
        <option value="doctor">پزشک</option>
        <option value="admin">مدیر</option>
      </select>

      <select
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value as UserStatusFilter)
        }
        aria-label="فیلتر وضعیت حساب"
      >
        <option value="all">همه وضعیت‌ها</option>
        <option value="active">فعال</option>
        <option value="inactive">غیرفعال</option>
      </select>
    </section>
  );
}
