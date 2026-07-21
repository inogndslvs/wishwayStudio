"use client";

import WhatsAppChannel from "@/components/WhatsAppChannel";
import Footer from "@/components/Footer";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import TestimonialSection from "@/components/portfolio/TestimonialSection";
import CTASection from "@/components/home/CTASection";

export default function PortfolioPage() {
  return (
    <main className="bg-[#f5f3f3] text-[#2c2c2c] overflow-hidden">
      {/* Hero */}
      <PortfolioHero />

      {/* Filter + Portfolio Grid */}
      <PortfolioGrid />

      {/* Testimonials */}
      <TestimonialSection />

      {/* CTA */}
      <CTASection />

      {/* FOOTER */}
      <WhatsAppChannel />
      <Footer />
    </main>
  );
}
