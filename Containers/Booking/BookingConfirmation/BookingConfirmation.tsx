
"use client";

import { Suspense, FormEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiArrowLeft,
} from "react-icons/fi";
import Button from "@/Components/Button/Button";

import "./BookingConfirmation.css";
import PatientForm from "../Patient Form/PatientForm";
import BookingSubmit from "../Submit/BookingSubmit";

function BookingConfirmationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const doctor = searchParams.get("doctor") ?? "پزشک انتخاب‌شده";
  const date = searchParams.get("date") ?? "—";
  const time = searchParams.get("time") ?? "—";
  const price = Number(searchParams.get("price")) || 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const bookingData = {
      doctor,
      date,
      time,
      price,
      fullName: formData.get("fullName"),
      phone: formData.get("phone"),
      nationalCode: formData.get("nationalCode"),
      description: formData.get("description"),
    };

    console.log("Booking Data:", bookingData);

    // در مرحله بعد، اطلاعات را به API ارسال می‌کنیم.
  };

  return (
    <main className="booking-confirmation">
      <div className="booking-confirmation-container">

        <header className="booking-confirmation-header">
          <span>تکمیل رزرو نوبت</span>
          <h1>تأیید و ثبت نهایی نوبت</h1>
          <p>
            اطلاعات نوبت و مشخصات مراجعه‌کننده رو بررسی و تکمیل کن.
          </p>
        </header>

        <form
          className="booking-confirmation-form"
          onSubmit={handleSubmit}
        >
          <section className="booking-summary">
            <header className="booking-summary-header">
              <h2>خلاصه نوبت انتخاب‌شده</h2>
            </header>

            <div className="booking-summary-details">
              <div className="booking-summary-item">
                <FiUser />
                <div>
                  <span>پزشک</span>
                  <strong>{doctor}</strong>
                </div>
              </div>

              <div className="booking-summary-item">
                <FiCalendar />
                <div>
                  <span>تاریخ مراجعه</span>
                  <strong>{date}</strong>
                </div>
              </div>

              <div className="booking-summary-item">
                <FiClock />
                <div>
                  <span>ساعت مراجعه</span>
                  <strong>{time}</strong>
                </div>
              </div>
            </div>
          </section>

          <PatientForm />

          <BookingSubmit visitPrice={price} />

          <div className="booking-confirmation-actions">
            <Button theme="primary" type="submit" className="booking-confirmation-button" onClick={()=>router.push("/booking/success")}>
              ثبت نهایی نوبت
              <FiArrowLeft />
            </Button>
          </div>
        </form>

      </div>
    </main>
  );
}

export default function BookingConfirmation() {
  return (
    <Suspense fallback={<p>در حال بارگذاری اطلاعات نوبت...</p>}>
      <BookingConfirmationContent />
    </Suspense>
  );
}
