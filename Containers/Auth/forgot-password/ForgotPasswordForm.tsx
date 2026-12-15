
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { FiPhone, FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { HiShieldCheck } from "react-icons/hi";

import Button from "@/Components/Button/Button";
import "./ForgotPasswordForm.css";

export default function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!/^09\d{9}$/.test(phone)) {
      setError("شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value.replace(/\D/g, "").slice(0, 11));
    setError("");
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

            <form
              className="forgot-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <label className="forgot-field">
                <span>شماره موبایل</span>

                <div
                  className={`forgot-input-wrapper ${
                    error ? "has-error" : ""
                  }`}
                >
                  <FiPhone />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="09123456789"
                    maxLength={11}
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    aria-invalid={!!error}
                    dir="ltr"
                  />
                </div>

                {error && (
                  <p className="forgot-error">{error}</p>
                )}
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
