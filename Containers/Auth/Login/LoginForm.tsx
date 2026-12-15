
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
} from "react-icons/fi";
import { HiShieldCheck } from "react-icons/hi";

import Button from "@/Components/Button/Button";
import "./LoginForm.css";

interface LoginFormData {
  phone: string;
  password: string;
}

interface LoginFormErrors {
  phone?: string;
  password?: string;
}

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState<LoginFormData>({
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [success, setSuccess] = useState("");

  const handleChange = (field: keyof LoginFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));

    setSuccess("");
  };

  const validateForm = () => {
    const newErrors: LoginFormErrors = {};

    if (!/^09\d{9}$/.test(formData.phone)) {
      newErrors.phone = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "وارد کردن رمز عبور الزامی است.";
    } else if (formData.password.length < 8) {
      newErrors.password = "رمز عبور باید حداقل ۸ کاراکتر باشد.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccess("");

    if (!validateForm()) return;

    // فعلاً ورود واقعی نداریم؛ این بخش بعداً به بک‌اند متصل می‌شود.
    setSuccess("اطلاعات ورود معتبر است و آماده ارسال می‌باشد.");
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

          <form
            className="login-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <label className="login-field">
              <span>شماره موبایل</span>

              <div
                className={`login-input-wrapper ${
                  errors.phone ? "has-error" : ""
                }`}
              >
                <FiPhone />

                <input
                  type="tel"
                  name="phone"
                  placeholder="09123456789"
                  maxLength={11}
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={(e) =>
                    handleChange(
                      "phone",
                      e.target.value.replace(/\D/g, "").slice(0, 11)
                    )
                  }
                  aria-invalid={!!errors.phone}
                  dir="ltr"
                />
              </div>

              {errors.phone && (
                <p className="login-error">{errors.phone}</p>
              )}
            </label>

            <label className="login-field">
              <span>رمز عبور</span>

              <div
                className={`login-input-wrapper ${
                  errors.password ? "has-error" : ""
                }`}
              >
                <FiLock />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="رمز عبور خود را وارد کنید"
                  value={formData.password}
                  onChange={(e) =>
                    handleChange("password", e.target.value)
                  }
                  aria-invalid={!!errors.password}
                  dir="auto"
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? "مخفی کردن رمز عبور"
                      : "نمایش رمز عبور"
                  }
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {errors.password && (
                <p className="login-error">{errors.password}</p>
              )}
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

            {success && (
              <p className="login-success" role="status">
                <HiShieldCheck />
                {success}
              </p>
            )}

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
