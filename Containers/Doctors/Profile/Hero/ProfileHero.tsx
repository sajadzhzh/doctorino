
import Image from "next/image";
import Link from "next/link";
import {
  FiStar,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiArrowLeft,
} from "react-icons/fi";

import "./ProfileHero.css";

export interface DoctorProfileData {
  id: number;
  name: string;
  specialty: string;
  image: string;
  rating: number;
  reviewsCount: number;
  address: string;
  experience: number;
  available: boolean;
}

interface ProfileHeroProps {
  doctor: DoctorProfileData;
}

export default function ProfileHero({ doctor }: ProfileHeroProps) {
  return (
    <section className="profile-hero">
      <div className="profile-hero-container">
        <article className="profile-hero-card">
          <figure className="profile-hero-image">
            <Image
              src={doctor.image}
              alt={doctor.name}
              width={180}
              height={180}
              priority
            />
          </figure>

          <div className="profile-hero-details">
            <div className="profile-hero-name">
              <h1>{doctor.name}</h1>

              <span className="profile-verified">
                <FiCheckCircle />
                پزشک تأیید شده
              </span>
            </div>

            <p className="profile-hero-specialty">
              {doctor.specialty}
            </p>

            <ul className="profile-hero-meta">
              <li>
                <FiStar className="rating-icon" />
                <strong>{doctor.rating}</strong>
                <span>
                  ({doctor.reviewsCount.toLocaleString("fa-IR")} نظر)
                </span>
              </li>

              <li>
                <FiCalendar />
                <span>
                  {doctor.experience.toLocaleString("fa-IR")} سال سابقه فعالیت
                </span>
              </li>

              <li>
                <FiMapPin />
                <span>{doctor.address}</span>
              </li>
            </ul>

            <div className="profile-hero-status">
              <span
                className={doctor.available ? "available" : "unavailable"}
              />

              {doctor.available
                ? "پذیرش نوبت فعال است"
                : "در حال حاضر نوبت‌دهی غیرفعال است"}
            </div>
          </div>

          <div className="profile-hero-action">
            <Link
              href="#appointment"
              className="profile-book-button"
              aria-disabled={!doctor.available}
              tabIndex={doctor.available ? undefined : -1}
            >
              رزرو نوبت
              <FiArrowLeft />
            </Link>

            <span>نوبت خود را به‌صورت آنلاین رزرو کنید</span>
          </div>
        </article>
      </div>
    </section>
  );
}
