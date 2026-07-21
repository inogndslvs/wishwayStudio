"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2000&auto=format&fit=crop",
];

const SLIDE_INTERVAL = 3000;

const WHATSAPP_NUMBER = "6281234567890";
const WHATSAPP_MESSAGE =
  "Halo Wishway Studio, saya tertarik dengan portofolio Anda dan ingin konsultasi.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export default function PortfolioHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_IMAGES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[560px] md:min-h-[640px] lg:min-h-[88vh] flex items-center overflow-hidden">
      {/* Background Slideshow */}
      {HERO_IMAGES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="Portofolio karya Wishway Studio"
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover object-center transition-opacity duration-1000 ease-in-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Readability Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-20 md:py-24">
        <div className="max-w-2xl">
          <h1 className="font-serif font-black text-white leading-[0.95] text-[40px] sm:text-[52px] md:text-[64px] lg:text-[80px] drop-shadow-lg">
            <span className="block">Portofolio</span>
            <span className="block text-fuchsia-700">Karya.</span>
          </h1>

          <p className="mt-5 md:mt-6 text-gray-200 max-w-lg leading-6 md:leading-8 text-sm md:text-base">
            Manifestasi artistik melalui presisi cetak. Kami mengkurasi detail,
            tekstur, dan warna untuk setiap brand dan komunitas yang kami
            layani.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 mt-8 md:mt-10">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-fuchsia-700 text-white border-2 border-fuchsia-700 hover:bg-white hover:text-fuchsia-700 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 uppercase tracking-[2px] text-[10px] md:text-[11px] font-bold px-8 md:px-10 py-4 md:py-5 shadow-lg shadow-[rgba(255,0,255,0.35)] text-center"
            >
              Konsultasi Gratis
            </a>

            <Link
              href="/services"
              className="bg-transparent text-white border-2 border-white hover:bg-white hover:text-fuchsia-700 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 uppercase tracking-[2px] text-[10px] md:text-[11px] font-bold px-8 md:px-10 py-4 md:py-5 text-center"
            >
              Lihat Layanan
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {HERO_IMAGES.map((src, i) => (
          <button
            key={src}
            onClick={() => setActive(i)}
            aria-label={`Tampilkan gambar ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === active
                ? "w-8 bg-fuchsia-700"
                : "w-1.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
