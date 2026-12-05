
import {
  FiBookOpen,
  FiBriefcase,
  FiAward,
  FiCheckCircle,
} from "react-icons/fi";

import "./DoctorAbout.css";

export interface DoctorAboutData {
  description: string;
  education: string[];
  experiences: string[];
  certificates: string[];
}

interface DoctorAboutProps {
  about: DoctorAboutData;
}

export default function DoctorAbout({ about }: DoctorAboutProps) {
  return (
    <section className="doctor-about-section">
      <div className="doctor-about-container">

        <header className="doctor-about-heading">
          <h2>درباره پزشک</h2>
        </header>

        <article className="doctor-about-card">
          <div className="doctor-about-description">
            <h3>معرفی پزشک</h3>
            <p>{about.description}</p>
          </div>

          <div className="doctor-about-grid">

            <section className="doctor-about-item">
              <h3>
                <FiBookOpen />
                سوابق تحصیلی
              </h3>

              <ul>
                {about.education.map((item, index) => (
                  <li key={index}>
                    <FiCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="doctor-about-item">
              <h3>
                <FiBriefcase />
                سوابق کاری
              </h3>

              <ul>
                {about.experiences.map((item, index) => (
                  <li key={index}>
                    <FiCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="doctor-about-item doctor-certificates">
              <h3>
                <FiAward />
                مدارک و گواهینامه‌ها
              </h3>

              <ul>
                {about.certificates.map((item, index) => (
                  <li key={index}>
                    <FiCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

          </div>
        </article>
      </div>
    </section>
  );
}
