
import {
  FiMapPin,
  FiPhone,
  FiClock,
  FiCalendar,
  FiNavigation,
  FiDollarSign,
} from "react-icons/fi";

import "./ClinicInfo.css";

export interface ClinicData {
  name: string;
  address: string;
  phone: string;
  workingHours: string;
  workingDays: string;
  visitPrice: number;
  mapUrl?: string;
}

interface ClinicInfoProps {
  clinic: ClinicData;
}

export default function ClinicInfo({ clinic }: ClinicInfoProps) {
  return (
    <section className="clinic-info-section">
      <div className="clinic-info-container">
        <div className="clinic-info-main">
          <article className="clinic-info-card">
            <h3>{clinic.name}</h3>

            <ul className="clinic-details-list">
              <li>
                <span className="clinic-detail-icon">
                  <FiMapPin />
                </span>

                <div>
                  <strong>آدرس مطب</strong>
                  <p>{clinic.address}</p>
                </div>
              </li>

              <li>
                <span className="clinic-detail-icon">
                  <FiPhone />
                </span>

                <div>
                  <strong>شماره تماس</strong>
                  <a href={`tel:${clinic.phone}`}>
                    {clinic.phone}
                  </a>
                </div>
              </li>

              <li>
                <span className="clinic-detail-icon">
                  <FiCalendar />
                </span>

                <div>
                  <strong>روزهای کاری</strong>
                  <p>{clinic.workingDays}</p>
                </div>
              </li>

              <li>
                <span className="clinic-detail-icon">
                  <FiClock />
                </span>

                <div>
                  <strong>ساعات کاری</strong>
                  <p>{clinic.workingHours}</p>
                </div>
              </li>
            </ul>

            {clinic.mapUrl && (
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clinic-map-link"
              >
                <FiNavigation />
                مشاهده موقعیت روی نقشه
              </a>
            )}
          </article>
        </div>

        <aside className="clinic-price-card">
          <span className="clinic-price-icon">
            <FiDollarSign />
          </span>

          <div>
            <span className="clinic-price-label">
              هزینه ویزیت
            </span>

            <p className="clinic-price-value">
              {clinic.visitPrice.toLocaleString("fa-IR")}
              <small> تومان</small>
            </p>
          </div>

          <p className="clinic-price-description">
            هزینه تقریبی هر جلسه ویزیت در این مطب
          </p>
        </aside>
      </div>
    </section>
  );
}
