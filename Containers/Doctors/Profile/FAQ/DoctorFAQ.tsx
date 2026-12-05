
import { FiPlus } from "react-icons/fi";
import "./DoctorFAQ.css";

export interface DoctorFAQItem {
  id: number;
  question: string;
  answer: string;
}

interface DoctorFAQProps {
  faqs: DoctorFAQItem[];
}

export default function DoctorFAQ({ faqs }: DoctorFAQProps) {
  return (
    <section className="doctor-faq" aria-labelledby="doctor-faq-title">
      <header className="doctor-faq-header">
        <span>سؤالات متداول</span>
        <h2 id="doctor-faq-title">پرسش‌های شما درباره پزشک</h2>
        <p>
          پاسخ سؤالات رایجی که ممکنه قبل از رزرو نوبت داشته باشی.
        </p>
      </header>

      <div className="doctor-faq-list">
        {faqs.map((faq, index) => (
          <details
            className="doctor-faq-item"
            key={faq.id}
            open={index === 0}
          >
            <summary>
              <span>{faq.question}</span>
              <FiPlus className="doctor-faq-icon" />
            </summary>

            <div className="doctor-faq-answer">
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
