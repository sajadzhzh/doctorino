
import {
  FiUser,
  FiPhone,
  FiCreditCard,
  FiFileText,
} from "react-icons/fi";

import "./PatientInfo.css";

export interface PatientData {
  fullName: string;
  phone: string;
  nationalCode: string;
  description: string;
}

interface PatientInfoProps {
  patient: PatientData;
}

export default function PatientInfo({
  patient,
}: PatientInfoProps) {
  return (
    <section className="doctor-patient-info">
      <header>
        <div>
          <h3>اطلاعات بیمار</h3>
          <p>مشخصات فردی مراجعه‌کننده</p>
        </div>
      </header>

      <div className="doctor-patient-info-grid">
        <div className="doctor-patient-info-item">
          <FiUser />
          <div>
            <span>نام و نام خانوادگی</span>
            <strong>{patient.fullName}</strong>
          </div>
        </div>

        <div className="doctor-patient-info-item">
          <FiPhone />
          <div>
            <span>شماره تماس</span>
            <strong dir="ltr">{patient.phone}</strong>
          </div>
        </div>

        <div className="doctor-patient-info-item">
          <FiCreditCard />
          <div>
            <span>کد ملی</span>
            <strong>{patient.nationalCode}</strong>
          </div>
        </div>
      </div>

      <div className="doctor-patient-description">
        <div>
          <FiFileText />
          <span>توضیحات بیمار</span>
        </div>

        <p>
          {patient.description || "توضیحاتی توسط بیمار ثبت نشده است."}
        </p>
      </div>
    </section>
  );
}
