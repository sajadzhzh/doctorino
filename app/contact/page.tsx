import ContactHero from "@/Containers/Contact/Hero/ContactHero";
import "./contact.css";
import ContactForm from "@/Containers/Contact/form/ContactForm";

export default function ContactPage() {
  return (
    <main className="contact-page">
      <ContactHero />
      <ContactForm />
    </main>
  );
}