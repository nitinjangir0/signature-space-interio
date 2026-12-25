
import ContactHero from "@/components/website/contact/ContactHero";
import ContactInfo from "@/components/website/contact/ContactInfo";
import ContactForm from "@/components/website/contact/ContactForm";
import ContactLocation from "@/components/website/contact/ContactLocation";
import ContactCTA from "@/components/website/contact/ContactCTA";

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-[#F4F1EA]">
      {/* Contact Hero */}
      <ContactHero />

      {/* Contact Information */}
      <ContactInfo />

      {/* Contact Form */}
      <ContactForm />

      {/* Studio Location */}
      <ContactLocation />

      {/* Final Call To Action */}
      <ContactCTA />
    </main>
  );
}
