
import Link from "next/link";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";

import "./AppointmentCTA.css";

export default function AppointmentCTA() {
  return (
    <section className="appointment-cta">
      <div className="appointment-cta-container">

        <div className="appointment-cta-content">
          <div className="appointment-cta-icon">
            <FiCalendar size={28} />
          </div>

          <div className="appointment-cta-text">
            <h2>سلامتی‌ات رو به تعویق ننداز!</h2>
            <p>
              پزشک موردنظرت رو پیدا کن و همین حالا
              نوبت ویزیتت رو ثبت کن.
            </p>
          </div>
        </div>

        <Link href="/doctors" className="appointment-cta-button">
          جستجوی پزشکان
          <FiArrowLeft size={18} />
        </Link>

      </div>
    </section>
  );
}
