import "./page.css";
import ServicesHero from "@/Containers/Services/Hero/ServicesHero";
import ServicesList from "@/Containers/Services/ServicesList/ServicesList";

export default function ServicesPage() {
  return (
    <main className="services-page">
      <ServicesHero />
      <ServicesList />
    </main>
  );
}
