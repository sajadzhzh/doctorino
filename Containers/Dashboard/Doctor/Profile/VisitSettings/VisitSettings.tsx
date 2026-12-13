
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  FiClock,
  FiDollarSign,
  FiVideo,
  FiMapPin,
  FiInfo,
} from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./VisitSettings.css";

interface VisitSettingsData {
  visitType: string;
  visitPrice: string;
  visitDuration: string;
  interval: string;
  acceptsNewPatients: boolean;
  description: string;
}

const initialData: VisitSettingsData = {
  visitType: "both",
  visitPrice: "350000",
  visitDuration: "30",
  interval: "15",
  acceptsNewPatients: true,
  description: "لطفاً ۱۰ دقیقه قبل از زمان نوبت در مطب حضور داشته باشید.",
};

export default function VisitSettings() {
  const [formData, setFormData] = useState(initialData);
  const [message, setMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("تنظیمات ویزیت در حال حاضر فقط در پیش‌نمایش قابل ویرایش هستند.");
  };

  return (
    <section className="doctor-visit-settings">
      <header className="visit-settings-header">
        <div>
          <h2>تنظیمات ویزیت</h2>
          <p>شرایط نوبت‌دهی و نحوه ارائه خدمات خود را مشخص کنید.</p>
        </div>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="visit-settings-fields">
          <fieldset className="visit-type-field full-width">
            <legend>نوع ویزیت</legend>

            <div className="visit-type-options">
              <label className={formData.visitType === "in-person" ? "selected" : ""}>
                <input
                  type="radio"
                  name="visitType"
                  value="in-person"
                  checked={formData.visitType === "in-person"}
                  onChange={handleChange}
                />
                <FiMapPin />
                <span>حضوری</span>
              </label>

              <label className={formData.visitType === "online" ? "selected" : ""}>
                <input
                  type="radio"
                  name="visitType"
                  value="online"
                  checked={formData.visitType === "online"}
                  onChange={handleChange}
                />
                <FiVideo />
                <span>آنلاین</span>
              </label>

              <label className={formData.visitType === "both" ? "selected" : ""}>
                <input
                  type="radio"
                  name="visitType"
                  value="both"
                  checked={formData.visitType === "both"}
                  onChange={handleChange}
                />
                <FiInfo />
                <span>هر دو</span>
              </label>
            </div>
          </fieldset>

          <div className="visit-settings-field">
            <label htmlFor="visitPrice">هزینه ویزیت (تومان)</label>
            <div className="visit-settings-input-icon">
              <FiDollarSign />
              <input
                id="visitPrice"
                name="visitPrice"
                type="number"
                min="0"
                value={formData.visitPrice}
                onChange={handleChange}
                placeholder="هزینه ویزیت"
                dir="ltr"
              />
            </div>
          </div>

          <div className="visit-settings-field">
            <label htmlFor="visitDuration">مدت زمان هر نوبت</label>
            <div className="visit-settings-input-icon">
              <FiClock />
              <select
                id="visitDuration"
                name="visitDuration"
                value={formData.visitDuration}
                onChange={handleChange}
              >
                <option value="15">۱۵ دقیقه</option>
                <option value="20">۲۰ دقیقه</option>
                <option value="30">۳۰ دقیقه</option>
                <option value="45">۴۵ دقیقه</option>
                <option value="60">۶۰ دقیقه</option>
              </select>
            </div>
          </div>

          <div className="visit-settings-field">
            <label htmlFor="interval">فاصله بین نوبت‌ها</label>
            <div className="visit-settings-input-icon">
              <FiClock />
              <select
                id="interval"
                name="interval"
                value={formData.interval}
                onChange={handleChange}
              >
                <option value="0">بدون فاصله</option>
                <option value="5">۵ دقیقه</option>
                <option value="10">۱۰ دقیقه</option>
                <option value="15">۱۵ دقیقه</option>
                <option value="20">۲۰ دقیقه</option>
              </select>
            </div>
          </div>

          <div className="visit-settings-field full-width">
            <label className="new-patient-toggle">
              <span>
                <strong>پذیرش بیمار جدید</strong>
                <small>در صورت فعال بودن، بیماران جدید نیز می‌توانند نوبت رزرو کنند.</small>
              </span>

              <input
                type="checkbox"
                checked={formData.acceptsNewPatients}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    acceptsNewPatients: e.target.checked,
                  }));
                  setMessage("");
                }}
              />
            </label>
          </div>

          <div className="visit-settings-field full-width">
            <label htmlFor="description">توضیحات و شرایط ویزیت</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="شرایط یا توضیحات لازم برای بیماران را بنویسید..."
            />
          </div>
        </div>

        {message && <p className="visit-settings-message">{message}</p>}

        <div className="visit-settings-actions">
          <Button theme="primary" type="submit">
            ذخیره تنظیمات
          </Button>
        </div>
      </form>
    </section>
  );
}
