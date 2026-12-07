
"use client";

import { FormEvent } from "react";
import Button from "@/Components/Button/Button";
import "./PatientForm.css";

export interface PatientFormData {
  fullName: string;
  phone: string;
  nationalCode: string;
  description: string;
}

interface PatientFormProps {
  onSubmit: (data: PatientFormData) => void;
}

export default function PatientForm({ onSubmit }: PatientFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    onSubmit({
      fullName: String(formData.get("fullName") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      nationalCode: String(formData.get("nationalCode") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
    });
  };

  return (
    <section className="patient-form-section">

      <form className="patient-form" onSubmit={handleSubmit}>
        <div className="patient-form-grid">
          <label className="patient-form-field">
            <span>نام و نام خانوادگی</span>
            <input
              type="text"
              name="fullName"
              placeholder="مثلاً سجاد ژیانجو"
              minLength={3}
              maxLength={100}
              autoComplete="name"
              required
            />
          </label>

          <label className="patient-form-field">
            <span>شماره موبایل</span>
            <input
              type="tel"
              name="phone"
              placeholder="09123456789"
              pattern="09[0-9]{9}"
              maxLength={11}
              autoComplete="tel"
              inputMode="numeric"
              dir="ltr"
              required
            />
          </label>

          <label className="patient-form-field">
            <span>کد ملی</span>
            <input
              type="text"
              name="nationalCode"
              placeholder="کد ملی ۱۰ رقمی"
              pattern="[0-9]{10}"
              maxLength={10}
              inputMode="numeric"
              dir="ltr"
              required
            />
          </label>

          <label className="patient-form-field patient-form-full">
            <span>توضیحات (اختیاری)</span>
            <textarea
              name="description"
              rows={4}
              maxLength={1000}
              placeholder="اگر نکته‌ای درباره مراجعه داری، اینجا بنویس..."
            />
          </label>
        </div>

        <div className="patient-form-footer">
          <p>
            اطلاعات واردشده برای هماهنگی نوبت در اختیار مطب قرار می‌گیرد.
          </p>

          <Button
            theme="primary"
            type="submit"
            className="patient-form-submit"
          >
            ثبت و ادامه
          </Button>
        </div>
      </form>
    </section>
  );
}
