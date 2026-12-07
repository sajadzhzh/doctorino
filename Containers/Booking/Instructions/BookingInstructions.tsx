
import {
  FiClock,
  FiCreditCard,
  FiFileText,
  FiBell,
  FiCheckCircle,
} from "react-icons/fi";

import "./BookingInstructions.css";

const instructions = [
  {
    id: 1,
    icon: FiClock,
    title: "به‌موقع در مطب حاضر شو",
    description:
      "پیشنهاد می‌کنیم ۱۰ تا ۱۵ دقیقه قبل از زمان نوبت در مطب حضور داشته باشی.",
  },
  {
    id: 2,
    icon: FiFileText,
    title: "مدارک پزشکی رو همراه داشته باش",
    description:
      "کارت ملی، نسخه‌ها، آزمایش‌ها و سوابق پزشکی مرتبط رو فراموش نکن.",
  },
  {
    id: 3,
    icon: FiBell,
    title: "در صورت عدم امکان مراجعه اطلاع بده",
    description:
      "اگر نمی‌تونی در زمان تعیین‌شده مراجعه کنی، برای لغو یا تغییر نوبت اقدام کن.",
  },
  {
    id: 4,
    icon: FiCreditCard,
    title: "هزینه ویزیت در مطب پرداخت می‌شه",
    description:
      "برای این رزرو نیازی به پرداخت آنلاین نیست و هزینه هنگام مراجعه دریافت می‌شه.",
  },
];

export default function BookingInstructions() {
  return (
    <section className="booking-instructions">
      <header className="booking-instructions-header">
        <div className="booking-instructions-title">
          <span className="booking-instructions-icon">
            <FiCheckCircle />
          </span>

          <div>
            <h2>راهنمای مراجعه به مطب</h2>
            <p>چند نکته مهم قبل از مراجعه به پزشک</p>
          </div>
        </div>
      </header>

      <ul className="booking-instructions-list">
        {instructions.map((item) => {
          const Icon = item.icon;

          return (
            <li className="booking-instruction-item" key={item.id}>
              <span className="booking-instruction-item-icon">
                <Icon />
              </span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
    