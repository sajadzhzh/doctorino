
"use client";

import { useState, type FormEvent } from "react";
import {
  FiSend,
  FiMessageCircle,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./ContactForm.css";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // فعلاً فقط نمایش وضعیت موفقیت در رابط کاربری
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section className="contact-form-section">
      <div className="contact-form-container">
        <aside className="contact-form-info">
          <span className="contact-form-info-icon">
            <FiMessageCircle />
          </span>

          <h2>پیامت رو با ما در میون بذار</h2>

          <p>
            برای ارسال سؤال، پیشنهاد یا گزارش مشکل می‌تونی
            از فرم روبه‌رو استفاده کنی.
          </p>

          <div className="contact-form-info-item">
            <FiClock />
            <div>
              <strong>زمان پاسخگویی</strong>
              <span>در روزهای کاری</span>
            </div>
          </div>

          <div className="contact-form-info-item">
            <FiCheckCircle />
            <div>
              <strong>ارتباط مستقیم</strong>
              <span>پیامت رو با جزئیات برامون بنویس.</span>
            </div>
          </div>
        </aside>

        <div className="contact-form-card">
          <header className="contact-form-card-header">
            <h2>ارسال پیام</h2>
            <p>اطلاعات زیر رو تکمیل کن.</p>
          </header>

          {submitted && (
            <p className="contact-form-success" role="status">
              پیام شما با موفقیت در فرم ثبت شد.
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="contact-form-grid">
              <label className="contact-form-field">
                <span>نام و نام خانوادگی</span>
                <input
                  type="text"
                  name="fullName"
                  placeholder="نام خودت رو وارد کن"
                  minLength={3}
                  maxLength={100}
                  required
                />
              </label>

              <label className="contact-form-field">
                <span>شماره موبایل</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="09123456789"
                  pattern="09[0-9]{9}"
                  maxLength={11}
                  dir="ltr"
                  required
                />
              </label>

              <label className="contact-form-field contact-form-full">
                <span>آدرس ایمیل</span>
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  dir="ltr"
                  required
                />
              </label>

              <label className="contact-form-field contact-form-full">
                <span>موضوع پیام</span>
                <select name="subject" defaultValue="" required>
                  <option value="" disabled>
                    موضوع پیام رو انتخاب کن
                  </option>
                  <option value="support">پشتیبانی</option>
                  <option value="suggestion">پیشنهاد</option>
                  <option value="complaint">انتقاد و شکایت</option>
                  <option value="other">سایر موارد</option>
                </select>
              </label>

              <label className="contact-form-field contact-form-full">
                <span>متن پیام</span>
                <textarea
                  name="message"
                  rows={5}
                  minLength={10}
                  maxLength={2000}
                  placeholder="پیامت رو اینجا بنویس..."
                  required
                />
              </label>
            </div>

            <div className="contact-form-submit">
              <Button theme="primary" type="submit">
                ارسال پیام
                <FiSend />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
