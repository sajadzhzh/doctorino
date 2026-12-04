import Hero from "@/Containers/Hero/Hero";
import Specialties from "@/Containers/Specialties/Specialities";
import SuggestedDoctors from "@/Containers/Suggested Doctors/SuggestedDoctors";

export default function Home() {
  return (
    <div>
      <Hero />
      <Specialties />
      <SuggestedDoctors />
    </div>
  );
}
