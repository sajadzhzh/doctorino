
"use client";

import { useState } from "react";
import { FiAlertTriangle, FiCheckCircle, FiLock } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./UserActions.css";

interface Props {
  status: "active" | "inactive";
  onStatusChange: () => void;
}

export default function UserActions({
  status,
  onStatusChange,
}: Props) {
  const [showConfirm, setShowConfirm] = useState(false);

  const isActive = status === "active";

  const handleConfirm = () => {
    onStatusChange();
    setShowConfirm(false);
  };

  return (
    <>
      <section className="user-actions">
        <div className="user-actions-info">
          <div className="user-actions-icon">
            <FiLock />
          </div>

          <div>
            <h2>مدیریت وضعیت حساب</h2>
            <p>
              {isActive
                ? "این حساب در حال حاضر فعال است و کاربر می‌تواند از خدمات سایت استفاده کند."
                : "این حساب غیرفعال است و دسترسی کاربر محدود شده است."}
            </p>
          </div>
        </div>

        <Button
          theme={isActive ? "glass" : "primary"}
          onClick={() => setShowConfirm(true)}
          className={isActive ? "user-deactivate-button" : ""}
        >
          {isActive ? "غیرفعال کردن حساب" : "فعال کردن حساب"}
        </Button>
      </section>

      {showConfirm && (
        <div
          className="user-action-modal-overlay"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="user-action-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="user-action-modal-icon">
              <FiAlertTriangle />
            </div>

            <h3>
              {isActive
                ? "غیرفعال کردن حساب کاربر؟"
                : "فعال کردن حساب کاربر؟"}
            </h3>

            <p>
              {isActive
                ? "با غیرفعال کردن حساب، دسترسی کاربر به خدمات محدود خواهد شد."
                : "با فعال کردن حساب، دسترسی کاربر دوباره برقرار خواهد شد."}
            </p>

            <div className="user-action-modal-buttons">
              <Button theme="primary" onClick={handleConfirm}>
                بله، {isActive ? "غیرفعال شود" : "فعال شود"}
              </Button>

              <Button
                theme="glass"
                onClick={() => setShowConfirm(false)}
              >
                انصراف
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
