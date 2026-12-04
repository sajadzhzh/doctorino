import Link from "next/link";
import "./SuggestedDoctors.css";
import { BsArrowLeft } from "react-icons/bs";
import DoctorCard, { Doctor } from "@/Components/Doctor/Card/DoctorCard";

const doctors: Doctor[] = [
  {
    id: 1,
    name: "دکتر علی محمدی",
    specialty: "متخصص قلب و عروق",
    image: "/DocSample-1.jpg",
    rating: 4.9,
    reviewsCount: 128,
    address: "تهران، سعادت‌آباد",
    visitPrice: 350000,
    available: true,
    profileHref: "/doctors/1",
  },
  {
    id: 2,
    name: "دکتر سارا احمدی",
    specialty: "متخصص پوست و مو",
    image: "/DocSample-2.jpg",
    rating: 4.8,
    reviewsCount: 96,
    address: "تهران، شهرک غرب",
    visitPrice: 400000,
    available: true,
    profileHref: "/doctors/2",
  },
  {
    id: 3,
    name: "دکتر امیر رضایی",
    specialty: "متخصص مغز و اعصاب",
    image: "/doctor.png",
    rating: 4.7,
    reviewsCount: 84,
    address: "تهران، ونک",
    visitPrice: 300000,
    available: true,
    profileHref: "/doctors/3",
  },
];

export default function SuggestedDoctors() {
  return (
    <section className="suggested-doctors">
      <div className="suggested-doctors-container">
        <div className="suggested-doctors-header">
          <div>
            <span>پیشنهاد دکترینو</span>
            <h2>پزشکان پیشنهادی</h2>
          </div>

          <Link
            href={""}
            className="text-(--primary) text-[14px] flex items-center gap-1 hover:text-(--primary-hover) hover:-translate-y-0.5"
          >
            مشاهده همه پزشکان <BsArrowLeft className="text-xl" />
          </Link>
        </div>

        <div className="suggested-doctors-grid">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}
