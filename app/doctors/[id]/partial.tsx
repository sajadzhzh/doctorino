import DoctorAbout, { DoctorAboutData } from "@/Containers/Doctors/Profile/About/DoctorAbout";
import ClinicInfo, {
  ClinicData,
} from "@/Containers/Doctors/Profile/Clinic Info/ClinicInfo";
import ProfileHero, {
  DoctorProfileData,
} from "@/Containers/Doctors/Profile/Hero/ProfileHero";

export default function DoctorPageContent({ id }: { id: string }) {
  const doctor: DoctorProfileData = {
    id: Number(id),
    name: "دکتر علی محمدی",
    specialty: "متخصص قلب و عروق",
    image: "/DocSample-1.jpg",
    rating: 4.9,
    reviewsCount: 128,
    address: "تهران، سعادت‌آباد",
    experience: 12,
    available: true,
  };

  const clinic: ClinicData = {
    name: "مطب دکتر علی محمدی",
    address: "تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲",
    phone: "02122334455",
    workingDays: "شنبه تا چهارشنبه",
    workingHours: "۱۶:۰۰ تا ۲۰:۰۰",
    visitPrice: 350000,
    mapUrl: "https://maps.google.com",
  };

  const about: DoctorAboutData = {
    description:
      "دکتر علی محمدی متخصص قلب و عروق با بیش از ۱۲ سال سابقه فعالیت در زمینه تشخیص و درمان بیماری‌های قلبی است. ایشان با بهره‌گیری از روش‌های نوین تشخیصی و درمانی، خدمات تخصصی به بیماران ارائه می‌دهند.",

    education: [
      "دکترای حرفه‌ای پزشکی از دانشگاه علوم پزشکی تهران",
      "تخصص بیماری‌های قلب و عروق",
      "دوره تکمیلی اکوکاردیوگرافی",
    ],

    experiences: [
      "۱۲ سال سابقه فعالیت تخصصی",
      "متخصص قلب و عروق بیمارستان قلب تهران",
      "عضو انجمن متخصصین قلب ایران",
    ],

    certificates: [
      "گواهینامه اکوکاردیوگرافی",
      "گواهینامه دوره مراقبت‌های قلبی",
    ],
  };
  return (
    <div>
      <ProfileHero doctor={doctor} />
      <ClinicInfo clinic={clinic} />
      <DoctorAbout about={about} />
    </div>
  );
}
