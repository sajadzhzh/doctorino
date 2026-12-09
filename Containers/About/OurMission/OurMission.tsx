
import {
  FiTarget,
  FiEye,
  FiArrowLeft,
  FiHeart,
} from "react-icons/fi";

import "./OurMission.css";

const missions = [
  {
    id: 1,
    icon: FiTarget,
    label: "مأموریت ما",
    title: "ساده‌تر کردن دسترسی به خدمات پزشکی",
    description:
      "می‌خوایم افراد بتونن بدون سردرگمی، پزشک مناسب خودشون رو پیدا کنن، اطلاعات مورد نیازشون رو بررسی کنن و راحت‌تر نوبت بگیرن.",
  },
  {
    id: 2,
    icon: FiEye,
    label: "چشم‌انداز ما",
    title: "تجربه‌ای بهتر در مسیر مراقبت از سلامتی",
    description:
      "هدف ما توسعه بستری کاربردی و قابل اعتماد برای ارتباط آسان‌تر میان مراجعه‌کنندگان و پزشکان و بهبود تجربه دریافت خدمات پزشکیه.",
  },
];

export default function OurMission() {
  return (
    <section className="our-mission">
      <div className="our-mission-container">
        <header className="our-mission-header">
          <span>مسیر و اهداف ما</span>
          <h2>برای امروز و فردای دکترینو</h2>
          <p>
            باورها و اهدافی که مسیر توسعه دکترینو رو مشخص می‌کنن.
          </p>
        </header>

        <div className="our-mission-grid">
          {missions.map((mission) => {
            const Icon = mission.icon;

            return (
              <article className="our-mission-card" key={mission.id}>
                <div className="our-mission-card-top">
                  <span className="our-mission-icon">
                    <Icon />
                  </span>
                  <span className="our-mission-label">
                    {mission.label}
                  </span>
                </div>

                <h3>{mission.title}</h3>
                <p>{mission.description}</p>

                <span className="our-mission-decoration">
                  <FiHeart />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
