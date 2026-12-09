import AppointmentCTA from "@/Containers/Home/AppointmentCTA/AppointmentCTA";
import Hero from "@/Containers/Home/Hero/Hero";
import Specialties from "@/Containers/Home/Specialties/Specialities";
import SuggestedDoctors from "@/Containers/Home/Suggested Doctors/SuggestedDoctors";
import WhyDoctrino from "@/Containers/Home/Why Doctorino/WhyDoctrino";

export default function Home() {
  return (
    <div>
      <Hero />
      <Specialties />
      <SuggestedDoctors />
      <WhyDoctrino />
      <AppointmentCTA />
    </div>
  );
}
