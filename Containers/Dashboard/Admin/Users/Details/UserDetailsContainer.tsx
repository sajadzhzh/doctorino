"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import UserDetailsHeader from "./Header/UserDetailsHeader";
import "./UserDetails.css";
import UserOverview from "./UserOverview/UserOverview";
import UserPersonalInfo from "./UserPersonalInfo/UserPersonalInfo";
import UserAppointments from "./UserAppointments/UserAppointments";
import UserActions from "./UserActions/UserActions";

export interface UserAppointment {
  id: number;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "completed" | "upcoming" | "cancelled";
}

export interface UserDetailsData {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  nationalCode: string;
  birthDate: string;
  gender: string;
  role: "patient" | "doctor" | "admin";
  status: "active" | "inactive";
  registeredAt: string;
  lastActivity: string;
  appointments: UserAppointment[];
}

const sampleUsers: UserDetailsData[] = [
  {
    id: 1,
    fullName: "علی رضایی",
    email: "ali.rezaei@example.com",
    phone: "09123456789",
    nationalCode: "0012345678",
    birthDate: "1375/04/12",
    gender: "مرد",
    role: "patient",
    status: "active",
    registeredAt: "1405/02/15",
    lastActivity: "1405/09/20",
    appointments: [
      {
        id: 101,
        doctorName: "دکتر محمد احمدی",
        specialty: "قلب و عروق",
        date: "1405/09/25",
        time: "10:30",
        status: "upcoming",
      },
      {
        id: 102,
        doctorName: "دکتر سارا محمدی",
        specialty: "پوست و مو",
        date: "1405/08/12",
        time: "14:00",
        status: "completed",
      },
      {
        id: 103,
        doctorName: "دکتر امیر کریمی",
        specialty: "داخلی",
        date: "1405/07/05",
        time: "09:00",
        status: "cancelled",
      },
    ],
  },
  {
    id: 2,
    fullName: "سارا محمدی",
    email: "sara.m@example.com",
    phone: "09112223344",
    nationalCode: "0023456789",
    birthDate: "1378/08/21",
    gender: "زن",
    role: "doctor",
    status: "active",
    registeredAt: "1405/01/10",
    lastActivity: "1405/09/22",
    appointments: [
      {
        id: 201,
        doctorName: "دکتر نرگس حسینی",
        specialty: "زنان و زایمان",
        date: "1405/08/18",
        time: "11:00",
        status: "completed",
      },
    ],
  },
  {
    id: 3,
    fullName: "محمد کریمی",
    email: "m.karimi@example.com",
    phone: "09135556677",
    nationalCode: "0034567890",
    birthDate: "1372/02/10",
    gender: "مرد",
    role: "patient",
    status: "inactive",
    registeredAt: "1405/03/20",
    lastActivity: "1405/06/15",
    appointments: [],
  },
  {
    id: 4,
    fullName: "زهرا احمدی",
    email: "zahra.a@example.com",
    phone: "09121112233",
    nationalCode: "0045678901",
    birthDate: "1379/11/05",
    gender: "زن",
    role: "patient",
    status: "active",
    registeredAt: "1405/04/10",
    lastActivity: "1405/09/18",
    appointments: [],
  },
  {
    id: 5,
    fullName: "رضا حسینی",
    email: "reza.h@example.com",
    phone: "09137778899",
    nationalCode: "0056789012",
    birthDate: "1368/06/17",
    gender: "مرد",
    role: "admin",
    status: "active",
    registeredAt: "1405/01/01",
    lastActivity: "1405/09/21",
    appointments: [],
  },
  {
    id: 6,
    fullName: "نگار موسوی",
    email: "negar.m@example.com",
    phone: "09139998877",
    nationalCode: "0067890123",
    birthDate: "1380/03/25",
    gender: "زن",
    role: "patient",
    status: "active",
    registeredAt: "1405/05/12",
    lastActivity: "1405/09/23",
    appointments: [],
  },
];

interface Props {
  userId: number;
}

export default function UserDetailsContainer({ userId }: Props) {

  const initialUser = sampleUsers.find((user) => user.id === userId);

  const [user, setUser] = useState<UserDetailsData | null>(initialUser ?? null);

  if (!user) {
    return (
      <section className="user-details-not-found">
        <h2>کاربر پیدا نشد!</h2>
        <p>اطلاعات کاربر موردنظر در دسترس نیست.</p>
      </section>
    );
  }

  const completedAppointments = user.appointments.filter(
    (item) => item.status === "completed",
  ).length;

  const upcomingAppointments = user.appointments.filter(
    (item) => item.status === "upcoming",
  ).length;

  const cancelledAppointments = user.appointments.filter(
    (item) => item.status === "cancelled",
  ).length;

  const handleStatusChange = () => {
    setUser((previous) =>
      previous
        ? {
            ...previous,
            status: previous.status === "active" ? "inactive" : "active",
          }
        : null,
    );
  };

  return (
    <section className="admin-user-details">
      <UserDetailsHeader user={user} />

      <UserOverview
        totalAppointments={user.appointments.length}
        completedAppointments={completedAppointments}
        upcomingAppointments={upcomingAppointments}
        cancelledAppointments={cancelledAppointments}
      />

      <UserPersonalInfo user={user} />

      <UserAppointments appointments={user.appointments} />

      <UserActions status={user.status} onStatusChange={handleStatusChange} />
    </section>
  );
}
