
import { FiUser, FiPhone, FiCreditCard, FiFileText } from "react-icons/fi";
import "./PatientInfo.css";

interface PatientInfoProps {
  patient: {
    name: string;
    phone: string;
    nationalCode: string;
    description: string;
  };
}

export default function PatientInfo({ patient }: PatientInfoProps) {
  return (
    <section className="patient-info-card">
      <header className="patient-info-header">
        <h2>اطلاعات بیمار</h2>
      </header>

      <div className="patient-info-grid">
        <div className="patient-info-item">
          <span className="patient-info-icon">
            <FiUser />
          </span>
          <div>
            <span>نام و نام خانوادگی</span>
            <strong>{patient.name}</strong>
          </div>
        </div>

        <div className="patient-info-item">
          <span className="patient-info-icon">
            <FiPhone />
          </span>
          <div>
            <span>شماره تماس</span>
            <strong dir="ltr">{patient.phone}</strong>
          </div>
        </div>

        <div className="patient-info-item">
          <span className="patient-info-icon">
            <FiCreditCard />
          </span>
          <div>
            <span>کد ملی</span>
            <strong>{patient.nationalCode}</strong>
          </div>
        </div>
      </div>

      <div className="patient-info-description">
        <div className="patient-info-description-title">
          <FiFileText />
          <span>توضیحات هنگام رزرو</span>
        </div>

        <p>
          {patient.description || "توضیحاتی برای این نوبت ثبت نشده است."}
        </p>
      </div>
    </section>
  );
}
