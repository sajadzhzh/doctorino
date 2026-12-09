
"use client";

import { usePathname } from "next/navigation";
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";

import "./Header.css";

const pageTitles: Record<string, string> = {
  "/dashboard": "نمای کلی",
  "/dashboard/appointments": "نوبت‌های من",
  "/dashboard/history": "سوابق نوبت‌ها",
  "/dashboard/favorites": "پزشکان موردعلاقه",
  "/dashboard/reviews": "نظرات من",
  "/dashboard/profile": "پروفایل من",
  "/dashboard/notifications": "اعلان‌ها",
  "/dashboard/settings": "تنظیمات",
};

interface DashboardHeaderProps {
  onMenuClick: () => void;
}

export default function DashboardHeader({
  onMenuClick,
}: DashboardHeaderProps) {
  const pathname = usePathname();

  const title =
    pageTitles[pathname] ??
    Object.entries(pageTitles).find(
      ([path]) => path !== "/dashboard" && pathname.startsWith(`${path}/`)
    )?.[1] ??
    "داشبورد";

  return (
    <header className="dashboard-header">
      <div className="dashboard-header-right">
        <button
          type="button"
          className="dashboard-menu-toggle"
          onClick={onMenuClick}
          aria-label="باز کردن منو"
        >
          <FiMenu />
        </button>

        <div className="dashboard-header-title">
          <h1>{title}</h1>
          <p>به پنل کاربری دکترینو خوش اومدی.</p>
        </div>
      </div>

      <div className="dashboard-header-actions">
        <button
          type="button"
          className="dashboard-header-search"
          aria-label="جستجو"
        >
          <FiSearch />
        </button>

        <button
          type="button"
          className="dashboard-header-notification"
          aria-label="اعلان‌ها"
        >
          <FiBell />
          <span />
        </button>
      </div>
    </header>
  );
}
