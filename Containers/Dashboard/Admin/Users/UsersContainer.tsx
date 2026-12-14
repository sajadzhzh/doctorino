
"use client";

import { useMemo, useState } from "react";

import UsersHeader from "./Header/UsersHeader";
import UsersFilters, {
  type UserRoleFilter,
  type UserStatusFilter,
} from "./Filters/UsersFilters";
import UsersList from "./List/UsersList";

import type { UserData } from "./UserCard/UserCard";

import "./Users.css";

const sampleUsers: UserData[] = [
  {
    id: 1,
    fullName: "علی محمدی",
    phone: "09123456789",
    email: "ali@example.com",
    role: "patient",
    status: "active",
    registeredAt: "۱۴۰۵/۰۹/۱۰",
  },
  {
    id: 2,
    fullName: "مریم احمدی",
    phone: "09123456780",
    email: "maryam@example.com",
    role: "doctor",
    status: "active",
    registeredAt: "۱۴۰۵/۰۹/۰۸",
  },
  {
    id: 3,
    fullName: "محمد رضایی",
    phone: "09123456781",
    email: "mohammad@example.com",
    role: "patient",
    status: "inactive",
    registeredAt: "۱۴۰۵/۰۹/۰۵",
  },
  {
    id: 4,
    fullName: "سارا کریمی",
    phone: "09123456782",
    email: "sara@example.com",
    role: "doctor",
    status: "active",
    registeredAt: "۱۴۰۵/۰۹/۰۳",
  },
  {
    id: 5,
    fullName: "رضا حسینی",
    phone: "09123456783",
    email: "reza@example.com",
    role: "admin",
    status: "active",
    registeredAt: "۱۴۰۵/۰۸/۲۸",
  },
  {
    id: 6,
    fullName: "نرگس صادقی",
    phone: "09123456784",
    email: "narges@example.com",
    role: "patient",
    status: "active",
    registeredAt: "۱۴۰۵/۰۸/۲۵",
  },
];

export default function UsersContainer() {
  const [role, setRole] = useState<UserRoleFilter>("all");
  const [status, setStatus] = useState<UserStatusFilter>("all");
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return sampleUsers.filter((user) => {
      const matchesRole = role === "all" || user.role === role;
      const matchesStatus = status === "all" || user.status === status;

      const matchesSearch =
        user.fullName.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.phone.includes(term);

      return matchesRole && matchesStatus && matchesSearch;
    });
  }, [role, status, search]);

  const activeCount = sampleUsers.filter(
    (user) => user.status === "active",
  ).length;

  const inactiveCount = sampleUsers.filter(
    (user) => user.status === "inactive",
  ).length;

  return (
    <div className="admin-users-page">
      <UsersHeader
        total={sampleUsers.length}
        active={activeCount}
        inactive={inactiveCount}
      />

      <UsersFilters
        role={role}
        status={status}
        search={search}
        onRoleChange={setRole}
        onStatusChange={setStatus}
        onSearchChange={setSearch}
      />

      <UsersList users={filteredUsers} />
    </div>
  );
}
