import Image from "next/image";
import Link from "next/link";
import {
  FiMapPin,
  FiStar,
  FiMessageCircle,
  FiCalendar,
} from "react-icons/fi";

import "./DoctorCard.css";

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  image: string;
  rating: number;
  reviewsCount: number;
  address: string;
  visitPrice: number;
  available: boolean;
  profileHref: string;
}

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <article className="doctor-card">
      <div className="doctor-card-image">
        <Image
          src={doctor.image}
          alt={doctor.name}
          width={300}
          height={300}
          unoptimized
        />

        <span
          className={`doctor-status ${
            doctor.available ? "available" : "unavailable"
          }`}
        >
          {doctor.available ? "پذیرش فعال" : "عدم پذیرش"}
        </span>
      </div>

      <div className="doctor-card-content">
        <div className="doctor-info">
          <h3>{doctor.name}</h3>
          <span>{doctor.specialty}</span>
        </div>

        <div className="doctor-rating">
          <FiStar />
          <strong>{doctor.rating}</strong>
          <span>
            ({doctor.reviewsCount} نظر)
          </span>
        </div>

        <div className="doctor-address">
          <FiMapPin />
          <span>{doctor.address}</span>
        </div>

        <div className="doctor-card-footer">
          <div className="doctor-price">
            <span>هزینه ویزیت</span>
            <strong>
              {doctor.visitPrice.toLocaleString("fa-IR")}
              <small> تومان</small>
            </strong>
          </div>

          <Link
            href={doctor.profileHref}
            className="doctor-profile-button"
          >
            مشاهده پروفایل
            <FiCalendar />
          </Link>
        </div>
      </div>
    </article>
  );
}