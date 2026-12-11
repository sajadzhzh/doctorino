
"use client";

import { useMemo, useState } from "react";
import "./Notifications.css";
import NotificationList, { NotificationData } from "./List/NotificationList";
import NotificationFilters, { NotificationFilterType } from "./Filters/NotificationFilters";
import NotificationsHeader from "./Header/NotificationsHeader";


const sampleNotifications: NotificationData[] = [
  {
    id: 1,
    title: "نوبت شما با موفقیت ثبت شد",
    message: "نوبت شما با دکتر محمد رضایی برای تاریخ ۲۵ آذر ساعت ۱۰:۳۰ ثبت شده است.",
    date: "۲۲ آذر ۱۴۰۵",
    time: "۱۰:۳۰",
    type: "success",
    isRead: false,
  },
  {
    id: 2,
    title: "یادآوری نوبت پزشک",
    message: "یادآوری می‌کنیم که فردا نوبت ویزیت شما با دکتر سارا احمدی است.",
    date: "۲۴ آذر ۱۴۰۵",
    time: "۱۸:۰۰",
    type: "reminder",
    isRead: false,
  },
  {
    id: 3,
    title: "تغییر وضعیت نوبت",
    message: "نوبت شما با دکتر علی کریمی تأیید شد.",
    date: "۲۰ آذر ۱۴۰۵",
    time: "۱۲:۱۵",
    type: "appointment",
    isRead: true,
  },
  {
    id: 4,
    title: "به‌روزرسانی سیستم",
    message: "امکانات جدیدی به سامانه دکترینو اضافه شده است.",
    date: "۱۸ آذر ۱۴۰۵",
    time: "۰۹:۰۰",
    type: "system",
    isRead: true,
  },
];

export default function NotificationsContainer() {
  const [activeFilter, setActiveFilter] =
    useState<NotificationFilterType>("all");

  const unreadCount = useMemo(
    () => sampleNotifications.filter((item) => !item.isRead).length,
    []
  );

  const counts = {
    all: sampleNotifications.length,
    unread: unreadCount,
  };

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "unread") {
      return sampleNotifications.filter((item) => !item.isRead);
    }

    return sampleNotifications;
  }, [activeFilter]);

  return (
    <div className="notifications-page">
      <NotificationsHeader
        totalCount={sampleNotifications.length}
        unreadCount={unreadCount}
      />

      <NotificationFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />

      <NotificationList notifications={filteredNotifications} />
    </div>
  );
}
