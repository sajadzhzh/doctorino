
import {
  FiSearch,
  FiCalendar,
  FiUser,
  FiCheckCircle,
} from "react-icons/fi";

import "./HowItWorks.css";

const steps = [
  {
    id: 1,
    icon: FiSearch,
    title: "پزشک موردنظرت رو پیدا کن",
    description:
      "با جستجو بر اساس نام، تخصص یا موقعیت مکانی، پزشک مناسب خودت رو پیدا کن.",
  },
  {
    id: 2,
    icon: FiCalendar,
    title: "زمان مراجعه رو انتخاب کن",
    description:
      "روز و ساعت‌های در دسترس پزشک رو بررسی کن و زمان مناسب خودت رو انتخاب کن.",
  },
  {
    id: 3,
    icon: FiUser,
    title: "اطلاعاتت رو وارد کن",
    description:
      "مشخصات مراجعه‌کننده رو تکمیل کن تا درخواست رزرو نوبت آماده ثبت بشه.",
  },
  {
    id: 4,
    icon: FiCheckCircle,
    title: "نوبتت رو تأیید کن",
    description:
      "رزرو رو نهایی کن و اطلاعات نوبت و کد پیگیری رو دریافت کن.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works" aria-labelledby="how-it-works-title">
      <div className="how-it-works-container">
        <header className="how-it-works-header">
          <span>شروع یک تجربه ساده</span>

          <h2 id="how-it-works-title">
            چطور از دکترینو نوبت بگیریم؟
          </h2>

          <p>
            فقط با چند قدم ساده، پزشک موردنظرت رو پیدا کن
            و نوبت مراجعه‌ات رو ثبت کن.
          </p>
        </header>

        <ol className="how-it-works-steps">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li className="how-it-works-step" key={step.id}>
                <div className="how-it-works-step-top">
                  <span className="how-it-works-step-number">
                    {step.id.toLocaleString("fa-IR")}
                  </span>

                  <span className="how-it-works-step-icon">
                    <Icon />
                  </span>
                </div>

                <div className="how-it-works-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
