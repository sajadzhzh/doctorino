
import {
  FiUser,
  FiCalendar,
  FiClock,
  FiHash,
} from "react-icons/fi";

import "./PatientOverview.css";

interface PatientOverviewProps {
  patient: {
    age: number;
    gender: string;
    nationalCode: string;
    firstVisit: string;
    lastVisit: string;
    visitsCount: number;
  };
}

export default function PatientOverview({
  patient,
}: PatientOverviewProps) {
  return (
    <section className="patient-overview">
      <h2>اطلاعات و خلاصه پرونده</h2>

      <div className="patient-overview-grid">
        <article className="patient-overview-item">
          <span className="patient-overview-icon blue">
            <FiUser />
          </span>
          <div>
            <span>جنسیت</span>
            <strong>{patient.gender}</strong>
          </div>
        </article>

        <article className="patient-overview-item">
          <span className="patient-overview-icon purple">
            <FiCalendar />
          </span>
          <div>
            <span>سن</span>
            <strong>{patient.age} سال</strong>
          </div>
        </article>

        <article className="patient-overview-item">
          <span className="patient-overview-icon orange">
            <FiHash />
          </span>
          <div>
            <span>کد ملی</span>
            <strong>{patient.nationalCode}</strong>
          </div>
        </article>

        <article className="patient-overview-item">
          <span className="patient-overview-icon green">
            <FiClock />
          </span>
          <div>
            <span>تعداد مراجعات</span>
            <strong>{patient.visitsCount} بار</strong>
          </div>
        </article>

        <article className="patient-overview-item">
          <span className="patient-overview-icon blue">
            <FiCalendar />
          </span>
          <div>
            <span>اولین مراجعه</span>
            <strong>{patient.firstVisit}</strong>
          </div>
        </article>

        <article className="patient-overview-item">
          <span className="patient-overview-icon green">
            <FiCalendar />
          </span>
          <div>
            <span>آخرین مراجعه</span>
            <strong>{patient.lastVisit}</strong>
          </div>
        </article>
      </div>
    </section>
  );
}
