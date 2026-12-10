import Button from "@/Components/Button/Button";
import "./AppointmentFilters.css";

export type AppointmentFilterType =
  | "all"
  | "upcoming"
  | "completed"
  | "cancelled";

interface AppointmentFiltersProps {
  activeFilter: AppointmentFilterType;
  onFilterChange: (filter: AppointmentFilterType) => void;
  counts: Record<AppointmentFilterType, number>;
}

const filters: {
  label: string;
  value: AppointmentFilterType;
}[] = [
  { label: "همه نوبت‌ها", value: "all" },
  { label: "پیش‌رو", value: "upcoming" },
  { label: "انجام‌شده", value: "completed" },
  { label: "لغوشده", value: "cancelled" },
];

export default function AppointmentFilters({
  activeFilter,
  onFilterChange,
  counts,
}: AppointmentFiltersProps) {
  return (
    <nav className="appointment-filters" aria-label="فیلتر نوبت‌ها">
      {filters.map((filter) => (
        <Button
          theme="glass"
          key={filter.value}
          type="button"
          className={`appointment-filter ${
            activeFilter === filter.value ? "active" : ""
          }`}
          onClick={() => onFilterChange(filter.value)}
          aria-pressed={activeFilter === filter.value}
        >
          <span>{filter.label}</span>
          <span className="appointment-filter-count">
            {counts[filter.value].toLocaleString("fa-IR")}
          </span>
        </Button>
      ))}
    </nav>
  );
}
