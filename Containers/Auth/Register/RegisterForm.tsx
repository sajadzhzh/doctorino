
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
import { HiShieldCheck } from "react-icons/hi";

import Button from "@/Components/Button/Button";
import "./RegisterForm.css";

interface RegisterFormData {
  fullName: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface RegisterErrors {
  fullName?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

const initialFormData: RegisterFormData = {
  fullName: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] =
    useState<RegisterFormData>(initialFormData);

  const [errors, setErrors] = useState<RegisterErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (
    field: keyof RegisterFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
      ...(field === "password"
        ? { confirmPassword: undefined }
        : {}),
    }));

    setSuccessMessage("");
  };

  const validateForm = () => {
    const newErrors: RegisterErrors = {};

    const fullName = formData.fullName.trim();
    const phone = formData.phone.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    if (!fullName) {
      newErrors.fullName = "نام و نام خانوادگی را وارد کنید.";
    } else if (fullName.length < 3) {
      newErrors.fullName = "نام باید حداقل ۳ کاراکتر باشد.";
    }

    if (!phone) {
      newErrors.phone = "شماره موبایل را وارد کنید.";
    } else if (!/^09\d{9}$/.test(phone)) {
      newErrors.phone = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
    }

    if (!password) {
      newErrors.password = "رمز عبور را وارد کنید.";
    } else if (password.length < 8) {
      newErrors.password = "رمز عبور باید حداقل ۸ کاراکتر باشد.";
    } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      newErrors.password = "رمز عبور باید شامل حداقل یک حرف انگلیسی و یک عدد باشد.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "تکرار رمز عبور را وارد کنید.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "رمز عبور و تکرار آن یکسان نیستند.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccessMessage("");

    if (!validateForm()) {
      return;
    }

    // فعلاً ثبت‌نام نمایشی است؛ اتصال به بک‌اند بعداً انجام می‌شود.
    setSuccessMessage("اطلاعات ثبت‌نام معتبر است و آماده ارسال می‌باشد.");

    console.log("Register data:", {
      fullName: formData.fullName.trim(),
      phone: formData.phone,
    });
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

          <form
            className="register-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <label className="register-field">
              <span>نام و نام خانوادگی</span>

              <div
                className={`register-input-wrapper ${
                  errors.fullName ? "has-error" : ""
                }`}
              >
                <FiUser />

                <input
                  type="text"
                  name="fullName"
                  placeholder="مثلاً سجاد ژیانجو"
                  minLength={3}
                  maxLength={100}
                  value={formData.fullName}
                  onChange={(e) =>
                    handleChange("fullName", e.target.value)
                  }
                  aria-invalid={!!errors.fullName}
                  aria-describedby={
                    errors.fullName ? "fullName-error" : undefined
                  }
                />
              </div>

              {errors.fullName && (
                <small id="fullName-error" className="register-error">
                  {errors.fullName}
                </small>
              )}
            </label>

            <label className="register-field">
              <span>شماره موبایل</span>

              <div
                className={`register-input-wrapper ${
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
                  dir="ltr"
                  value={formData.phone}
                  onChange={(e) =>
                    handleChange(
                      "phone",
                      e.target.value.replace(/\D/g, "").slice(0, 11)
                    )
                  }
                  aria-invalid={!!errors.phone}
                  aria-describedby={
                    errors.phone ? "phone-error" : undefined
                  }
                />
              </div>

              {errors.phone && (
                <small id="phone-error" className="register-error">
                  {errors.phone}
                </small>
              )}
            </label>

            <label className="register-field">
              <span>رمز عبور</span>

              <div
                className={`register-input-wrapper ${
                  errors.password ? "has-error" : ""
                }`}
              >
                <FiLock />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="حداقل ۸ کاراکتر"
                  value={formData.password}
                  onChange={(e) =>
                    handleChange("password", e.target.value)
                  }
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="نمایش یا مخفی کردن رمز عبور"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {errors.password && (
                <small id="password-error" className="register-error">
                  {errors.password}
                </small>
              )}
            </label>

            <label className="register-field">
              <span>تکرار رمز عبور</span>

              <div
                className={`register-input-wrapper ${
                  errors.confirmPassword ? "has-error" : ""
                }`}
              >
                <FiLock />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="رمز عبور رو دوباره وارد کن"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    handleChange("confirmPassword", e.target.value)
                  }
                  aria-invalid={!!errors.confirmPassword}
                  aria-describedby={
                    errors.confirmPassword
                      ? "confirmPassword-error"
                      : undefined
                  }
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  aria-label="نمایش یا مخفی کردن تکرار رمز عبور"
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {errors.confirmPassword && (
                <small
                  id="confirmPassword-error"
                  className="register-error"
                >
                  {errors.confirmPassword}
                </small>
              )}
            </label>

            {successMessage && (
              <div className="register-success" role="status">
                <HiShieldCheck />
                {successMessage}
              </div>
            )}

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
