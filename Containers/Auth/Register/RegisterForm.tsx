
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  FiUser,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
} from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./RegisterForm.css";
import { HiShieldCheck } from "react-icons/hi";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <main className="register-page">
      <section className="register-container">
        <div className="register-visual">
          <div className="register-visual-content">
            <span className="register-visual-badge">
              <HiShieldCheck />
              شروع یک تجربه بهتر
            </span>

            <h1>
              به خانواده
              <br />
              دکترینو خوش اومدی!
            </h1>

            <p>
              با ساخت حساب کاربری، نوبت‌های پزشکی خودت رو
              راحت‌تر رزرو کن و همیشه به اطلاعات مراجعه‌هات
              دسترسی داشته باش.
            </p>
          </div>

          <div className="register-visual-decoration">
            <FiUser />
          </div>
        </div>

        <div className="register-form-wrapper">
          <header className="register-header">
            <Link href="/" className="register-logo">
              دکترینو
            </Link>

            <h2>ساخت حساب کاربری</h2>
            <p>برای شروع، اطلاعات زیر رو تکمیل کن.</p>
          </header>

          <form className="register-form" onSubmit={handleSubmit}>
            <label className="register-field">
              <span>نام و نام خانوادگی</span>
              <div className="register-input-wrapper">
                <FiUser />
                <input
                  type="text"
                  name="fullName"
                  placeholder="مثلاً سجاد ژیانجو"
                  minLength={3}
                  maxLength={100}
                  required
                />
              </div>
            </label>

            <label className="register-field">
              <span>شماره موبایل</span>
              <div className="register-input-wrapper">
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

            <label className="register-field">
              <span>رمز عبور</span>
              <div className="register-input-wrapper">
                <FiLock />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="حداقل ۸ کاراکتر"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="نمایش یا مخفی کردن رمز عبور"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </label>

            <label className="register-field">
              <span>تکرار رمز عبور</span>
              <div className="register-input-wrapper">
                <FiLock />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="رمز عبور رو دوباره وارد کن"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="نمایش یا مخفی کردن تکرار رمز عبور"
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </label>

            <Button
              theme="primary"
              type="submit"
              className="register-submit"
            >
              ایجاد حساب کاربری
              <FiArrowLeft />
            </Button>
          </form>

          <div className="register-login">
            قبلاً ثبت‌نام کردی؟
            <Link href="/login">وارد شو</Link>
          </div>

          <p className="register-security">
            <HiShieldCheck />
            اطلاعات شما به‌صورت امن نگهداری می‌شود.
          </p>
        </div>
      </section>
    </main>
  );
}
