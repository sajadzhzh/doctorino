
import Image from "next/image";
import {
  FiClock,
  FiShield,
  FiStar,
  FiCalendar,
} from "react-icons/fi";

import "./WhyDoctrino.css";

const features = [
  {
    id: 1,
    title: "نوبت‌دهی سریع",
    description:
      "بدون تماس تلفنی و اتلاف وقت، نوبت خودت رو ثبت کن.",
    icon: FiClock,
  },
  {
    id: 2,
    title: "پزشکان معتبر",
    description:
      "به اطلاعات پزشکان و تخصص‌های مختلف دسترسی داشته باش.",
    icon: FiShield,
  },
  {
    id: 3,
    title: "نظرات بیماران",
    description:
      "با بررسی تجربه دیگران، انتخاب آگاهانه‌تری داشته باش.",
    icon: FiStar,
  },
  {
    id: 4,
    title: "مدیریت آسان نوبت‌ها",
    description:
      "نوبت‌های پزشکی خودت رو در یک مکان مدیریت کن.",
    icon: FiCalendar,
  },
];

export default function WhyDoctrino() {
  return (
    <section className="why-doctrino">
      <div className="why-doctrino-container">

        <div className="why-doctrino-image">
          <Image
            src="/whyUs.png"
            alt="خدمات پزشکی دکترینو"
            width={600}
            height={600}
          />
        </div>

        <div className="why-doctrino-content">
          <div className="why-doctrino-heading">
            <span>مزایای دکترینو</span>
            <h2>چرا دکترینو؟</h2>
            <p>
              با دکترینو، مسیر دسترسی به خدمات پزشکی
              ساده‌تر، سریع‌تر و مطمئن‌تر از همیشه است.
            </p>
          </div>

          <div className="why-doctrino-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="why-feature-card" key={feature.id}>
                  <div className="why-feature-icon">
                    <Icon size={24} />
                  </div>

                  <div className="why-feature-info">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
