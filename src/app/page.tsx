"use client";

import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import GallerySection from "@/components/home/GallerySection";
import ServicesSection from "@/components/home/ServicesSection";
import WhySection from "@/components/home/WhySection";
import ClientSection from "@/components/home/ClientSection";
import CTASection from "@/components/home/CTASection";
import WhatsAppChannel from "@/components/WhatsAppChannel";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#f7e8f4] text-[#2c2c2c] overflow-hidden">
      <HeroSection />
      <StatsSection />
      <GallerySection />
      <ServicesSection />
      <WhySection />
      <ClientSection />
      <CTASection />
      <WhatsAppChannel />
      <Footer />
    </main>
  );
}
