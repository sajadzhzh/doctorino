import RecentAppointments, { RecentAppointmentData } from "@/Components/RecentAppointments/RecentAppointments";

const recentAppointments: RecentAppointmentData[] = [
  {
    id: 1,
    doctorName: "دکتر سارا احمدی",
    specialty: "متخصص پوست و مو",
    image: "/DocSample-2.jpg",
    date: "۱۵ آذر ۱۴۰۵",
    time: "۱۰:۳۰",
    status: "completed",
  },
  {
    id: 2,
    doctorName: "دکتر امیر رضایی",
    specialty: "متخصص مغز و اعصاب",
    image: "/DocSample-1.jpg",
    date: "۱۰ آذر ۱۴۰۵",
    time: "۱۷:۰۰",
    status: "cancelled",
  },
];

export default function RecentAppointmentsContainer() {
  return <RecentAppointments appointments={recentAppointments} />;
}
