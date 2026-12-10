
import Image from "next/image";
import Link from "next/link";
import { FiMapPin, FiPhone, FiUser } from "react-icons/fi";
import "./DoctorInfo.css";

interface DoctorInfoProps {
  doctor: {
    name: string;
    specialty: string;
    image: string;
    phone: string;
    address: string;
  };
}

export default function DoctorInfo({ doctor }: DoctorInfoProps) {
  return (
    <section className="doctor-info-card">
      <header className="doctor-info-header">
        <h2>اطلاعات پزشک و مطب</h2>
      </header>

      <div className="doctor-info-profile">
        <div className="doctor-info-image">
          <Image
            src={doctor.image}
            alt={doctor.name}
            width={76}
            height={76}
          />
        </div>

        <div className="doctor-info-name">
          <h3>{doctor.name}</h3>
          <span>{doctor.specialty}</span>
        </div>

        <Link href="/doctors" className="doctor-info-profile-link">
          <FiUser />
          مشاهده پروفایل
        </Link>
      </div>

      <div className="doctor-info-divider" />

      <div className="doctor-info-details">
        <div className="doctor-info-detail">
          <span className="doctor-info-detail-icon">
            <FiMapPin />
          </span>
          <div>
            <span>آدرس مطب</span>
            <strong>{doctor.address}</strong>
          </div>
        </div>

        <div className="doctor-info-detail">
          <span className="doctor-info-detail-icon">
            <FiPhone />
          </span>
          <div>
            <span>شماره تماس مطب</span>
            <strong dir="ltr">{doctor.phone}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
