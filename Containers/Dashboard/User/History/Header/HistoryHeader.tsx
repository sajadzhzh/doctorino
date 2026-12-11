import { FiClock } from "react-icons/fi";
import "./HistoryHeader.css";

interface HistoryHeaderProps {
  totalCount: number;
}

export default function HistoryHeader({ totalCount }: HistoryHeaderProps) {
  return (
    <header className="history-header">
      <div className="history-header-title">
        <h1>سوابق نوبت‌ها</h1>
        <p>می‌تونی نوبت‌های قبلی و وضعیت مراجعه‌های خودت رو مشاهده کنی.</p>
      </div>

      <div className="history-header-count">
        <FiClock />
        <span>{totalCount.toLocaleString("fa-IR")} نوبت ثبت‌شده</span>
      </div>
    </header>
  );
}
