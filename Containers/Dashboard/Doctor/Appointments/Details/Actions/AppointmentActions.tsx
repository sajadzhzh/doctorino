
"use client";

import { useState } from "react";
import { FiCheck, FiX, FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import Button from "@/Components/Button/Button";


import "./AppointmentActions.css";
import { DoctorAppointmentStatus } from "@/Components/DoctorAppointmentCard/AppointmentCard";

interface AppointmentActionsProps {
  status: DoctorAppointmentStatus;
}

export default function AppointmentActions({
  status,
}: AppointmentActionsProps) {
  const [confirmation, setConfirmation] = useState<
    "confirm" | "reject" | "complete" | null
  >(null);

  const actionLabels = {
    confirm: "تأیید نوبت",
    reject: "رد نوبت",
    complete: "تکمیل نوبت",
  };

  const handleAction = () => {
    // فعلاً فقط تعامل نمایشی است.
    setConfirmation(null);
  };

  return (
    <section className="doctor-appointment-actions-section">
      <h3>اقدامات نوبت</h3>

      {status === "pending" && (
        <div className="doctor-appointment-action-buttons">
          <Button
            theme="primary"
            onClick={() => setConfirmation("confirm")}
          >
            <FiCheck />
            تأیید نوبت
          </Button>

          <button
            type="button"
            className="reject-appointment-button"
            onClick={() => setConfirmation("reject")}
          >
            <FiX />
            رد نوبت
          </button>
        </div>
      )}

      {status === "confirmed" && (
        <Button
          theme="primary"
          onClick={() => setConfirmation("complete")}
        >
          <FiCheck />
          تکمیل نوبت
        </Button>
      )}

      {(status === "completed" || status === "cancelled") && (
        <p className="doctor-appointment-no-actions">
          برای این نوبت اقدام دیگری وجود ندارد.
        </p>
      )}

      <Link
        href="/dashboard/doctor/appointments"
        className="doctor-appointment-back-link"
      >
        <FiArrowRight />
        بازگشت به فهرست نوبت‌ها
      </Link>

      {confirmation && (
        <div className="appointment-confirmation">
          <p>
            آیا از انجام عملیات «{actionLabels[confirmation]}» مطمئن هستید؟
          </p>

          <div>
            <Button theme="primary" onClick={handleAction}>
              تأیید
            </Button>

            <button
              type="button"
              onClick={() => setConfirmation(null)}
            >
              انصراف
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
