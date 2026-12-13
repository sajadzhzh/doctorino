"use client";

import "./ReviewsFilters.css";

export type ReviewFilter = "all" | 5 | 4 | 3 | 2 | 1;

interface ReviewsFiltersProps {
  activeFilter: ReviewFilter;
  onFilterChange: (filter: ReviewFilter) => void;
}

const filters: { label: string; value: ReviewFilter }[] = [
  { label: "همه نظرات", value: "all" },
  { label: "۵ ستاره", value: 5 },
  { label: "۴ ستاره", value: 4 },
  { label: "۳ ستاره", value: 3 },
  { label: "۲ ستاره", value: 2 },
  { label: "۱ ستاره", value: 1 },
];

export default function ReviewsFilters({
  activeFilter,
  onFilterChange,
}: ReviewsFiltersProps) {
  return (
    <nav className="reviews-filters" aria-label="فیلتر نظرات">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={`reviews-filter ${
            activeFilter === filter.value ? "active" : ""
          }`}
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </nav>
  );
}