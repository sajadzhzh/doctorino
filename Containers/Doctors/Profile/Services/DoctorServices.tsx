
import {
  FiHeart,
  FiActivity,
  FiMonitor,
  FiClipboard,
  FiShield,
  FiPlusCircle,
} from "react-icons/fi";

import type { IconType } from "react-icons";
import "./DoctorServices.css";

export interface DoctorService {
  id: number;
  title: string;
  description: string;
  icon: IconType;
}

interface DoctorServicesProps {
  services: DoctorService[];
}

export default function DoctorServices({
  services,
}: DoctorServicesProps) {
  return (
    <section className="doctor-services-section">
      <div className="doctor-services-container">
        <header className="doctor-services-heading">
          <div>
            <span>خدمات تخصصی</span>
            <h2>خدمات قابل ارائه توسط پزشک</h2>
            <p>
              با خدمات و روش‌های درمانی ارائه‌شده در این مطب آشنا شوید.
            </p>
          </div>
        </header>

        <div className="doctor-services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className="doctor-service-card"
                key={service.id}
              >
                <span className="doctor-service-icon">
                  <Icon />
                </span>

                <div className="doctor-service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// آیکون‌های آماده برای استفاده در داده‌های نمونه
export const serviceIcons = {
  heart: FiHeart,
  activity: FiActivity,
  monitor: FiMonitor,
  clipboard: FiClipboard,
  shield: FiShield,
  plus: FiPlusCircle,
};
