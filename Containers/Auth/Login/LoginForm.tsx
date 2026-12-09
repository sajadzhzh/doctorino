
"use client";

import { FormEvent } from "react";
import Link from "next/link";
import { useState } from "react";
import {
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
} from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./LoginForm.css";
import { HiShieldCheck } from "react-icons/hi";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <main className="login-page">
      <section className="login-container">
        <div className="login-visual">
          <div className="login-visual-content">
            <span className="login-visual-badge">
              <HiShieldCheck />
              همراه مطمئن سلامتی شما
            </span>

            <h1>
              مراقبت از سلامتی،
              <br />
              ساده‌تر از همیشه
            </h1>

            <p>
              وارد حساب کاربری خودت شو و نوبت‌های پزشکی،
              اطلاعات پزشکان و سوابق مراجعه‌ات رو مدیریت کن.
            </p>
          </div>

          <div className="login-visual-decoration">
            <HiShieldCheck />
          </div>
        </div>

        <div className="login-form-wrapper">
          <section className="login-header">
            <Link href="/" className="login-logo">
              دکترینو
            </Link>

            <h2>خوش برگشتی!</h2>
            <p>برای ورود به حساب کاربری، اطلاعاتت رو وارد کن.</p>
          </section>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-field">
              <span>شماره موبایل</span>
              <div className="login-input-wrapper">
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

            <label className="login-field">
              <span>رمز عبور</span>
              <div className="login-input-wrapper">
                <FiLock />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="رمز عبور خود را وارد کنید"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </label>

            <div className="login-options">
              <label className="login-remember">
                <input type="checkbox" name="remember" />
                <span>مرا به خاطر بسپار</span>
              </label>

              <Link href="/forgot-password">
                فراموشی رمز عبور؟
              </Link>
            </div>

            <Button
              theme="primary"
              type="submit"
              className="login-submit"
            >
              ورود به حساب کاربری
              <FiArrowLeft />
            </Button>
          </form>

          <div className="login-register">
            حساب کاربری نداری؟
            <Link href="/register">ثبت‌نام کن</Link>
          </div>

          <p className="login-security">
            <HiShieldCheck />
            اطلاعات شما به‌صورت امن نگهداری می‌شود.
          </p>
        </div>
      </section>
    </main>
  );
}
