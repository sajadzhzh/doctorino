
import Link from "next/link";
import {
  FiHeart,
  FiMapPin,
  FiPhone,
  FiMail,
  FiInstagram,
  FiSend,
  FiArrowUp,
} from "react-icons/fi";

import "./Footer.css";

const quickLinks = [
  { title: "صفحه اصلی", href: "/" },
  { title: "پزشکان", href: "/doctors" },
  { title: "تخصص‌های پزشکی", href: "/specialties" },
  { title: "درباره ما", href: "/about" },
];

const serviceLinks = [
  { title: "جستجوی پزشک", href: "/doctors" },
  { title: "دریافت نوبت", href: "/doctors" },
  { title: "راهنمای استفاده", href: "/guide" },
  { title: "سوالات متداول", href: "/faq" },
];

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <section className="footer-brand">
          <Link href="/" className="footer-logo">
            دکتر<span>ینو</span>
          </Link>

          <p className="footer-description">
            دکترینو، همراه هوشمند شما برای دسترسی آسان‌تر
            به خدمات پزشکی و رزرو آنلاین نوبت پزشکان.
          </p>

          <nav className="footer-socials" aria-label="شبکه‌های اجتماعی">
            <a href="#" aria-label="اینستاگرام">
              <FiInstagram />
            </a>

            <a href="#" aria-label="تلگرام">
              <FiSend />
            </a>
          </nav>
        </section>

        {/* Quick Links */}
        <nav className="footer-links" aria-label="دسترسی سریع">
          <h3>دسترسی سریع</h3>

          <ul>
            {quickLinks.map((link) => (
              <li key={link.title}>
                <Link href={link.href}>{link.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav className="footer-links" aria-label="خدمات دکترینو">
          <h3>خدمات دکترینو</h3>

          <ul>
            {serviceLinks.map((link) => (
              <li key={link.title}>
                <Link href={link.href}>{link.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <address className="footer-contact">
          <h3>ارتباط با ما</h3>

          <ul>
            <li>
              <FiMapPin />
              <span>ایران، تهران</span>
            </li>

            <li>
              <FiPhone />
              <a href="tel:+982100000000">
                ۰۲۱-۰۰۰۰۰۰۰۰
              </a>
            </li>

            <li>
              <FiMail />
              <a href="mailto:info@doctrino.ir">
                info@doctrino.ir
              </a>
            </li>
          </ul>
        </address>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>
            تمامی حقوق این وب‌سایت متعلق به دکترینو است.
          </p>

          <p className="footer-made">
            ساخته شده با <FiHeart /> برای سلامتی شما
          </p>
        </div>
      </div>

      <a href="#top" className="footer-back-to-top" aria-label="بازگشت به بالای صفحه">
        <FiArrowUp />
      </a>

    </footer>
  );
}
