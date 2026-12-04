
import {
  FiSearch,
  FiMapPin,
  FiShield,
  FiUsers,
  FiChevronDown,
} from "react-icons/fi";

import "./hero.css";
import Button from "@/Components/Button/Button";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* Doctor Image */}
        <div className="hero-visual">
          <img
            src="/doctor.png"
            alt="پزشک متخصص"
            className="hero-doctor"
          />

          {/* Top Badge */}
          <div className="hero-badge hero-badge-top">
            <div className="hero-badge-icon">
              <FiShield size={25} />
            </div>

            <div>
              <strong>مشاوره آنلاین و حضوری</strong>
              <span>با پزشکان متخصص</span>
            </div>
          </div>

          {/* Bottom Badge */}
          <div className="hero-badge hero-badge-bottom">
            <div className="hero-badge-icon">
              <FiUsers size={25} />
            </div>

            <div>
              <strong>پزشکان مجرب</strong>
              <span>و مورد اعتماد</span>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="hero-content">

          <span className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            مراقبت از سلامتی، ساده‌تر از همیشه
          </span>

          <h1>
            سلامتی شما،
            <span> اولویت ماست</span>
          </h1>

          <p className="hero-description">
            بهترین پزشکان را پیدا کنید و در چند ثانیه
            نوبت خود را به‌صورت آنلاین رزرو کنید.
          </p>

          {/* Search Box */}
          <div className="hero-search">

            <div className="hero-search-field hero-search-doctor">
              <FiSearch size={21} />

              <input
                type="text"
                placeholder="نام پزشک یا تخصص موردنظر..."
              />
            </div>

            <div className="hero-search-divider" />

            <Button theme="primary" className="hero-search-city">
              <FiMapPin size={20} />
              <span>انتخاب شهر</span>
              <FiChevronDown size={17} />
            </Button>

            <Button theme="primary" className="hero-search-submit">
              جستجوی پزشک
              <FiSearch size={18} />
            </Button>

          </div>

          {/* Trust Items */}
          <div className="hero-trust">

            <div>
              <FiShield size={18} />
              <span>رزرو مطمئن</span>
            </div>

            <div>
              <FiUsers size={18} />
              <span>پزشکان متخصص</span>
            </div>

            <div>
              <span className="hero-trust-check">✓</span>
              <span>رزرو سریع و آسان</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
