
import { FiPlus } from "react-icons/fi";
import "./ContactFAQ.css";

const faqs = [
  {
    id: 1,
    question: "چطور می‌تونم با پشتیبانی دکترینو ارتباط بگیرم؟",
    answer:
      "می‌تونی از طریق فرم تماس با ما، شماره تماس یا ایمیل درج‌شده در سایت پیامت رو برای ما ارسال کنی.",
  },
  {
    id: 2,
    question: "چه زمانی پاسخ پیامم رو دریافت می‌کنم؟",
    answer:
      "پیام‌ها در روزهای کاری بررسی می‌شن و در اولین فرصت پاسخ داده خواهند شد.",
  },
  {
    id: 3,
    question: "چطور مشکل مربوط به رزرو نوبت رو گزارش بدم؟",
    answer:
      "از طریق فرم تماس، موضوع پشتیبانی رو انتخاب کن و شماره نوبت یا جزئیات مشکل رو در متن پیام توضیح بده.",
  },
  {
    id: 4,
    question: "آیا می‌تونم پیشنهاد یا انتقادم رو ارسال کنم؟",
    answer:
      "بله، نظرات و پیشنهادهای شما برای بهتر شدن خدمات دکترینو ارزشمندن. می‌تونی از فرم تماس برای ارسال اون‌ها استفاده کنی.",
  },
];

export default function ContactFAQ() {
  return (
    <section className="contact-faq">
      <div className="contact-faq-container">
        <header className="contact-faq-header">
          <span>سؤالات متداول</span>
          <h2>شاید پاسخ سؤالت اینجا باشه!</h2>
          <p>
            جواب بعضی از سؤالات رایج درباره ارتباط با دکترینو رو اینجا پیدا کن.
          </p>
        </header>

        <div className="contact-faq-list">
          {faqs.map((faq, index) => (
            <details
              className="contact-faq-item"
              key={faq.id}
              open={index === 0}
            >
              <summary>
                <span>{faq.question}</span>
                <FiPlus className="contact-faq-icon" />
              </summary>

              <div className="contact-faq-answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
