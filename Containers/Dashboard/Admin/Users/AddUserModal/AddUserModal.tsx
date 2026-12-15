
"use client";

import { useState } from "react";
import { FiX, FiUserPlus } from "react-icons/fi";
import Button from "@/Components/Button/Button";
import "./AddUserModal.css";

export type NewUserRole = "patient" | "doctor" | "admin";

export interface NewUserData {
  fullName: string;
  phone: string;
  email: string;
  nationalCode: string;
  role: NewUserRole;
}

interface AddUserModalProps {
  onClose: () => void;
  onAdd: (user: NewUserData) => void;
}

export default function AddUserModal({
  onClose,
  onAdd,
}: AddUserModalProps) {
  const [formData, setFormData] = useState<NewUserData>({
    fullName: "",
    phone: "",
    email: "",
    nationalCode: "",
    role: "patient",
  });

  const handleChange = (
    field: keyof NewUserData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onAdd(formData);
    onClose();
  };

  return (
    <div
      className="add-user-overlay"
      onClick={onClose}
    >
      <section
        className="add-user-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-user-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="add-user-modal-header">
          <div className="add-user-modal-title">
            <span className="add-user-modal-icon">
              <FiUserPlus />
            </span>

            <div>
              <h2 id="add-user-title">افزودن کاربر جدید</h2>
              <p>اطلاعات حساب کاربری جدید را وارد کنید.</p>
            </div>
          </div>

          <button
            type="button"
            className="add-user-close"
            onClick={onClose}
            aria-label="بستن"
          >
            <FiX />
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="add-user-form">
            <div className="add-user-field">
              <label htmlFor="user-fullName">
                نام و نام خانوادگی
              </label>
              <input
                id="user-fullName"
                type="text"
                placeholder="مثلاً سجاد ژیانجو"
                value={formData.fullName}
                onChange={(e) =>
                  handleChange("fullName", e.target.value)
                }
                required
              />
            </div>

            <div className="add-user-field">
              <label htmlFor="user-phone">شماره موبایل</label>
              <input
                id="user-phone"
                type="tel"
                placeholder="09xxxxxxxxx"
                value={formData.phone}
                onChange={(e) =>
                  handleChange("phone", e.target.value)
                }
                required
              />
            </div>

            <div className="add-user-field">
              <label htmlFor="user-email">ایمیل</label>
              <input
                id="user-email"
                type="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                required
              />
            </div>

            <div className="add-user-field">
              <label htmlFor="user-nationalCode">کد ملی</label>
              <input
                id="user-nationalCode"
                type="text"
                inputMode="numeric"
                maxLength={10}
                placeholder="کد ملی ۱۰ رقمی"
                value={formData.nationalCode}
                onChange={(e) =>
                  handleChange(
                    "nationalCode",
                    e.target.value.replace(/\D/g, "")
                  )
                }
                required
              />
            </div>

            <div className="add-user-field add-user-role-field">
              <label htmlFor="user-role">نقش کاربر</label>
              <select
                id="user-role"
                value={formData.role}
                onChange={(e) =>
                  handleChange("role", e.target.value)
                }
              >
                <option value="patient">بیمار</option>
                <option value="doctor">پزشک</option>
                <option value="admin">مدیر</option>
              </select>
            </div>
          </div>

          <footer className="add-user-modal-actions">
            <button
              type="button"
              className="add-user-cancel"
              onClick={onClose}
            >
              انصراف
            </button>

            <Button type="submit" theme="primary" className="flex gap-1">
              <FiUserPlus />
              افزودن کاربر
            </Button>
          </footer>
        </form>
      </section>
    </div>
  );
}
