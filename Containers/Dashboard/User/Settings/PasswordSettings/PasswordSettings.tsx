
"use client";

import { useState } from "react";
import "./PasswordSettings.css";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import Button from "@/Components/Button/Button";

export default function PasswordSettings() {
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const toggleVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <section className="password-settings">
      <header className="settings-section-header">
        <span className="settings-section-icon">
          <FiLock />
        </span>
        <div>
          <h3>تغییر رمز عبور</h3>
          <p>برای امنیت بیشتر، رمز عبور حساب خود را مدیریت کنید.</p>
        </div>
      </header>

      <form className="password-settings-form">
        <div className="password-fields">
          <label className="password-field">
            <span>رمز عبور فعلی</span>
            <div className="password-input-wrapper">
              <input
                type={showPasswords.current ? "text" : "password"}
                placeholder="رمز عبور فعلی را وارد کنید"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("current")}
                aria-label="نمایش رمز عبور فعلی"
              >
                {showPasswords.current ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </label>

          <label className="password-field">
            <span>رمز عبور جدید</span>
            <div className="password-input-wrapper">
              <input
                type={showPasswords.new ? "text" : "password"}
                placeholder="رمز عبور جدید را وارد کنید"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("new")}
                aria-label="نمایش رمز عبور جدید"
              >
                {showPasswords.new ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </label>

          <label className="password-field">
            <span>تکرار رمز عبور جدید</span>
            <div className="password-input-wrapper">
              <input
                type={showPasswords.confirm ? "text" : "password"}
                placeholder="رمز عبور جدید را تکرار کنید"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("confirm")}
                aria-label="نمایش تکرار رمز عبور"
              >
                {showPasswords.confirm ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </label>
        </div>

        <footer className="password-settings-footer">
          <p>رمز عبور جدید باید حداقل ۸ کاراکتر داشته باشد.</p>
          <Button theme="primary" type="submit">
            ذخیره تغییرات
          </Button>
        </footer>
      </form>
    </section>
  );
}
