
import {
  FiHeart,
  FiTarget,
  FiUsers,
  FiArrowUpLeft,
} from "react-icons/fi";

import "./OurStory.css";

const storyPoints = [
  {
    icon: FiTarget,
    title: "هدف ما",
    description: "ساده‌تر کردن مسیر پیدا کردن پزشک و دریافت نوبت.",
  },
  {
    icon: FiUsers,
    title: "نگاه ما",
    description: "ایجاد تجربه‌ای قابل‌فهم و در دسترس برای همه.",
  },
  {
    icon: FiHeart,
    title: "انگیزه ما",
    description: "کمک به افراد برای تصمیم‌گیری آگاهانه‌تر درباره سلامتشان.",
  },
];

export default function OurStory() {
  return (
    <section className="our-story">
      <div className="our-story-container">
        <div className="our-story-visual">
          <div className="our-story-visual-card">
            <span className="our-story-visual-icon">
              <FiHeart />
            </span>

            <strong>سلامتی، اولویت همیشگی</strong>

            <p>
              ما باور داریم دسترسی به خدمات پزشکی باید ساده‌تر
              و شفاف‌تر از همیشه باشه.
            </p>

            <span className="our-story-decoration">
              <FiHeart />
            </span>
          </div>

          <div className="our-story-visual-caption">
            <span>DOCTRINO</span>
            <p>همراهی در مسیر مراقبت از سلامتی</p>
          </div>
        </div>

        <div className="our-story-content">
          <span className="our-story-label">داستان ما</span>

          <h2>
            دکترینو از یک ایده ساده شروع شد؛
            <strong> دسترسی آسان‌تر به خدمات پزشکی</strong>
          </h2>

          <p>
            پیدا کردن پزشک مناسب و هماهنگی برای دریافت نوبت
            گاهی می‌تونه زمان‌بر و دشوار باشه. دکترینو با همین
            دغدغه شکل گرفت؛ تا این مسیر رو ساده‌تر و منظم‌تر کنه.
          </p>

          <p>
            ما تلاش می‌کنیم فضایی فراهم کنیم که افراد بتونن
            پزشکان مختلف رو بررسی کنن، اطلاعات مورد نیازشون رو
            ببینن و با آگاهی بیشتری برای رزرو نوبت تصمیم بگیرن.
          </p>

          <div className="our-story-points">
            {storyPoints.map((point) => {
              const Icon = point.icon;

              return (
                <article className="our-story-point" key={point.title}>
                  <span className="our-story-point-icon">
                    <Icon />
                  </span>

                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
