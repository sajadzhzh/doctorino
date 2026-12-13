
"use client";

import { useState, type FormEvent } from "react";
import { FiBookOpen, FiAward, FiCalendar, FiBriefcase } from "react-icons/fi";
import Button from "@/Components/Button/Button";
import "./MedicalInfo.css";

interface MedicalInfoData {
  specialty: string;
  subSpecialty: string;
  medicalCode: string;
  degree: string;
  university: string;
  graduationYear: string;
  experience: string;
}

const initialData: MedicalInfoData = {
  specialty: "cardiology",
  subSpecialty: "",
  medicalCode: "123456",
  degree: "specialist",
  university: "دانشگاه علوم پزشکی تهران",
  graduationYear: "۱۳۹۵",
  experience: "۱۰",
};

export default function MedicalInfo() {
  const [formData, setFormData] = useState(initialData);
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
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
    setMessage("اطلاعات پزشکی در حال حاضر فقط در پیش‌نمایش قابل ویرایش هستند.");
  };

  return (
    <section className="doctor-medical-info">
      <header className="medical-info-header">
        <div>
          <h2>اطلاعات پزشکی و تخصص</h2>
          <p>مشخصات تحصیلی و حرفه‌ای خود را مدیریت کنید.</p>
        </div>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="medical-info-fields">
          <div className="medical-info-field">
            <label htmlFor="specialty">تخصص اصلی</label>
            <select
              id="specialty"
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
            >
              <option value="general">پزشک عمومی</option>
              <option value="cardiology">قلب و عروق</option>
              <option value="dermatology">پوست و مو</option>
              <option value="neurology">مغز و اعصاب</option>
              <option value="orthopedics">ارتوپدی</option>
              <option value="ophthalmology">چشم‌پزشکی</option>
              <option value="pediatrics">کودکان</option>
              <option value="psychiatry">روان‌پزشکی</option>
              <option value="dentistry">دندان‌پزشکی</option>
              <option value="other">سایر</option>
            </select>
          </div>

          <div className="medical-info-field">
            <label htmlFor="subSpecialty">تخصص فرعی (اختیاری)</label>
            <input
              id="subSpecialty"
              name="subSpecialty"
              value={formData.subSpecialty}
              onChange={handleChange}
              placeholder="مثلاً اینترونشنال کاردیولوژی"
            />
          </div>

          <div className="medical-info-field">
            <label htmlFor="medicalCode">شماره نظام پزشکی</label>
            <div className="medical-info-input-icon">
              <FiAward />
              <input
                id="medicalCode"
                name="medicalCode"
                value={formData.medicalCode}
                onChange={handleChange}
                placeholder="شماره نظام پزشکی"
                dir="ltr"
              />
            </div>
          </div>

          <div className="medical-info-field">
            <label htmlFor="degree">مدرک تحصیلی</label>
            <div className="medical-info-input-icon">
              <FiBookOpen />
              <select
                id="degree"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
              >
                <option value="general">دکترای حرفه‌ای پزشکی</option>
                <option value="specialist">تخصص</option>
                <option value="subspecialist">فوق تخصص</option>
                <option value="phd">دکتری تخصصی (PhD)</option>
              </select>
            </div>
          </div>

          <div className="medical-info-field">
            <label htmlFor="university">دانشگاه محل تحصیل</label>
            <input
              id="university"
              name="university"
              value={formData.university}
              onChange={handleChange}
              placeholder="نام دانشگاه"
            />
          </div>

          <div className="medical-info-field">
            <label htmlFor="graduationYear">سال فارغ‌التحصیلی</label>
            <div className="medical-info-input-icon">
              <FiCalendar />
              <input
                id="graduationYear"
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleChange}
                placeholder="مثلاً ۱۳۹۵"
                dir="ltr"
              />
            </div>
          </div>

          <div className="medical-info-field">
            <label htmlFor="experience">سابقه فعالیت پزشکی (سال)</label>
            <div className="medical-info-input-icon">
              <FiBriefcase />
              <input
                id="experience"
                name="experience"
                type="number"
                min="0"
                value={formData.experience}
                onChange={handleChange}
                placeholder="تعداد سال"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {message && <p className="medical-info-message">{message}</p>}

        <div className="medical-info-actions">
          <Button theme="primary" type="submit">
            ذخیره تغییرات
          </Button>
        </div>
      </form>
    </section>
  );
}

