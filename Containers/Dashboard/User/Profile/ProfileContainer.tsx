
"use client";

import ProfileCard, { ProfileCardData } from "./Card/ProfileCard";
import DoctorApplication from "./DoctorApplication/DoctorApplication";
import ProfileHeader from "./Header/ProfileHeader";
import PersonalInfo, {
  type PersonalInfoData,
} from "./PersonalInfo/PersonalInfo";

import "./Profile.css";

const profileData: ProfileCardData = {
  fullName: "سجاد ژیانجو",
  phone: "09123456789",
  avatar: "",
  memberSince: "مهر ۱۴۰۵",
  accountStatus: "active",
};

const personalInfo: PersonalInfoData = {
  firstName: "سجاد",
  lastName: "ژیانجو",
  nationalCode: "۱۲۳۴۵۶۷۸۹۰",
  birthDate: "۱۳۸۲/۰۵/۱۵",
  gender: "male",
};

export default function ProfileContainer() {
  return (
    <div className="profile-page">
      <ProfileHeader />

      <ProfileCard profile={profileData} />

      <PersonalInfo info={personalInfo} />

      <DoctorApplication />
    </div>
  );
}
