
import "./NotificationFilters.css";

export type NotificationFilterType = "all" | "unread";

interface NotificationFiltersProps {
  activeFilter: NotificationFilterType;
  onFilterChange: (filter: NotificationFilterType) => void;
  counts: Record<NotificationFilterType, number>;
}

export default function NotificationFilters({
  activeFilter,
  onFilterChange,
  counts,
}: NotificationFiltersProps) {
  const filters: { id: NotificationFilterType; label: string }[] = [
    { id: "all", label: "همه اعلان‌ها" },
    { id: "unread", label: "خوانده‌نشده" },
  ];

  return (
    <nav className="notification-filters">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={activeFilter === filter.id ? "active" : ""}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label}
          <span>{counts[filter.id]}</span>
        </button>
      ))}
    </nav>
  );
}
