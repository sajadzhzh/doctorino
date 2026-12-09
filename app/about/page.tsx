import AboutHero from "@/Containers/About/Hero/AboutHero";
import "./aboutPage.css";
import OurStory from "@/Containers/About/OurStory/OurStory";
import OurMission from "@/Containers/About/OurMission/OurMission";
import WhyChooseUs from "@/Containers/About/WhyChooseUs/WhyChooseUs";

export default function AboutPage() {
  return (
    <main className="about-page">
      <AboutHero />
      <OurStory />
      <OurMission />
      <WhyChooseUs />
    </main>
  );
}
