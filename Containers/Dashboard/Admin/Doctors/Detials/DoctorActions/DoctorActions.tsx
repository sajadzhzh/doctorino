
"use client";

import { useState } from "react";
import { FiAlertTriangle, FiLock } from "react-icons/fi";

import Button from "@/Components/Button/Button";
import "./DoctorActions.css";

interface Props {
  status: "active" | "inactive";
  onStatusChange: () => void;
}

export default function DoctorActions({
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
      <section className="admin-doctor-actions">
        <div className="admin-doctor-actions-info">
          <div className="admin-doctor-actions-icon">
            <FiLock />
          </div>

          <div>
            <h2>مدیریت وضعیت حساب پزشک</h2>
            <p>
              {isActive
                ? "این پزشک در حال حاضر فعال است و می‌تواند خدمات خود را ارائه دهد."
                : "این حساب غیرفعال است و دسترسی پزشک به خدمات محدود شده است."}
            </p>
          </div>
        </div>

        <Button
          theme={isActive ? "glass" : "primary"}
          onClick={() => setShowConfirm(true)}
          className={isActive ? "admin-doctor-deactivate-button" : ""}
        >
          {isActive ? "غیرفعال کردن پزشک" : "فعال کردن پزشک"}
        </Button>
      </section>

      {showConfirm && (
        <div
          className="admin-doctor-modal-overlay"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="admin-doctor-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-doctor-modal-icon">
              <FiAlertTriangle />
            </div>

            <h3>
              {isActive
                ? "غیرفعال کردن حساب پزشک؟"
                : "فعال کردن حساب پزشک؟"}
            </h3>

            <p>
              {isActive
                ? "با غیرفعال کردن حساب، پزشک دیگر امکان ارائه خدمات را نخواهد داشت."
                : "با فعال کردن حساب، دسترسی پزشک دوباره برقرار خواهد شد."}
            </p>

            <div className="admin-doctor-modal-buttons">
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
