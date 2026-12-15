
import { FiSearch, FiX } from "react-icons/fi";

import type { AdminAppointmentStatus } from "../AppointmentCard/AppointmentCard";
import "./AppointmentsFilters.css";

export type AppointmentFilter = "all" | AdminAppointmentStatus;

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  activeFilter: AppointmentFilter;
  onFilterChange: (value: AppointmentFilter) => void;
}

const filters: { label: string; value: AppointmentFilter }[] = [
  { label: "همه نوبت‌ها", value: "all" },
  { label: "در انتظار تأیید", value: "pending" },
  { label: "تأیید شده", value: "confirmed" },
  { label: "تکمیل شده", value: "completed" },
  { label: "لغو شده", value: "cancelled" },
];

export default function AppointmentsFilters({
  search,
  onSearchChange,
  activeFilter,
  onFilterChange,
}: Props) {
  return (
    <section className="admin-appointments-filters">
      <div className="admin-appointments-search">
        <FiSearch />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جست‌وجوی نام بیمار، پزشک یا کد پیگیری..."
          aria-label="جست‌وجوی نوبت‌ها"
        />

        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="پاک کردن جست‌وجو"
          >
            <FiX />
          </button>
        )}
      </div>

      <div className="admin-appointments-filter-tabs">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter.value}
            className={activeFilter === filter.value ? "active" : ""}
            onClick={() => onFilterChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </section>
  );
}
