
import {
  FiSearch,
  FiCalendar,
  FiShield,
  FiMapPin,
} from "react-icons/fi";

import "./ServicesBenefits.css";

const benefits = [
  {
    id: 1,
    icon: FiSearch,
    title: "انتخاب آگاهانه پزشک",
    description:
      "تخصص، سوابق، امتیاز و نظرات بیماران رو بررسی کن و با اطمینان بیشتری پزشک مورد نظرت رو انتخاب کن.",
  },
  {
    id: 2,
    icon: FiCalendar,
    title: "صرفه‌جویی در زمان",
    description:
      "زمان‌های پذیرش پزشکان رو مشاهده کن و بدون نیاز به تماس‌های مکرر، نوبت مناسب خودت رو انتخاب کن.",
  },
  {
    id: 3,
    icon: FiShield,
    title: "رزرو ساده و شفاف",
    description:
      "مراحل رزرو نوبت رو به‌سادگی طی کن و قبل از ثبت نهایی، اطلاعات مراجعه و هزینه ویزیت رو ببین.",
  },
  {
    id: 4,
    icon: FiMapPin,
    title: "دسترسی به اطلاعات مطب",
    description:
      "آدرس و اطلاعات تماس مطب رو در پروفایل پزشک ببین تا برای مراجعه حضوری آماده باشی.",
  },
];

export default function ServicesBenefits() {
  return (
    <section className="services-benefits">
      <div className="services-benefits-container">
        <header className="services-benefits-header">
          <span>چرا دکترینو؟</span>
          <h2>تجربه‌ای ساده‌تر برای مراقبت از سلامتی</h2>
          <p>
            از پیدا کردن پزشک تا ثبت نوبت، همه‌چیز رو در یک مسیر
            ساده و قابل‌فهم دنبال کن.
          </p>
        </header>

        <div className="services-benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article className="services-benefit-card" key={benefit.id}>
                <div className="services-benefit-icon">
                  <Icon />
                </div>

                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
