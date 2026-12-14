
import { FiClipboard } from "react-icons/fi";
import "./RequestsHeader.css";

interface RequestsHeaderProps {
  total: number;
  pending: number;
}

export default function RequestsHeader({
  total,
  pending,
}: RequestsHeaderProps) {
  return (
    <section className="admin-requests-header">
      <div className="admin-requests-heading">
        <span className="admin-requests-heading-icon">
          <FiClipboard />
        </span>

        <div>
          <h1>درخواست‌های پزشکان</h1>
          <p>درخواست‌های عضویت پزشکان را بررسی و مدیریت کن.</p>
        </div>
      </div>

      <div className="admin-requests-summary">
        <div>
          <span>کل درخواست‌ها</span>
          <strong>{total}</strong>
        </div>

        <div>
          <span>در انتظار بررسی</span>
          <strong>{pending}</strong>
        </div>
      </div>
    </section>
  );
}
