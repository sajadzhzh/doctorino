
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./ResetPasswordForm.css";
import { HiShieldCheck } from "react-icons/hi";

export default function ResetPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      alert("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <main className="reset-page">
      <section className="reset-container">
        <Link href="/" className="reset-logo">
          دکترینو
        </Link>

        <div className="reset-icon">
          <HiShieldCheck />
        </div>

        {submitted ? (
          <div className="reset-success">
            <FiCheckCircle />
            <h1>رمز عبور تغییر کرد!</h1>
            <p>
              رمز عبور جدیدت با موفقیت ثبت شد.
              حالا می‌تونی وارد حساب کاربریت بشی.
            </p>
            <Link href="/login">ورود به حساب کاربری</Link>
          </div>
        ) : (
          <>
            <header className="reset-header">
              <h1>تنظیم رمز عبور جدید</h1>
              <p>
                یک رمز عبور جدید و امن برای حساب کاربریت انتخاب کن.
              </p>
            </header>

            <form className="reset-form" onSubmit={handleSubmit}>
              <label className="reset-field">
                <span>رمز عبور جدید</span>
                <div className="reset-input-wrapper">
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
                    className="reset-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="نمایش یا مخفی کردن رمز عبور"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </label>

              <label className="reset-field">
                <span>تکرار رمز عبور جدید</span>
                <div className="reset-input-wrapper">
                  <FiLock />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="رمز عبور را دوباره وارد کن"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    className="reset-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="نمایش یا مخفی کردن تکرار رمز عبور"
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </label>

              <p className="reset-hint">
                رمز عبور باید حداقل ۸ کاراکتر داشته باشد.
              </p>

              <Button
                theme="primary"
                type="submit"
                className="reset-submit"
              >
                ثبت رمز عبور جدید
                <FiArrowLeft />
              </Button>
            </form>
          </>
        )}

        <footer className="reset-footer">
          <Link href="/login">بازگشت به صفحه ورود</Link>
        </footer>
      </section>
    </main>
  );
}
