
"use client";

import { useMemo, useState } from "react";
import { FiUserPlus } from "react-icons/fi";
import Button from "@/Components/Button/Button";

import UsersHeader from "./Header/UsersHeader";
import UsersFilters from "./Filters/UsersFilters";
import UsersList from "./List/UsersList";

import AddUserModal, {
  type NewUserData,
} from "./AddUserModal/AddUserModal";

import type { UserData, UserRole, UserStatus } from "./UserCard/UserCard";

import "./Users.css";

const sampleUsers: UserData[] = [
  {
    id: 1,
    fullName: "علی رضایی",
    phone: "09123456789",
    email: "ali@example.com",
    role: "patient",
    status: "active",
    registeredAt: "۱۴۰۵/۰۸/۱۲",
  },
  {
    id: 2,
    fullName: "دکتر مریم احمدی",
    phone: "09123456780",
    email: "maryam@example.com",
    role: "doctor",
    status: "active",
    registeredAt: "۱۴۰۵/۰۸/۱۵",
  },
  {
    id: 3,
    fullName: "محمد کریمی",
    phone: "09123456781",
    email: "mohammad@example.com",
    role: "patient",
    status: "inactive",
    registeredAt: "۱۴۰۵/۰۸/۲۰",
  },
  {
    id: 4,
    fullName: "سارا محمدی",
    phone: "09123456782",
    email: "sara@example.com",
    role: "admin",
    status: "active",
    registeredAt: "۱۴۰۵/۰۹/۰۲",
  },
  {
    id: 5,
    fullName: "دکتر رضا موسوی",
    phone: "09123456783",
    email: "reza@example.com",
    role: "doctor",
    status: "inactive",
    registeredAt: "۱۴۰۵/۰۹/۰۵",
  },
  {
    id: 6,
    fullName: "نگار حسینی",
    phone: "09123456784",
    email: "negar@example.com",
    role: "patient",
    status: "active",
    registeredAt: "۱۴۰۵/۰۹/۱۰",
  },
];

export default function UsersContainer() {
  const [users, setUsers] = useState<UserData[]>(sampleUsers);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRole | "all">("all");
  const [status, setStatus] = useState<UserStatus | "all">("all");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        user.fullName.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue) ||
        user.phone.includes(searchValue);

      const matchesRole =
        role === "all" || user.role === role;

      const matchesStatus =
        status === "all" || user.status === status;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, role, status]);

  const activeCount = users.filter(
    (user) => user.status === "active"
  ).length;

  const inactiveCount = users.filter(
    (user) => user.status === "inactive"
  ).length;

  const handleAddUser = (data: NewUserData) => {
    const newUser: UserData = {
      id: Math.max(0, ...users.map((user) => user.id)) + 1,
      ...data,
      status: "active",
      registeredAt: new Date().toLocaleDateString("fa-IR"),
    };

    setUsers((prev) => [newUser, ...prev]);

    setSearch("");
    setRole("all");
    setStatus("all");
  };

  return (
    <section className="admin-users-page">
      <UsersHeader
        totalUsers={users.length}
        activeUsers={activeCount}
        inactiveUsers={inactiveCount}
      />

      <div className="admin-users-toolbar">
        <UsersFilters
          search={search}
          onSearchChange={setSearch}
          role={role}
          onRoleChange={setRole}
          status={status}
          onStatusChange={setStatus}
        />

        <Button
          theme="primary"
          onClick={() => setIsAddModalOpen(true)}
          className="flex gap-1 items-center mt-2"
        >
          <FiUserPlus />
          افزودن کاربر
        </Button>
      </div>

      <UsersList users={filteredUsers} />

      {isAddModalOpen && (
        <AddUserModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddUser}
        />
      )}
    </section>
  );
}
