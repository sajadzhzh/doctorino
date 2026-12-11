
"use client";

import { useState } from "react";
import "./NotificationSettings.css";
import { FiBell } from "react-icons/fi";

const defaultSettings = [
  {
    id: "reminders",
    title: "یادآوری نوبت‌ها",
    description: "اطلاع‌رسانی درباره نزدیک شدن زمان نوبت‌های ثبت‌شده",
    enabled: true,
  },
  {
    id: "appointments",
    title: "تغییر وضعیت نوبت‌ها",
    description: "اطلاع از تأیید، لغو یا تغییر زمان نوبت",
    enabled: true,
  },
  {
    id: "system",
    title: "اطلاعیه‌های سیستم",
    description: "دریافت پیام‌های مهم و اطلاعیه‌های سامانه",
    enabled: true,
  },
  {
    id: "updates",
    title: "اخبار و به‌روزرسانی‌ها",
    description: "اطلاع از قابلیت‌ها و امکانات جدید دکترینو",
    enabled: false,
  },
];

export default function NotificationSettings() {
  const [settings, setSettings] = useState(defaultSettings);

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, enabled: !item.enabled }
          : item
      )
    );
  };

  return (
    <section className="notification-settings">
      <header className="settings-section-header">
        <span className="settings-section-icon">
          <FiBell />
        </span>
        <div>
          <h3>تنظیمات اعلان‌ها</h3>
          <p>
            مشخص کن چه نوع اعلان‌هایی داخل حساب کاربری بهت نمایش داده بشن.
          </p>
        </div>
      </header>

      <div className="notification-settings-list">
        {settings.map((item) => (
          <div className="notification-setting-item" key={item.id}>
            <div className="notification-setting-info">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={item.enabled}
              aria-label={item.title}
              className={`setting-switch ${item.enabled ? "active" : ""}`}
              onClick={() => toggleSetting(item.id)}
            >
              <span />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
