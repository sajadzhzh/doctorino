"use client"

import {
  FiHeart,
  FiEye,
  FiActivity,
  FiSmile,
  FiUsers,
  FiArrowLeft,
} from "react-icons/fi";

import "./specialities.css";
import { GiBrain } from "react-icons/gi";
import SpecialtyItem from "@/Components/Specialities/Item";
import Link from "next/link";

const specialties = [
  { id: 1, title: "قلب و عروق", icon: FiHeart },
  { id: 2, title: "چشم پزشکی", icon: FiEye },
  { id: 3, title: "مغز و اعصاب", icon: GiBrain },
  { id: 4, title: "ارتوپدی", icon: FiActivity },
  { id: 5, title: "پوست و مو", icon: FiSmile },
  { id: 6, title: "روانشناسی", icon: FiUsers },
];

export default function Specialties() {
  return (
    <section className="specialties">
      <div className="specialties-container">

        <div className="w-full lg:w-1/6 ">
            <h2 className="font-bold text-[18px]">تخصص های پزشکی</h2>
            <Link href={""} className="text-nowrap text-(--primary) text-[14px] flex items-center hover:text-(--primary-dark)">
                مشاهده همه <FiArrowLeft />
            </Link>
        </div>

        {specialties.map((item) => (
          <SpecialtyItem
            key={item.id}
            title={item.title}
            icon={item.icon}
            onClick={() => console.log(item.title)}
          />
        ))}

      </div>
    </section>
  );
}