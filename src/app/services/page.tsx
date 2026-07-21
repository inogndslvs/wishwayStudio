"use client";

import WhatsAppChannel from "@/components/WhatsAppChannel";
import Footer from "@/components/Footer";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import MaterialGuide from "@/components/services/MaterialGuide";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceCTA from "@/components/home/CTASection";

export default function ServicesPage() {
  return (
    <main className="bg-[#f5f3f3] text-[#2c2c2c] overflow-hidden">
      {/* Hero */}
      <ServicesHero />

      {/* Services Grid */}
      <ServicesGrid />

      {/* Material Guide */}
      <MaterialGuide />

      {/* Process */}
      <ServiceProcess />

      {/* CTA */}
      <ServiceCTA />

      {/* Footer */}
      <WhatsAppChannel />
      <Footer />
    </main>
  );
}
