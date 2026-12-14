
"use client";

import { useState } from "react";
import { FiCheck, FiX, FiAlertCircle } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./RequestActions.css";

interface RequestActionsProps {
  status: "pending" | "approved" | "rejected";
}

export default function RequestActions({ status }: RequestActionsProps) {
  const [dialog, setDialog] = useState<"approve" | "reject" | null>(null);
  const [message, setMessage] = useState("");

  const handleAction = () => {
    if (!dialog) return;

    setMessage(
      dialog === "approve"
        ? "درخواست پزشک در نسخه نمایشی تأیید شد."
        : "درخواست پزشک در نسخه نمایشی رد شد.",
    );

    setDialog(null);
  };

  if (status !== "pending") {
    return (
      <div className="admin-request-final-status">
        {status === "approved"
          ? "این درخواست قبلاً تأیید شده است."
          : "این درخواست قبلاً رد شده است."}
      </div>
    );
  }

  return (
    <section className="admin-request-actions">
      <div className="admin-request-actions-info">
        <FiAlertCircle />
        <p>پس از بررسی اطلاعات، درباره درخواست تصمیم بگیر.</p>
      </div>

      <div className="admin-request-actions-buttons">
        <Button
          theme="primary"
          onClick={() => setDialog("approve")}
        >
          <FiCheck />
          تأیید درخواست
        </Button>

        <button
          type="button"
          className="admin-request-reject-button"
          onClick={() => setDialog("reject")}
        >
          <FiX />
          رد درخواست
        </button>
      </div>

      {message && (
        <p className="admin-request-action-message">{message}</p>
      )}

      {dialog && (
        <div className="admin-request-dialog-overlay">
          <div
            className="admin-request-dialog"
            role="dialog"
            aria-modal="true"
          >
            <h3>
              {dialog === "approve"
                ? "تأیید درخواست پزشک"
                : "رد درخواست پزشک"}
            </h3>

            <p>
              {dialog === "approve"
                ? "آیا از تأیید این درخواست اطمینان داری؟"
                : "آیا از رد این درخواست اطمینان داری؟"}
            </p>

            <div className="admin-request-dialog-actions">
              <button
                type="button"
                onClick={() => setDialog(null)}
              >
                انصراف
              </button>

              <Button theme="primary" onClick={handleAction}>
                تأیید
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
