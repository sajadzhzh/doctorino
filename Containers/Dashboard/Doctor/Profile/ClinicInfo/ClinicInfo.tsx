
"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import {
  FiMapPin,
  FiPhone,
  FiHome,
  FiLayers,
} from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./ClinicInfo.css";

interface ClinicInfoData {
  clinicName: string;
  province: string;
  city: string;
  address: string;
  phone: string;
  floor: string;
  unit: string;
  description: string;
}

const initialData: ClinicInfoData = {
  clinicName: "مطب دکتر محمد احمدی",
  province: "تهران",
  city: "تهران",
  address: "تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۵",
  phone: "02188776655",
  floor: "دوم",
  unit: "۴",
  description: "لطفاً هنگام مراجعه، کارت شناسایی همراه داشته باشید.",
};

export default function ClinicInfo() {
  const [formData, setFormData] = useState(initialData);
  const [message, setMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
    setMessage("اطلاعات مطب در حال حاضر فقط در پیش‌نمایش قابل ویرایش هستند.");
  };

  return (
    <section className="doctor-clinic-info">
      <header className="clinic-info-header">
        <div>
          <h2>اطلاعات مطب</h2>
          <p>مشخصات محل فعالیت و اطلاعات مراجعه بیماران را وارد کنید.</p>
        </div>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="clinic-info-fields">
          <div className="clinic-info-field full-width">
            <label htmlFor="clinicName">نام مطب یا مرکز درمانی</label>
            <div className="clinic-info-input-icon">
              <FiHome />
              <input
                id="clinicName"
                name="clinicName"
                value={formData.clinicName}
                onChange={handleChange}
                placeholder="نام مطب یا مرکز درمانی"
              />
            </div>
          </div>

          <div className="clinic-info-field">
            <label htmlFor="province">استان</label>
            <input
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
              placeholder="استان"
            />
          </div>

          <div className="clinic-info-field">
            <label htmlFor="city">شهر</label>
            <input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="شهر"
            />
          </div>

          <div className="clinic-info-field full-width">
            <label htmlFor="address">آدرس کامل مطب</label>
            <div className="clinic-info-input-icon textarea-icon">
              <FiMapPin />
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="آدرس دقیق مطب را وارد کنید"
                rows={3}
              />
            </div>
          </div>

          <div className="clinic-info-field">
            <label htmlFor="phone">شماره تلفن مطب</label>
            <div className="clinic-info-input-icon">
              <FiPhone />
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="شماره تلفن مطب"
                dir="ltr"
              />
            </div>
          </div>

          <div className="clinic-info-field">
            <label htmlFor="floor">طبقه (اختیاری)</label>
            <div className="clinic-info-input-icon">
              <FiLayers />
              <input
                id="floor"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                placeholder="مثلاً دوم"
              />
            </div>
          </div>

          <div className="clinic-info-field">
            <label htmlFor="unit">شماره واحد (اختیاری)</label>
            <input
              id="unit"
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              placeholder="شماره واحد"
            />
          </div>

          <div className="clinic-info-field full-width">
            <label htmlFor="description">راهنمای مراجعه و توضیحات</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="توضیحات لازم برای مراجعه بیماران..."
              rows={4}
            />
          </div>
        </div>

        {message && <p className="clinic-info-message">{message}</p>}

        <div className="clinic-info-actions">
          <Button theme="primary" type="submit">
            ذخیره تغییرات
          </Button>
        </div>
      </form>
    </section>
  );
}
