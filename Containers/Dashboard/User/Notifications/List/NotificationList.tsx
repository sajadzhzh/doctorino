
import "./NotificationList.css";
import {
  FiCalendar,
  FiClock,
  FiInfo,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

export type NotificationType =
  | "appointment"
  | "reminder"
  | "system"
  | "success";

export interface NotificationData {
  id: number;
  title: string;
  message: string;
  date: string;
  time: string;
  type: NotificationType;
  isRead: boolean;
}

interface NotificationListProps {
  notifications: NotificationData[];
}

const notificationIcons = {
  appointment: FiCalendar,
  reminder: FiClock,
  system: FiInfo,
  success: FiCheckCircle,
};

export default function NotificationList({
  notifications,
}: NotificationListProps) {
  if (!notifications.length) {
    return (
      <section className="notification-empty">
        <span>
          <FiAlertCircle />
        </span>
        <h3>اعلانی وجود ندارد</h3>
        <p>در حال حاضر اعلانی برای نمایش وجود ندارد.</p>
      </section>
    );
  }

  return (
    <section className="notification-list">
      {notifications.map((notification) => {
        const Icon = notificationIcons[notification.type];

        return (
          <article
            key={notification.id}
            className={`notification-item ${
              notification.isRead ? "read" : "unread"
            }`}
          >
            <span className={`notification-icon ${notification.type}`}>
              <Icon />
            </span>

            <div className="notification-content">
              <div className="notification-title">
                <h3>{notification.title}</h3>
                {!notification.isRead && (
                  <span className="notification-dot" />
                )}
              </div>

              <p>{notification.message}</p>

              <div className="notification-meta">
                <span>{notification.date}</span>
                <span>{notification.time}</span>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
