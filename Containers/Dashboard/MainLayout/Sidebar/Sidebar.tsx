"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiCalendar,
  FiClock,
  FiMessageSquare,
  FiUser,
  FiBell,
  FiSettings,
  FiLogOut,
  FiX,
  FiUsers,
  FiUserCheck,
  FiClipboard,
} from "react-icons/fi";

import "./Sidebar.css";

const userMenuItems = [
  { title: "نمای کلی", href: "/dashboard", icon: FiGrid },
  { title: "نوبت‌های من", href: "/dashboard/appointments", icon: FiCalendar },
  { title: "سوابق نوبت‌ها", href: "/dashboard/history", icon: FiClock },
  { title: "نظرات من", href: "/dashboard/reviews", icon: FiMessageSquare },
  { title: "پروفایل من", href: "/dashboard/profile", icon: FiUser },
  { title: "اعلان‌ها", href: "/dashboard/notifications", icon: FiBell },
  { title: "تنظیمات", href: "/dashboard/settings", icon: FiSettings },
];

const doctorMenuItems = [
  {
    title: "نمای کلی",
    href: "/dashboard",
    icon: FiGrid,
  },
  {
    title: "مدیریت نوبت‌ها",
    href: "/dashboard/doctor/appointments",
    icon: FiCalendar,
  },
  {
    title: "سوابق نوبت‌ها",
    href: "/dashboard/doctor/history",
    icon: FiClock,
  },
  {
    title: "بیماران من",
    href: "/dashboard/doctor/patients",
    icon: FiUsers,
  },
  {
    title: "نظرات بیماران",
    href: "/dashboard/doctor/reviews",
    icon: FiMessageSquare,
  },
  {
    title: "پروفایل و اطلاعات مطب",
    href: "/dashboard/doctor/profile",
    icon: FiUser,
  },
  {
    title: "اعلان‌ها",
    href: "/dashboard/notifications",
    icon: FiBell,
  },
  {
    title: "تنظیمات",
    href: "/dashboard/settings",
    icon: FiSettings,
  },
];

const adminMenuItems = [
  {
    title: "نمای کلی",
    href: "/dashboard",
    icon: FiGrid,
  },
  {
    title: "مدیریت کاربران",
    href: "/dashboard/admin/users",
    icon: FiUsers,
  },
  {
    title: "مدیریت پزشکان",
    href: "/dashboard/admin/doctors",
    icon: FiUserCheck,
  },
  {
    title: "درخواست‌های پزشکان",
    href: "/dashboard/admin/doctor-requests",
    icon: FiClipboard,
  },
  {
    title: "مدیریت نوبت‌ها",
    href: "/dashboard/admin/appointments",
    icon: FiCalendar,
  },
  {
    title: "اعلان‌ها",
    href: "/dashboard/notifications",
    icon: FiBell,
  },
  {
    title: "تنظیمات",
    href: "/dashboard/settings",
    icon: FiSettings,
  },
];

interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function DashboardSidebar({
  open,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`dashboard-sidebar-overlay ${open ? "show" : ""}`}
        onClick={onClose}
      />

      <aside className={`dashboard-sidebar ${open ? "open" : ""}`}>
        <div className="dashboard-sidebar-header">
          <Link href="/" className="dashboard-sidebar-logo">
            دکترینو
          </Link>

          <button
            className="dashboard-sidebar-close"
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
          >
            <FiX />
          </button>
        </div>

        <div className="dashboard-user-info">
          <div className="dashboard-user-avatar">س</div>
          <div>
            <strong>سجاد ژیانجو</strong>
            <span>حساب کاربری بیمار</span>
          </div>
        </div>

        <nav className="dashboard-sidebar-nav">
          <span className="dashboard-nav-label">منوی اصلی</span>

          <ul>
            {adminMenuItems.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/dashboard"
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`dashboard-nav-item ${active ? "active" : ""}`}
                  >
                    <Icon />
                    <span>{item.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <button type="button" className="dashboard-logout">
            <FiLogOut />
            <span>خروج از حساب</span>
          </button>
        </div>
      </aside>
    </>
  );
}
