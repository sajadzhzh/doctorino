
"use client";

import { useState } from "react";
import Link from "next/link";
import { FiXCircle, FiArrowRight, FiMessageSquare } from "react-icons/fi";
import "./AppointmentActions.css";
import { AppointmentDetailsStatus } from "../Header/AppointmentDetailsHeader";
import Button from "@/Components/Button/Button";

interface AppointmentActionsProps {
  status: AppointmentDetailsStatus;
  appointmentId: number;
}

export default function AppointmentActions({
  status,
  appointmentId,
}: AppointmentActionsProps) {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const canCancel = status === "upcoming" || status === "pending";

  const handleCancel = () => {
    // فعلاً فقط نمایش تأیید لغو؛ مدیریت داده‌ها را بعداً در Container انجام می‌دهیم.
    setShowCancelConfirm(false);
  };

  return (
    <section className="appointment-actions">
      <div className="appointment-actions-main">
        {canCancel && (
          <button
            type="button"
            className="appointment-cancel-button"
            onClick={() => setShowCancelConfirm(true)}
          >
            <FiXCircle />
            لغو نوبت
          </button>
        )}

        {status === "completed" && (
          <Button
            theme="primary"
            onClick={() => {
              // مسیر ثبت نظر را در مرحله طراحی نظرات متصل می‌کنیم.
            }}
          >
            <FiMessageSquare />
            ثبت نظر درباره پزشک
          </Button>
        )}

        <Link
          href="/dashboard/appointments"
          className="appointment-back-link"
        >
          <FiArrowRight />
          بازگشت به نوبت‌ها
        </Link>
      </div>

      {showCancelConfirm && (
        <div className="appointment-cancel-confirm">
          <div>
            <strong>از لغو این نوبت مطمئن هستید؟</strong>
            <p>پس از لغو، وضعیت نوبت شما تغییر خواهد کرد.</p>
          </div>

          <div className="appointment-cancel-confirm-actions">
            <button
              type="button"
              onClick={() => setShowCancelConfirm(false)}
            >
              انصراف
            </button>

            <button type="button" onClick={handleCancel}>
              بله، لغو شود
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
