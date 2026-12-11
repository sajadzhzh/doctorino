
import "./NotificationsHeader.css";

interface NotificationsHeaderProps {
  totalCount: number;
  unreadCount: number;
}

export default function NotificationsHeader({
  totalCount,
  unreadCount,
}: NotificationsHeaderProps) {
  return (
    <header className="notifications-header">
      <div>
        <h2>اعلان‌ها</h2>
        <p>آخرین اطلاع‌رسانی‌ها و تغییرات مربوط به حساب کاربری شما</p>
      </div>

      <div className="notifications-count">
        <strong>{unreadCount}</strong>
        <span>اعلان خوانده‌نشده از {totalCount} اعلان</span>
      </div>
    </header>
  );
}
