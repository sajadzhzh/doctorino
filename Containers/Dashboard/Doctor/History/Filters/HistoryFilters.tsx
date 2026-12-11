
import "./HistoryFilters.css";

export type DoctorHistoryFilter = "all" | "completed" | "cancelled";

interface HistoryFiltersProps {
  activeFilter: DoctorHistoryFilter;
  onChange: (filter: DoctorHistoryFilter) => void;
  counts: Record<DoctorHistoryFilter, number>;
}

const filters: {
  label: string;
  value: DoctorHistoryFilter;
}[] = [
  { label: "همه", value: "all" },
  { label: "انجام‌شده", value: "completed" },
  { label: "لغوشده", value: "cancelled" },
];

export default function HistoryFilters({
  activeFilter,
  onChange,
  counts,
}: HistoryFiltersProps) {
  return (
    <nav className="doctor-history-filters">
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
