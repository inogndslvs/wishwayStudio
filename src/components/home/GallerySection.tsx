"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=900&auto=format&fit=crop`;

// Pool foto apparel/sablon yang sudah terverifikasi
const P = [
  U("photo-1521572163474-6864f9cf17ab"), // 0
  U("photo-1618354691373-d851c5c3a990"), // 1
  U("photo-1620799140408-edc6dcb6d633"), // 2
  U("photo-1523381210434-271e8be1f52b"), // 3
  U("photo-1556905055-8f358a7a47b2"), // 4
  U("photo-1503342217505-b0a15ec3261c"), // 5
  U("photo-1554568218-0f1715e72254"), // 6
  U("photo-1576566588028-4147f3842f27"), // 7
  U("photo-1583743814966-8936f5b7be1a"), // 8
  U("photo-1434389677669-e08b4cac3105"), // 9
  U("photo-1583744946564-b52ac1c389c8"), // 10
  U("photo-1489987707025-afc232f7ea0f"), // 11
  U("photo-1567696911980-2eed69a46042"), // 12
];

type Work = {
  technique: string;
  client: string;
  images: string[];
};

const WORKS: Work[] = [
  { technique: "Plastisol", client: "Kolektif Denim", images: [P[0], P[1], P[2], P[3]] },
  { technique: "Rubber", client: "Urban Threads", images: [P[1], P[2], P[3], P[4]] },
  { technique: "Discharge", client: "Studio Senja", images: [P[2], P[3], P[4], P[5]] },
  { technique: "Foil Gold", client: "Brand Nusantara", images: [P[3], P[4], P[5], P[6]] },
  { technique: "DTF", client: "Merch Kolektif", images: [P[4], P[5], P[6], P[7]] },
  { technique: "Superwhite", client: "Riot Apparel", images: [P[5], P[6], P[7], P[8]] },
  { technique: "Flocking", client: "Kanvas Co.", images: [P[6], P[7], P[8], P[9]] },
  { technique: "High Density", client: "Distro Pijar", images: [P[7], P[8], P[9], P[10]] },
  { technique: "Glow in the Dark", client: "Festival Semarang", images: [P[8], P[9], P[10], P[11]] },
  { technique: "Puff Print", client: "Komunitas Sabuk", images: [P[9], P[10], P[11], P[12]] },
];

function WorkCard({ work, firstCard }: { work: Work; firstCard: boolean }) {
  const [index, setIndex] = useState(0);
  const total = work.images.length;

  const go = (dir: 1 | -1) =>
    setIndex((prev) => (prev + dir + total) % total);

  return (
    <figure className="group relative overflow-hidden aspect-[4/3] snap-start bg-gray-200">
      {/* Images (crossfade) */}
      {work.images.map((src, i) => (
        <Image
          key={`${src}-${i}`}
          src={src}
          alt={`Hasil sablon ${work.technique} untuk ${work.client}`}
          fill
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 31vw"
          priority={firstCard && i === 0}
          loading={firstCard && i === 0 ? undefined : "lazy"}
          className={`object-cover transition-opacity duration-500 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Prev / Next arrows (muncul saat hover) */}
      <button
        onClick={() => go(-1)}
        aria-label="Gambar sebelumnya"
        className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-white/85 hover:bg-white text-fuchsia-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Gambar berikutnya"
        className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-white/85 hover:bg-white text-fuchsia-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Image counter dots */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {work.images.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-5 bg-fuchsia-500" : "w-1.5 bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Hover caption */}
      <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5 md:p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="uppercase tracking-[2px] text-fuchsia-400 text-[9px] md:text-[10px] font-bold">
          Teknik {work.technique}
        </p>
        <p className="text-white font-serif text-lg md:text-2xl mt-1 leading-tight">
          {work.client}
        </p>
      </figcaption>
    </figure>
  );
}

export default function GallerySection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const node = scrollRef.current;
    if (!node) return;
    const amount = node.clientWidth * 0.9;
    node.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex items-end justify-between gap-4 mb-8 md:mb-12">
          <div>
            <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl">
              Hasil Kerja Kami.
            </h2>
          </div>

          {/* Scroll arrows */}
          <div className="flex gap-2 md:gap-3 flex-shrink-0">
            <button
              onClick={() => scroll("left")}
              aria-label="Geser ke kiri"
              className="w-11 h-11 md:w-12 md:h-12 flex items-center justify-center border border-gray-400 text-gray-700 hover:bg-fuchsia-700 hover:border-fuchsia-700 hover:text-white transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Geser ke kanan"
              className="w-11 h-11 md:w-12 md:h-12 flex items-center justify-center border border-gray-400 text-gray-700 hover:bg-fuchsia-700 hover:border-fuchsia-700 hover:text-white transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable 2-row grid */}
        <div
          ref={scrollRef}
          className="grid grid-rows-2 grid-flow-col auto-cols-[80%] sm:auto-cols-[46%] lg:auto-cols-[31.5%] gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {WORKS.map((work, i) => (
            <WorkCard key={work.client} work={work} firstCard={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
