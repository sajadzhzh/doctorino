
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

import RequestList from "./RequestList";
import type { DoctorRequest } from "./RequestCard";

import "./RecentDoctorRequests.css";

const sampleRequests: DoctorRequest[] = [
  {
    id: 1,
    fullName: "دکتر علی رضایی",
    specialty: "متخصص قلب و عروق",
    medicalCode: "۱۲۳۴۵۶",
    submittedAt: "۱۴۰۵/۰۹/۱۲",
  },
  {
    id: 2,
    fullName: "دکتر مریم احمدی",
    specialty: "متخصص پوست و مو",
    medicalCode: "۲۳۴۵۶۷",
    submittedAt: "۱۴۰۵/۰۹/۱۱",
  },
  {
    id: 3,
    fullName: "دکتر محمد کریمی",
    specialty: "متخصص مغز و اعصاب",
    medicalCode: "۳۴۵۶۷۸",
    submittedAt: "۱۴۰۵/۰۹/۱۰",
  },
];

export default function RecentDoctorRequestsContainer() {
  return (
    <section className="admin-recent-requests">
      <div className="admin-recent-requests-header">
        <div>
          <h2>درخواست‌های اخیر پزشکان</h2>
          <p>درخواست‌هایی که منتظر بررسی و تأیید هستند.</p>
        </div>

        <Link
          href="/dashboard/admin/doctor-requests"
          className="admin-all-requests-link"
        >
          مشاهده همه
          <FiArrowLeft />
        </Link>
      </div>

      <RequestList requests={sampleRequests} />
    </section>
  );
}
