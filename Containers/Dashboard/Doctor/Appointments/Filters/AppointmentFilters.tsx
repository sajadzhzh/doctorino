
import "./AppointmentFilters.css";

export type AppointmentFilterType =
  | "all"
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

interface AppointmentFiltersProps {
  activeFilter: AppointmentFilterType;
  onChange: (filter: AppointmentFilterType) => void;
  counts: Record<AppointmentFilterType, number>;
}

const filters: { label: string; value: AppointmentFilterType }[] = [
  { label: "همه", value: "all" },
  { label: "در انتظار تأیید", value: "pending" },
  { label: "تأییدشده", value: "confirmed" },
  { label: "تکمیل‌شده", value: "completed" },
  { label: "لغوشده", value: "cancelled" },
];

export default function AppointmentFilters({
  activeFilter,
  onChange,
  counts,
}: AppointmentFiltersProps) {
  return (
    <nav className="doctor-appointment-filters">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={activeFilter === filter.value ? "active" : ""}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
          <span>{counts[filter.value]}</span>
        </button>
      ))}
    </nav>
  );
}
