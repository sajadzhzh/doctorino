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
import { HiShieldCheck } from "react-icons/hi";

import Button from "@/Components/Button/Button";
import "./ResetPasswordForm.css";

interface ResetPasswordErrors {
  password?: string;
  confirmPassword?: string;
}

export default function ResetPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState<ResetPasswordErrors>({});

  const handlePasswordChange = (value: string) => {
    setPassword(value);

    setErrors((prev) => ({
      ...prev,
      password: "",
      confirmPassword: "",
    }));
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);

    setErrors((prev) => ({
      ...prev,
      confirmPassword: "",
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: ResetPasswordErrors = {};

    if (!password) {
      newErrors.password = "وارد کردن رمز عبور الزامی است.";
    } else if (password.length < 8) {
      newErrors.password = "رمز عبور باید حداقل ۸ کاراکتر باشد.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "تکرار رمز عبور الزامی است.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "رمز عبور و تکرار آن یکسان نیستند.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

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
              رمز عبور جدیدت با موفقیت ثبت شد. حالا می‌تونی وارد حساب کاربریت
              بشی.
            </p>
            <Link href="/login">ورود به حساب کاربری</Link>
          </div>
        ) : (
          <>
            <header className="reset-header">
              <h1>تنظیم رمز عبور جدید</h1>
              <p>یک رمز عبور جدید و امن برای حساب کاربریت انتخاب کن.</p>
            </header>

            <form className="reset-form" onSubmit={handleSubmit} noValidate>
              <label className="reset-field">
                <span>رمز عبور جدید</span>

                <div
                  className={`reset-input-wrapper ${
                    errors.password ? "has-error" : ""
                  }`}
                >
                  <FiLock />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="حداقل ۸ کاراکتر"
                    value={password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    aria-invalid={!!errors.password}
                    dir="auto"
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

                {errors.password && (
                  <p className="reset-error">{errors.password}</p>
                )}
              </label>

              <label className="reset-field">
                <span>تکرار رمز عبور جدید</span>

                <div
                  className={`reset-input-wrapper ${
                    errors.confirmPassword ? "has-error" : ""
                  }`}
                >
                  <FiLock />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="رمز عبور را دوباره وارد کن"
                    value={confirmPassword}
                    onChange={(e) =>
                      handleConfirmPasswordChange(e.target.value)
                    }
                    aria-invalid={!!errors.confirmPassword}
                    dir="auto"
                  />

                  <button
                    type="button"
                    className="reset-password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="نمایش یا مخفی کردن تکرار رمز عبور"
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="reset-error">{errors.confirmPassword}</p>
                )}
              </label>

              <p className="reset-hint">
                رمز عبور باید حداقل ۸ کاراکتر داشته باشد.
              </p>

              <Button theme="primary" type="submit" className="reset-submit">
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
