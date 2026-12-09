import AboutHero from "@/Containers/About/Hero/AboutHero";
import "./aboutPage.css";
import OurStory from "@/Containers/About/OurStory/OurStory";

export default function AboutPage() {
  return (
    <main className="about-page">
      <AboutHero />
      <OurStory />
    </main>
  );
}
