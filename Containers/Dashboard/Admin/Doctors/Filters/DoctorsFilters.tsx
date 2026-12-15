
import { FiSearch, FiX } from "react-icons/fi";
import "./DoctorsFilters.css";

interface Props {
  search: string;
  specialty: string;
  status: string;
  specialties: string[];
  onSearchChange: (value: string) => void;
  onSpecialtyChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export default function DoctorsFilters({
  search,
  specialty,
  status,
  specialties,
  onSearchChange,
  onSpecialtyChange,
  onStatusChange,
}: Props) {
  return (
    <section className="admin-doctors-filters">
      <div className="admin-doctors-search">
        <FiSearch />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جستجو بر اساس نام، شماره تماس یا کد نظام پزشکی..."
        />

        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="پاک کردن جستجو"
          >
            <FiX />
          </button>
        )}
      </div>

      <div className="admin-doctors-filter-selects">
        <select
          value={specialty}
          onChange={(event) => onSpecialtyChange(event.target.value)}
        >
          <option value="all">همه تخصص‌ها</option>

          {specialties.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="active">فعال</option>
          <option value="inactive">غیرفعال</option>
        </select>
      </div>
    </section>
  );
}
