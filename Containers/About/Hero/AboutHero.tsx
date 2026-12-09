
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiHeart, FiShield, FiUsers } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-container">
        <div className="about-hero-content">
          <span className="about-hero-label">درباره دکترینو</span>

          <h1>
            مسیری ساده‌تر برای
            <strong> مراقبت از سلامتی</strong>
          </h1>

          <p>
            دکترینو با هدف ساده‌تر کردن دسترسی به خدمات پزشکی
            طراحی شده؛ تا بتونی پزشک مناسب رو پیدا کنی، اطلاعاتش
            رو بررسی کنی و بدون دردسر نوبت خودت رو رزرو کنی.
          </p>

          <div className="about-hero-features">
            <span><FiHeart /> توجه به سلامت افراد</span>
            <span><FiShield /> تجربه‌ای ساده و شفاف</span>
            <span><FiUsers /> ارتباط آسان با پزشکان</span>
          </div>

          <Link href="/doctors" className="about-hero-link">
            <Button theme="primary">
              مشاهده پزشکان
              <FiArrowLeft />
            </Button>
          </Link>
        </div>

        <div className="about-hero-image">
          <Image
            src="/about-hero1.png"
            alt="تصویر مفهومی خدمات و مراقبت پزشکی"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
