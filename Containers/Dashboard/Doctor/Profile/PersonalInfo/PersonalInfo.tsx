
"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { FiUser, FiCamera, FiMail, FiPhone, FiCreditCard, FiCalendar } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./PersonalInfo.css";

interface PersonalInfoData {
  firstName: string;
  lastName: string;
  phone: string;
  nationalCode: string;
  birthDate: string;
  gender: string;
  email: string;
}

const initialData: PersonalInfoData = {
  firstName: "محمد",
  lastName: "احمدی",
  phone: "09123456789",
  nationalCode: "1234567890",
  birthDate: "1988-05-15",
  gender: "male",
  email: "doctor@example.com",
};

export default function PersonalInfo() {
  const [formData, setFormData] = useState(initialData);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    return () => {
      if (profileImage) URL.revokeObjectURL(profileImage);
    };
  }, [profileImage]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
    setMessage("");

    e.target.value = "";
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("اطلاعات در حال حاضر فقط در پیش‌نمایش قابل ویرایش هستند.");
  };

  return (
    <section className="doctor-personal-info">
      <header className="personal-info-header">
        <div>
          <h2>اطلاعات شخصی</h2>
          <p>اطلاعات هویتی و راه‌های ارتباطی خود را مدیریت کنید.</p>
        </div>
      </header>

      <form className="personal-info-form" onSubmit={handleSubmit}>
        <div className="profile-image-section">
          <div className="profile-image-wrapper">
            {profileImage ? (
              <img src={profileImage} alt="تصویر پروفایل پزشک" />
            ) : (
              <FiUser />
            )}
          </div>

          <div className="profile-image-content">
            <h3>تصویر پروفایل</h3>
            <p>تصویر شما در صفحه پروفایل پزشک نمایش داده می‌شود.</p>

            <label htmlFor="doctor-profile-image" className="profile-image-upload">
              <FiCamera />
              تغییر تصویر
            </label>

            <input
              id="doctor-profile-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
          </div>
        </div>

        <div className="personal-info-divider" />

        <div className="personal-info-fields">
          <div className="personal-info-field">
            <label htmlFor="firstName">نام</label>
            <input
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="نام خود را وارد کنید"
            />
          </div>

          <div className="personal-info-field">
            <label htmlFor="lastName">نام خانوادگی</label>
            <input
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="نام خانوادگی خود را وارد کنید"
            />
          </div>

          <div className="personal-info-field">
            <label htmlFor="phone">شماره موبایل</label>
            <div className="personal-info-input-icon">
              <FiPhone />
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="شماره موبایل"
                dir="ltr"
              />
            </div>
          </div>

          <div className="personal-info-field">
            <label htmlFor="nationalCode">کد ملی</label>
            <div className="personal-info-input-icon">
              <FiCreditCard />
              <input
                id="nationalCode"
                name="nationalCode"
                value={formData.nationalCode}
                onChange={handleChange}
                placeholder="کد ملی"
                maxLength={10}
                dir="ltr"
              />
            </div>
          </div>

          <div className="personal-info-field">
            <label htmlFor="birthDate">تاریخ تولد</label>
            <div className="personal-info-input-icon">
              <FiCalendar />
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="personal-info-field">
            <label htmlFor="gender">جنسیت</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="male">مرد</option>
              <option value="female">زن</option>
            </select>
          </div>

          <div className="personal-info-field full-width">
            <label htmlFor="email">آدرس ایمیل</label>
            <div className="personal-info-input-icon">
              <FiMail />
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {message && <p className="personal-info-message">{message}</p>}

        <div className="personal-info-actions">
          <Button theme="primary" type="submit">
            ذخیره تغییرات
          </Button>
        </div>
      </form>
    </section>
  );
}
