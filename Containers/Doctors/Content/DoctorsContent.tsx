
"use client";

import { useState } from "react";
import { FiSliders } from "react-icons/fi";

import DoctorFilters from "../Filters/DoctorFilters";
import DoctorCard, { Doctor } from "@/Components/Doctor/Card/DoctorCard";

import "./DoctorsContent.css";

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

export default function DoctorsContent() {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <section className="doctors-content">
      <div className="doctors-content-container">

        <aside
          className={`doctors-sidebar ${showFilters ? "show" : ""}`}
        >
          <DoctorFilters />
        </aside>

        <div className="doctors-results">

          <div className="doctors-results-header">
            <div>
              <h2>لیست پزشکان</h2>
              <p>
                {doctors.length.toLocaleString("fa-IR")} پزشک پیدا شد
              </p>
            </div>

            <div className="doctors-results-actions">
              <button
                type="button"
                className="doctors-mobile-filter"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FiSliders />
                فیلترها
              </button>

              <label className="doctors-sort">
                <span>مرتب‌سازی:</span>
                <select defaultValue="recommended">
                  <option value="recommended">پیشنهادی</option>
                  <option value="rating">بالاترین امتیاز</option>
                  <option value="price-low">کمترین قیمت</option>
                  <option value="price-high">بیشترین قیمت</option>
                </select>
              </label>
            </div>
          </div>

          <div className="doctors-results-list">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
