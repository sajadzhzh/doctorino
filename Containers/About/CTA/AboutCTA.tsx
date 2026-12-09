
import Link from "next/link";
import { FiArrowLeft, FiUsers } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./AboutCTA.css";

export default function AboutCTA() {
  return (
    <section className="about-cta">
      <div className="about-cta-container">
        <div className="about-cta-content">
          <span>همراه دکترینو باش</span>

          <h2>انتخاب پزشک مناسب، اولین قدم برای مراقبت از سلامتیه.</h2>

          <p>
            پزشکان رو بررسی کن، اطلاعات مورد نیازت رو ببین و
            نوبت مناسب خودت رو به‌سادگی رزرو کن.
          </p>

          <Link href="/doctors" className="about-cta-link">
            <Button theme="glass">
              مشاهده پزشکان
              <FiArrowLeft />
            </Button>
          </Link>
        </div>

        <div className="about-cta-visual" aria-hidden="true">
          <span className="about-cta-icon">
            <FiUsers />
          </span>
          <strong>دکترینو، همراه مسیر سلامتی</strong>
        </div>
      </div>
    </section>
  );
}
