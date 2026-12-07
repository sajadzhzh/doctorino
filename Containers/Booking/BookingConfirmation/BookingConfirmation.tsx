"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUser,
  FiCreditCard,
} from "react-icons/fi";

import "./BookingConfirmation.css";
import PatientForm, { PatientFormData } from "../Patient Form/PatientForm";

function BookingConfirmationContent() {
  const searchParams = useSearchParams();

  const doctor = searchParams.get("doctor") ?? "پزشک انتخاب‌شده";
  const date = searchParams.get("date") ?? "—";
  const time = searchParams.get("time") ?? "—";
  const price = Number(searchParams.get("price")) || 0;

  const handlePatientSubmit = (data: PatientFormData) => {
    console.log("Patient information:", data);
  };

  return (
    <section className="booking-confirmation">
      <header className="booking-confirmation-header">
        <span>تکمیل رزرو</span>
        <h1>تأیید اطلاعات نوبت</h1>
        <p>اطلاعات نوبتت رو بررسی کن و مشخصات خودت رو وارد کن.</p>
      </header>

      <section className="booking-summary">
        <h2>خلاصه نوبت انتخاب‌شده</h2>

        <div className="booking-summary-doctor">
          <div className="booking-doctor-avatar">
            <FiUser />
          </div>

          <div>
            <h3>{doctor}</h3>
            <p>پزشک انتخاب‌شده در دکترینو</p>
          </div>
        </div>

        <div className="booking-summary-details">
          <p>
            <FiCalendar />
            <span>تاریخ مراجعه:</span>
            <strong>{date}</strong>
          </p>

          <p>
            <FiClock />
            <span>ساعت مراجعه:</span>
            <strong>{time}</strong>
          </p>

          <p>
            <FiMapPin />
            <span>محل مراجعه:</span>
            <strong>مطب پزشک</strong>
          </p>

          <p>
            <FiCreditCard />
            <span>هزینه ویزیت:</span>
            <strong>{price.toLocaleString("fa-IR")} تومان</strong>
          </p>
        </div>
      </section>

      <section className="booking-patient">
        <h2>اطلاعات مراجعه‌کننده</h2>
        <p>مشخصات فردی که قرار است به پزشک مراجعه کند.</p>

        <PatientForm onSubmit={handlePatientSubmit} />
      </section>
    </section>
  );
}

export default function BookingConfirmation() {
  return (
    <Suspense fallback={<p>در حال بارگذاری اطلاعات نوبت...</p>}>
      <BookingConfirmationContent />
    </Suspense>
  );
}
