"use client";

import { useState } from "react";
import Image from "next/image";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=900&auto=format&fit=crop`;

const CATEGORIES = [
  "Semua Karya",
  "Sablon Manual",
  "Digital (DTF/DTG)",
  "Merchandise",
];

type Size = "tall" | "regular" | "short";

type PortfolioItem = {
  category: string;
  product: string;
  client: string;
  image: string;
  size: Size;
};

const ASPECT: Record<Size, string> = {
  tall: "aspect-[3/4]",
  regular: "aspect-square",
  short: "aspect-[4/3]",
};

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { category: "Sablon Manual", product: "Premium T-Shirt Collection", client: "Kolektif Denim", image: U("photo-1521572163474-6864f9cf17ab"), size: "tall" },
  { category: "Digital (DTF/DTG)", product: "Limited Edition Jacket", client: "Urban Threads", image: U("photo-1541099649105-f69ad21f3246"), size: "short" },
  { category: "Merchandise", product: "Custom Tote Bag", client: "Studio Senja", image: U("photo-1542291026-7eec264c27ff"), size: "regular" },
  { category: "Sablon Manual", product: "Hoodie Custom Design", client: "Riot Apparel", image: U("photo-1503342217505-b0a15ec3261c"), size: "regular" },
  { category: "Digital (DTF/DTG)", product: "Full-Color Jersey", client: "Festival Semarang", image: U("photo-1556905055-8f358a7a47b2"), size: "tall" },
  { category: "Merchandise", product: "Event Merchandise Pack", client: "Komunitas Sabuk", image: U("photo-1523381210434-271e8be1f52b"), size: "short" },
  { category: "Sablon Manual", product: "Vintage Wash Tee", client: "Distro Pijar", image: U("photo-1576566588028-4147f3842f27"), size: "short" },
  { category: "Digital (DTF/DTG)", product: "Photo-Print Series", client: "Brand Nusantara", image: U("photo-1620799140408-edc6dcb6d633"), size: "regular" },
  { category: "Merchandise", product: "Corporate Uniform Set", client: "Kanvas Co.", image: U("photo-1554568218-0f1715e72254"), size: "tall" },
];

export default function PortfolioGrid() {
  const [active, setActive] = useState(CATEGORIES[0]);

  const items =
    active === CATEGORIES[0]
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === active);

  return (
    <section className="mt-16 md:mt-24 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-12">
          {CATEGORIES.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={`uppercase tracking-[2px] text-[9px] md:text-[10px] px-4 md:px-6 py-2.5 md:py-3 font-bold transition-colors duration-300 ${
                  isActive
                    ? "bg-fuchsia-700 text-white"
                    : "bg-[#e8e3e3] text-fuchsia-700 hover:bg-fuchsia-700 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8">
          {items.map((item) => (
            <figure
              key={item.product}
              className="group relative overflow-hidden bg-gray-200 break-inside-avoid mb-6 md:mb-8"
            >
              <div className={`relative ${ASPECT[item.size]}`}>
                <Image
                  src={item.image}
                  alt={`${item.product} — ${item.client}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />

                {/* Category badge (selalu terlihat) */}
                <span className="absolute top-3 left-3 z-10 bg-fuchsia-700 text-white uppercase tracking-[1px] text-[9px] md:text-[10px] font-bold px-3 py-1.5">
                  {item.category}
                </span>

                {/* Nama produk + klien (muncul saat hover) */}
                <figcaption className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-serif font-black text-white text-lg md:text-xl leading-tight">
                    {item.product}
                  </h3>
                  <p className="text-sm text-fuchsia-200 mt-1">
                    Klien: {item.client}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
