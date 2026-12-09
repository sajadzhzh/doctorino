import ContactHero from "@/Containers/Contact/Hero/ContactHero";
import "./contact.css";
import ContactForm from "@/Containers/Contact/form/ContactForm";
import ContactFAQ from "@/Containers/Contact/FAQ/ContactFAQ";

export default function ContactPage() {
  return (
    <main className="contact-page">
      <ContactHero />
      <ContactForm />
      <ContactFAQ />
    </main>
  );
}
