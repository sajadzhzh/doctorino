
import { FiSearch, FiX } from "react-icons/fi";
import "./PatientSearch.css";

interface PatientSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function PatientSearch({
  value,
  onChange,
}: PatientSearchProps) {
  return (
    <div className="patient-search">
      <FiSearch className="patient-search-icon" />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="جست‌وجوی نام یا شماره موبایل بیمار..."
        aria-label="جست‌وجوی بیمار"
      />

      {value && (
        <button
          type="button"
          className="patient-search-clear"
          onClick={() => onChange("")}
          aria-label="پاک کردن جست‌وجو"
        >
          <FiX />
        </button>
      )}
    </div>
  );
}
