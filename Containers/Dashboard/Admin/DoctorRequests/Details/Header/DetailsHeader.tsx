
import Link from "next/link";
import { FiArrowRight, FiClipboard } from "react-icons/fi";
import "./DetailsHeader.css";

interface DetailsHeaderProps {
  doctorName: string;
}

export default function DetailsHeader({ doctorName }: DetailsHeaderProps) {
  return (
    <header className="admin-request-details-header">
      <Link
        href="/dashboard/admin/doctor-requests"
        className="admin-request-back-link"
      >
        <FiArrowRight />
        بازگشت به درخواست‌ها
      </Link>

      <div className="admin-request-details-title">
        <span>
          <FiClipboard />
        </span>

        <div>
          <h1>بررسی درخواست پزشک</h1>
          <p>اطلاعات ثبت‌شده توسط {doctorName} را بررسی کن.</p>
        </div>
      </div>
    </header>
  );
}
