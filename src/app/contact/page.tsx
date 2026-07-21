import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactMap from "@/components/contact/ContactMap";
import CTASection from "@/components/home/CTASection";
import WhatsAppChannel from "@/components/WhatsAppChannel";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="bg-[#f5f3f3] text-[#2c2c2c] overflow-hidden">
      <ContactHero />
      <ContactInfo />
      <ContactMap />
      <CTASection />
      <WhatsAppChannel />
      <Footer />
    </main>
  );
}
