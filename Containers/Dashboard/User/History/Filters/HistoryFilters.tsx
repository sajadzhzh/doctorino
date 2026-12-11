
import "./HistoryFilters.css";

export type HistoryFilterType = "all" | "completed" | "cancelled";

interface HistoryFiltersProps {
  activeFilter: HistoryFilterType;
  onFilterChange: (filter: HistoryFilterType) => void;
  counts: Record<HistoryFilterType, number>;
}

const filters: { label: string; value: HistoryFilterType }[] = [
  { label: "همه", value: "all" },
  { label: "انجام‌شده", value: "completed" },
  { label: "لغوشده", value: "cancelled" },
];

export default function HistoryFilters({
  activeFilter,
  onFilterChange,
  counts,
}: HistoryFiltersProps) {
  return (
    <nav className="history-filters" aria-label="فیلتر سوابق نوبت‌ها">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={`history-filter ${
            activeFilter === filter.value ? "active" : ""
          }`}
          onClick={() => onFilterChange(filter.value)}
        >
          <span>{filter.label}</span>
          <span className="history-filter-count">
            {counts[filter.value].toLocaleString("fa-IR")}
          </span>
        </button>
      ))}
    </nav>
  );
}
