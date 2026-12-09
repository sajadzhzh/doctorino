
import {
  FiSearch,
  FiCalendar,
  FiInfo,
  FiShield,
} from "react-icons/fi";

import "./WhyChooseUs.css";

const features = [
  {
    id: 1,
    icon: FiSearch,
    title: "جستجوی آسان پزشک",
    description:
      "پزشکان رو بر اساس تخصص و اطلاعات مورد نظرت پیدا و با هم مقایسه کن.",
  },
  {
    id: 2,
    icon: FiCalendar,
    title: "رزرو ساده نوبت",
    description:
      "زمان‌های پذیرش رو بررسی کن و نوبت مناسب خودت رو انتخاب کن.",
  },
  {
    id: 3,
    icon: FiInfo,
    title: "اطلاعات شفاف",
    description:
      "اطلاعات پزشک، آدرس مطب و هزینه ویزیت رو قبل از رزرو ببین.",
  },
  {
    id: 4,
    icon: FiShield,
    title: "فرایند قابل‌فهم",
    description:
      "از انتخاب پزشک تا ثبت نهایی نوبت، مراحل مشخص و ساده‌ای رو دنبال کن.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-choose-us">
      <div className="why-choose-us-container">
        <header className="why-choose-us-header">
          <span>تجربه متفاوت با دکترینو</span>
          <h2>چرا دکترینو رو انتخاب کنیم؟</h2>
          <p>
            تلاش کردیم مسیر پیدا کردن پزشک و رزرو نوبت رو
            ساده‌تر، شفاف‌تر و قابل‌دسترس‌تر کنیم.
          </p>
        </header>

        <div className="why-choose-us-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="why-choose-us-card" key={feature.id}>
                <span className="why-choose-us-icon">
                  <Icon />
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span className="why-choose-us-number">
                  {String(feature.id).padStart(2, "0")}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
