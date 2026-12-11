
import "./HistoryHeader.css";

interface HistoryHeaderProps {
  totalCount: number;
  completedCount: number;
  cancelledCount: number;
}

export default function HistoryHeader({
  totalCount,
  completedCount,
  cancelledCount,
}: HistoryHeaderProps) {
  return (
    <header className="doctor-history-header">
      <div>
        <h2>سوابق نوبت‌ها</h2>
        <p>مشاهده تاریخچه ویزیت‌های انجام‌شده و نوبت‌های لغوشده.</p>
      </div>

      <div className="doctor-history-stats">
        <div>
          <strong>{totalCount}</strong>
          <span>کل سوابق</span>
        </div>

        <div>
          <strong>{completedCount}</strong>
          <span>انجام‌شده</span>
        </div>

        <div>
          <strong>{cancelledCount}</strong>
          <span>لغوشده</span>
        </div>
      </div>
    </header>
  );
}
