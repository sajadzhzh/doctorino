"use client";
import Link from "next/link";
import { FiAlertCircle, FiArrowRight, FiHome } from "react-icons/fi";
import "./not-found.css";
import { useRouter } from "next/navigation";
import Button from "@/Components/Button/Button";

export default function NotFound() {
  const router = useRouter();
  return (
    <main className="not-found-page" dir="rtl">
      <section className="not-found-content">
        <div className="not-found-illustration">
          <span className="not-found-number">4</span>

          <div className="not-found-icon">
            <FiAlertCircle />
          </div>

          <span className="not-found-number">4</span>
        </div>

        <span className="not-found-label">صفحه موردنظر پیدا نشد</span>

        <h1>اوه! اینجا چیزی نیست.</h1>

        <p>
          صفحه‌ای که دنبالش هستید ممکن است حذف شده باشد، آدرس آن تغییر کرده باشد
          یا اشتباه وارد شده باشد.
        </p>

        <div className="not-found-actions">
          <Link href="/" className="not-found-home">
            <FiHome />
            بازگشت به صفحه اصلی
          </Link>

          <Button
            theme="glass"
            onClick={() => router.back()}
            className="not-found-back flex items-center gap-1"
          >
            <FiArrowRight />
            بازگشت به صفحه قبل
          </Button>
        </div>

        <div className="not-found-footer">
          <span>Doctorino</span>
          <span>همراه سلامت شما</span>
        </div>
      </section>
    </main>
  );
}
