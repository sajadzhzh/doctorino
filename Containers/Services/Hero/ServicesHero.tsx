"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiCheckCircle, FiShield, FiZap } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./ServicesHero.css";

const features = [
  {
    icon: FiZap,
    title: "سریع و آسان",
  },
  {
    icon: FiShield,
    title: "امن و مطمئن",
  },
  {
    icon: FiCheckCircle,
    title: "رزرو آسان نوبت",
  },
];

export default function ServicesHero() {
  const router = useRouter();

  return (
    <section className="services-hero">
      <div className="services-hero-container">
        <div className="services-hero-content">
          <span className="services-hero-label">خدمات دکترینو</span>

          <h1>
            <strong>مراقبت از سلامتی</strong>
            از همینجا شروع میشه!
          </h1>

          <p>
            با دکترینو به مجموعه‌ای از خدمات پزشکی دسترسی داشته باش؛ پزشک مورد
            نظرت رو پیدا کن، تخصص‌ها رو بررسی کن و در چند مرحله ساده نوبت خودت
            رو رزرو کن.
          </p>

          <Button
            theme="primary"
            className="services-hero-button"
            onClick={() => router.push("/doctors")}
          >
            مشاهده پزشکان
            <FiArrowLeft />
          </Button>

          <ul className="services-hero-features">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <li key={feature.title}>
                  <Icon />
                  <span>{feature.title}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <figure className="services-hero-image">
          <Image
            src="/ServicesHero.png"
            alt="تصویر پزشک و خدمات پزشکی دکترینو"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </figure>
      </div>
    </section>
  );
}
