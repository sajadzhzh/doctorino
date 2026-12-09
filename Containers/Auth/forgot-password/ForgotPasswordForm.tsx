
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { FiPhone, FiArrowLeft, FiCheckCircle } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./ForgotPasswordForm.css";
import { HiShieldCheck } from "react-icons/hi";

export default function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="forgot-page">
      <section className="forgot-container">
        <Link href="/" className="forgot-logo">
          دکترینو
        </Link>

        <div className="forgot-icon">
          <HiShieldCheck />
        </div>

        {submitted ? (
          <div className="forgot-success">
            <FiCheckCircle />
            <h1>درخواست بازیابی ثبت شد</h1>
            <p>
              اگر شماره واردشده معتبر باشه، مراحل بازیابی رمز عبور
              برات ارسال می‌شه.
            </p>
            <Link href="/login">بازگشت به صفحه ورود</Link>
          </div>
        ) : (
          <>
            <header className="forgot-header">
              <h1>فراموشی رمز عبور</h1>
              <p>
                شماره موبایلی که باهاش ثبت‌نام کردی رو وارد کن
                تا بتونی رمز عبورت رو بازیابی کنی.
              </p>
            </header>

            <form className="forgot-form" onSubmit={handleSubmit}>
              <label className="forgot-field">
                <span>شماره موبایل</span>
                <div className="forgot-input-wrapper">
                  <FiPhone />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="09123456789"
                    pattern="09[0-9]{9}"
                    maxLength={11}
                    inputMode="numeric"
                    required
                    dir="ltr"
                  />
                </div>
              </label>

              <Button
                theme="primary"
                type="submit"
                className="forgot-submit"
              >
                ارسال درخواست بازیابی
                <FiArrowLeft />
              </Button>
            </form>
          </>
        )}

        <footer className="forgot-footer">
          <Link href="/login">بازگشت به ورود</Link>
          <span>حساب کاربری نداری؟</span>
          <Link href="/register">ثبت‌نام کن</Link>
        </footer>
      </section>
    </main>
  );
}
