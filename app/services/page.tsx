import ServicesBenefits from "@/Containers/Services/Benefits/ServicesBenefits";
import "./page.css";
import ServicesHero from "@/Containers/Services/Hero/ServicesHero";
import HowItWorks from "@/Containers/Services/HowItWorks/HowItWorks";
import ServicesList from "@/Containers/Services/ServicesList/ServicesList";
import ServicesCTA from "@/Containers/Services/CTA/ServicesCTA";

export default function ServicesPage() {
  return (
    <main className="services-page">
      <ServicesHero />
      <ServicesList />
      <HowItWorks />
      <ServicesBenefits />
      <ServicesCTA />
    </main>
  );
}
