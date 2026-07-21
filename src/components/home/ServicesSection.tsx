"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

type Service = {
  name: string;
  tagline: string;
  description: string;
  image: string;
};

const SERVICES: Service[] = [
  {
    name: "Sablon Manual",
    tagline: "Screen Printing",
    description:
      "Teknik cetak saring dengan tinta Plastisol, Rubber, hingga Discharge. Ideal untuk detail tajam, warna solid, dan ketahanan cuci maksimal pada kaos serta apparel.",
    image: U("photo-1503342217505-b0a15ec3261c"),
  },
  {
    name: "Printing Digital",
    tagline: "DTF & DTG",
    description:
      "Cetak full-color tanpa batas jumlah warna, cocok untuk desain kompleks, gradasi, dan foto. Produksi cepat untuk satuan maupun jumlah kecil.",
    image: U("photo-1556905055-8f358a7a47b2"),
  },
  {
    name: "Custom Apparel",
    tagline: "Merchandise",
    description:
      "Produksi kaos, hoodie, totebag, dan merchandise custom dari nol — pemilihan bahan premium hingga finishing rapi sesuai identitas brand Anda.",
    image: U("photo-1523381210434-271e8be1f52b"),
  },
  {
    name: "Desain & Branding",
    tagline: "Creative",
    description:
      "Layanan desain grafis dan pengembangan identitas visual: logo, artwork sablon, hingga panduan brand agar tampil konsisten di setiap produk.",
    image: U("photo-1620799140408-edc6dcb6d633"),
  },
  {
    name: "Konveksi Massal",
    tagline: "Bulk Order",
    description:
      "Solusi produksi skala besar untuk komunitas, event, dan instansi dengan kontrol kualitas ketat dan tenggat waktu yang terjaga.",
    image: U("photo-1567696911980-2eed69a46042"),
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-10 md:mb-14">
          <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl">
            Layanan Kami.
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-6 lg:gap-12 items-start">
          {/* MOBILE — Tab horizontal (scroll ke samping) */}
          <div className="md:hidden flex gap-2 overflow-x-auto -mx-4 px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SERVICES.map((service, i) => (
              <button
                key={service.name}
                onClick={() => setActive(i)}
                className={`flex-shrink-0 whitespace-nowrap border px-4 py-2 font-serif font-black text-sm transition-colors duration-300 ${
                  i === active
                    ? "border-fuchsia-700 text-fuchsia-700 bg-fuchsia-700/5"
                    : "border-gray-300 text-[#2c2c2c]"
                }`}
              >
                {service.name}
              </button>
            ))}
          </div>

          {/* TABLET & DESKTOP — Daftar vertikal */}
          <div className="hidden md:block md:col-span-5">
            {SERVICES.map((service, i) => {
              const isActive = i === active;
              return (
                <button
                  key={service.name}
                  onClick={() => setActive(i)}
                  className={`group w-full text-left flex items-center justify-between gap-3 py-3 lg:py-5 border-b border-gray-200 transition-colors duration-300 ${
                    isActive
                      ? "text-fuchsia-700"
                      : "text-[#2c2c2c] hover:text-fuchsia-700"
                  }`}
                >
                  <span className="flex items-baseline gap-2 lg:gap-4">
                    <span className="text-xs font-bold tabular-nums text-fuchsia-700">
                      0{i + 1}
                    </span>
                    <span className="font-serif font-black text-xl md:text-xl lg:text-3xl">
                      {service.name}
                    </span>
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 transition-all duration-300 ${
                      isActive
                        ? "opacity-100 translate-x-0 text-fuchsia-700"
                        : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT — Detail + Image */}
          <div className="md:col-span-7">
            {/* Description (di atas — langsung terlihat saat klik) */}
            <div key={active} className="animate-slide-in-right">
              <p className="uppercase tracking-[3px] text-fuchsia-700 text-[10px] md:text-xs font-bold mb-3">
                {current.tagline}
              </p>
              <h3 className="font-serif font-black text-2xl md:text-2xl lg:text-3xl mb-3 md:mb-4">
                {current.name}
              </h3>
              <p className="text-sm md:text-sm lg:text-base text-gray-600 leading-relaxed max-w-2xl mb-5 md:mb-6">
                {current.description}
              </p>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 border-2 border-gray-300 text-[#2c2c2c] hover:border-fuchsia-700 hover:text-fuchsia-700 transition-all duration-300 uppercase tracking-[2px] text-[10px] md:text-[11px] font-bold px-6 md:px-8 py-3 md:py-4"
              >
                Selengkapnya
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

            {/* Image (crossfade) — tinggi tetap & ringkas */}
            <div className="relative h-[200px] md:h-[180px] lg:h-[240px] overflow-hidden bg-gray-200 mt-6 md:mt-6 lg:mt-8">
              {SERVICES.map((service, i) => (
                <Image
                  key={service.image}
                  src={service.image}
                  alt={`Layanan ${service.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className={`object-cover transition-opacity duration-500 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
