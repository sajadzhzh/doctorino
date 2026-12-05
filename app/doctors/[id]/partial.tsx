import ClinicInfo, { ClinicData } from "@/Containers/Doctors/Profile/Clinic Info/ClinicInfo";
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
  return (
    <div>
      <ProfileHero doctor={doctor} />
      <ClinicInfo clinic={clinic}/>
    </div>
  );
}
