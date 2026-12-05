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
  return (
    <div>
      <ProfileHero doctor={doctor} />
    </div>
  );
}
