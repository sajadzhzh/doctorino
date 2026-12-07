import {
  FiSearch,
  FiCalendar,
  FiUser,
  FiStar,
  FiClock,
  FiMapPin,
} from "react-icons/fi";

import "./ServicesList.css";

const services = [
  {
    id: 1,
    icon: FiSearch,
    title: "جستجوی هوشمند پزشکان",
    description:
      "پزشکان مورد نظرت رو بر اساس تخصص، نام و موقعیت مکانی پیدا کن.",
  },
  {
    id: 2,
    icon: FiCalendar,
    title: "رزرو آنلاین نوبت",
    description:
      "زمان مراجعه رو انتخاب کن و بدون نیاز به تماس تلفنی نوبت بگیر.",
  },
  {
    id: 3,
    icon: FiUser,
    title: "پروفایل اختصاصی پزشکان",
    description: "اطلاعات تخصصی، سوابق و جزئیات فعالیت پزشکان رو بررسی کن.",
  },
  {
    id: 4,
    icon: FiStar,
    title: "بررسی نظرات بیماران",
    description:
      "تجربه و امتیاز سایر مراجعه‌کنندگان رو برای انتخاب بهتر بررسی کن.",
  },
  {
    id: 5,
    icon: FiClock,
    title: "مشاهده زمان‌های پذیرش",
    description:
      "زمان‌های در دسترس پزشک رو مشاهده کن و متناسب با برنامه‌ات انتخاب کن.",
  },
  {
    id: 6,
    icon: FiMapPin,
    title: "مشاهده موقعیت مطب",
    description: "آدرس و اطلاعات محل فعالیت پزشک رو قبل از مراجعه بررسی کن.",
  },
];

export default function ServicesList() {
  return (
    <section className="services-list" aria-labelledby="services-list-title">
      <div className="services-list-container">
        <header className="services-list-header">
          <span>امکانات دکترینو</span>

          <h2 id="services-list-title">هر چیزی که برای رزرو نوبت نیاز داری</h2>

          <p>
            از پیدا کردن پزشک مناسب تا انتخاب زمان مراجعه، همه‌چیز رو ساده و
            یک‌جا در اختیار داری.
          </p>
        </header>

        <ul className="services-list-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <li className="service-card" key={service.id}>
                <span className="service-card-icon">
                  <Icon />
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
