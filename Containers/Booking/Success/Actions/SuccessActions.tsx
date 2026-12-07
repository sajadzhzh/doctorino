
import Link from "next/link";
import { FiHome, FiCalendar, FiArrowLeft } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./SuccessActions.css";

export default function SuccessActions() {
  return (
    <nav className="success-actions" aria-label="اقدامات بعد از ثبت نوبت">
      <Link href="/profile/appointments" className="success-appointments-link">
        <FiCalendar />
        مشاهده نوبت‌های من
        <FiArrowLeft />
      </Link>

      <Link href="/" className="success-home-link">
        <Button theme="primary">
          <FiHome />
          بازگشت به صفحه اصلی
        </Button>
      </Link>
    </nav>
  );
}
