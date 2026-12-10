"use client";

import { Suspense, useState, type ReactNode } from "react";

import "./Layout.css";
import DashboardSidebar from "../Sidebar/Sidebar";
import DashboardHeader from "../Header/Header";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="user-dashboard">
      <Suspense fallback={<aside className="dashboard-sidebar" />}>
        <DashboardSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      </Suspense>

      <div className="dashboard-main">
        <Suspense
          fallback={
            <header className="dashboard-header">در حال بارگذاری...</header>
          }
        >
          <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
        </Suspense>

        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}
