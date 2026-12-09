
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
} from "react-icons/fi";

import "./ContactHero.css";

const contactItems = [
  {
    id: 1,
    icon: FiPhone,
    title: "شماره تماس",
    value: "۰۲۱-۱۲۳۴۵۶۷۸",
    href: "tel:02112345678",
  },
  {
    id: 2,
    icon: FiMail,
    title: "ایمیل",
    value: "info@doctrino.ir",
    href: "mailto:info@doctrino.ir",
  },
  {
    id: 3,
    icon: FiMapPin,
    title: "آدرس",
    value: "تهران، ایران",
  },
  {
    id: 4,
    icon: FiClock,
    title: "ساعات پاسخگویی",
    value: "شنبه تا پنجشنبه، ۹ تا ۱۷",
  },
];

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-container">
        <header className="contact-hero-header">
          <span>ارتباط با دکترینو</span>
          <h1>ما همیشه آماده شنیدن صدای تو هستیم</h1>
          <p>
            اگر سؤال، پیشنهاد یا انتقادی داری، از طریق راه‌های
            ارتباطی زیر با ما در تماس باش. خوشحال می‌شیم
            نظراتت رو بشنویم.
          </p>
        </header>

        <div className="contact-hero-grid">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <article className="contact-hero-card" key={item.id}>
                <span className="contact-hero-icon">
                  <Icon />
                </span>

                <h2>{item.title}</h2>

                {item.href ? (
                  <a href={item.href}>{item.value}</a>
                ) : (
                  <p>{item.value}</p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
