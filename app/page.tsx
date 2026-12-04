import AppointmentCTA from "@/Containers/AppointmentCTA/AppointmentCTA";
import Hero from "@/Containers/Hero/Hero";
import Specialties from "@/Containers/Specialties/Specialities";
import SuggestedDoctors from "@/Containers/Suggested Doctors/SuggestedDoctors";
import WhyDoctrino from "@/Containers/Why Doctorino/WhyDoctrino";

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
