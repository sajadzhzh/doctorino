
import Link from "next/link";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./ServicesCTA.css";

export default function ServicesCTA() {
  return (
    <section className="services-cta">
      <div className="services-cta-container">
        <div className="services-cta-content">
          <span>قدم بعدی با دکترینو</span>

          <h2>برای سلامتی‌ات همین امروز اقدام کن!</h2>

          <p>
            پزشک مورد نظرت رو پیدا کن، اطلاعاتش رو بررسی کن و
            در چند مرحله ساده نوبت خودت رو رزرو کن.
          </p>

          <Link href="/doctors" className="services-cta-link">
            <Button theme="glass">
              مشاهده پزشکان
              <FiArrowLeft />
            </Button>
          </Link>
        </div>

        <div className="services-cta-visual" aria-hidden="true">
          <div className="services-cta-icon">
            <FiCalendar />
          </div>
          <span>رزرو نوبت، ساده‌تر از همیشه</span>
        </div>
      </div>
    </section>
  );
}
