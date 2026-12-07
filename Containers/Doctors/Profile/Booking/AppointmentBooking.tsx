"use client";

import { useState } from "react";
import { FiCalendar, FiClock, FiCheckCircle } from "react-icons/fi";

import "./AppointmentBooking.css";
import Button from "@/Components/Button/Button";
import { useRouter } from "next/navigation";

interface AppointmentBookingProps {
  doctorName: string;
  visitPrice: number;
}

const availableDates = [
  { id: 1, day: "شنبه", date: "۱۸", month: "آذر" },
  { id: 2, day: "یکشنبه", date: "۱۹", month: "آذر" },
  { id: 3, day: "دوشنبه", date: "۲۰", month: "آذر" },
  { id: 4, day: "سه‌شنبه", date: "۲۱", month: "آذر" },
  { id: 5, day: "چهارشنبه", date: "۲۲", month: "آذر" },
];

const availableTimes = [
  "۰۹:۰۰",
  "۰۹:۳۰",
  "۱۰:۰۰",
  "۱۰:۳۰",
  "۱۱:۰۰",
  "۱۱:۳۰",
  "۱۲:۰۰",
  "۱۲:۳۰",
  "۱۵:۰۰",
  "۱۵:۳۰",
  "۱۶:۰۰",
  "۱۶:۳۰",
];

export default function AppointmentBooking({
  doctorName,
  visitPrice,
}: AppointmentBookingProps) {
  const [selectedDate, setSelectedDate] = useState(1);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const currentDate = availableDates.find((date) => date.id === selectedDate);

  const router = useRouter();

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) return;

    const params = new URLSearchParams({
      doctor: doctorName,
      date: `${currentDate?.day} ${currentDate?.date} ${currentDate?.month}`,
      time: selectedTime,
      price: String(visitPrice),
    });

    router.push(`/booking/confirm?${params.toString()}`);
  };

  return (
    <section
      className="appointment-booking"
      id="appointment"
      aria-labelledby="appointment-booking-title"
    >
      <header className="appointment-booking-header">
        <span>رزرو نوبت</span>
        <h2 id="appointment-booking-title">زمان مناسب خودت رو انتخاب کن</h2>
        <p>تاریخ و ساعت مراجعه به {doctorName} رو مشخص کن.</p>
      </header>

      <section className="appointment-date-section">
        <h3>
          <FiCalendar />
          انتخاب تاریخ مراجعه
        </h3>

        <div className="appointment-dates">
          {availableDates.map((date) => (
            <button
              type="button"
              key={date.id}
              className={`appointment-date ${
                selectedDate === date.id ? "active" : ""
              }`}
              onClick={() => {
                setSelectedDate(date.id);
                setSelectedTime(null);
              }}
            >
              <span>{date.day}</span>
              <strong>{date.date}</strong>
              <small>{date.month}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="appointment-time-section">
        <h3>
          <FiClock />
          انتخاب ساعت مراجعه
        </h3>

        <div className="appointment-times">
          {availableTimes.map((time) => (
            <button
              type="button"
              key={time}
              className={`appointment-time ${
                selectedTime === time ? "active" : ""
              }`}
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </button>
          ))}
        </div>

        <p className="appointment-time-hint">
          <span />
          ساعت‌های نمایش داده‌شده برای رزرو در دسترس هستند.
        </p>
      </section>

      <section className="appointment-summary">
        <div className="appointment-summary-info">
          <h3>خلاصه نوبت انتخاب‌شده</h3>

          <p>
            <span>پزشک:</span>
            {doctorName}
          </p>

          <p>
            <span>تاریخ:</span>
            {currentDate
              ? `${currentDate.day} ${currentDate.date} ${currentDate.month}`
              : "انتخاب نشده"}
          </p>

          <p>
            <span>ساعت:</span>
            {selectedTime ?? "انتخاب نشده"}
          </p>

          <p>
            <span>هزینه ویزیت:</span>
            {visitPrice.toLocaleString("fa-IR")} تومان
          </p>
        </div>

        <Button
          theme="primary"
          type="button"
          className="appointment-confirm-button"
          disabled={!selectedDate || !selectedTime}
          onClick={handleBooking}
        >
          <FiCheckCircle />
          ادامه و تأیید نوبت
        </Button>
      </section>
    </section>
  );
}
