
import "./RequestsFilters.css";

export type RequestFilter = "all" | "pending" | "approved" | "rejected";

interface RequestsFiltersProps {
  activeFilter: RequestFilter;
  onFilterChange: (filter: RequestFilter) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

const filters: { label: string; value: RequestFilter }[] = [
  { label: "همه درخواست‌ها", value: "all" },
  { label: "در انتظار بررسی", value: "pending" },
  { label: "تأیید شده", value: "approved" },
  { label: "رد شده", value: "rejected" },
];

export default function RequestsFilters({
  activeFilter,
  onFilterChange,
  search,
  onSearchChange,
}: RequestsFiltersProps) {
  return (
    <section className="admin-requests-filters">
      <nav className="admin-requests-filter-tabs">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={activeFilter === filter.value ? "active" : ""}
            onClick={() => onFilterChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </nav>

      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="جست‌وجوی نام پزشک یا کد نظام پزشکی..."
        aria-label="جست‌وجوی درخواست پزشک"
      />
    </section>
  );
}
