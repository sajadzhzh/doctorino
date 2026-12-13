"use client";

import { FiUser, FiAward, FiHome, FiSettings } from "react-icons/fi";

import PersonalInfo from "./PersonalInfo/PersonalInfo";
import MedicalInfo from "./MedicalInfo/MedicalInfo";
import ClinicInfo from "./ClinicInfo/ClinicInfo";
import VisitSettings from "./VisitSettings/VisitSettings";

import "./Profile.css";

const profileSections = [
  { id: "personal", title: "اطلاعات شخصی", icon: FiUser },
  { id: "medical", title: "اطلاعات پزشکی", icon: FiAward },
  { id: "clinic", title: "اطلاعات مطب", icon: FiHome },
  { id: "visit", title: "تنظیمات ویزیت", icon: FiSettings },
];

export default function ProfileContainer() {
  const handleNavigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="doctor-profile-page">
      <header className="doctor-profile-header">
        <div>
          <h1>پروفایل و اطلاعات مطب</h1>
          <p>
            اطلاعات شخصی، تخصصی و شرایط ارائه خدمات خود را مدیریت کنید.
          </p>
        </div>
      </header>

      <nav className="doctor-profile-navigation">
        {profileSections.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
            >
              <Icon />
              <span>{item.title}</span>
            </button>
          );
        })}
      </nav>

      <div className="doctor-profile-sections">
        <div id="personal" className="doctor-profile-section">
          <PersonalInfo />
        </div>

        <div id="medical" className="doctor-profile-section">
          <MedicalInfo />
        </div>

        <div id="clinic" className="doctor-profile-section">
          <ClinicInfo />
        </div>

        <div id="visit" className="doctor-profile-section">
          <VisitSettings />
        </div>
      </div>
    </section>
  );
}