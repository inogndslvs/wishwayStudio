import HeroSection from "../../components/about/HeroSection";
import VisionMission from "../../components/about/VisionMission";
import BehindTheScene from "../../components/about/BehindTheScene";
import StatsSection from "@/components/home/StatsSection";
import CTASection from "@/components/home/CTASection";
import ContactMap from "@/components/contact/ContactMap";
import WhatsAppChannel from "@/components/WhatsAppChannel";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="bg-[#f3f1f1] text-[#2c2c2c] overflow-hidden">
      <HeroSection />
      <VisionMission />
      <BehindTheScene />
      <StatsSection />
      <CTASection />
      <ContactMap />
      <WhatsAppChannel />
      <Footer />
    </main>
  );
}
