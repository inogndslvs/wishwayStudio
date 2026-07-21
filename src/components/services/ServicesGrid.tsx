"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

type Service = {
  tagline: string;
  name: string;
  description: string;
  features: string[];
  image: string;
};

const SERVICES: Service[] = [
  {
    tagline: "Screen Printing",
    name: "Sablon Manual",
    description:
      "Teknik cetak saring andalan kami dengan penguasaan penuh atas karakter tinta. Setiap desain melewati proses separasi warna dan pemilihan screen mesh yang tepat untuk menghasilkan cetakan tajam, solid, dan tahan lama pada kaos maupun apparel.",
    features: [
      "Tinta Plastisol, Rubber, Discharge & Superwhite",
      "Detail tajam dengan warna solid",
      "Teruji tahan cuci ratusan kali",
      "Ideal untuk kaos, hoodie, hingga jersey",
    ],
    image: U("photo-1503342217505-b0a15ec3261c"),
  },
  {
    tagline: "DTF & DTG",
    name: "Printing Digital",
    description:
      "Solusi cetak full-color untuk desain yang tidak mungkin dijangkau sablon manual. Cocok untuk gradasi, foto, dan artwork dengan warna kompleks, dengan fleksibilitas jumlah pesanan dari satuan hingga kecil.",
    features: [
      "Teknologi DTF (Direct to Film) & DTG",
      "Full-color tanpa batas jumlah warna",
      "Sempurna untuk gradasi & foto realistis",
      "Minimum order fleksibel, bisa satuan",
    ],
    image: U("photo-1556905055-8f358a7a47b2"),
  },
  {
    tagline: "Merchandise",
    name: "Custom Apparel",
    description:
      "Produksi apparel dan merchandise custom dari nol sesuai identitas brand Anda. Kami mengurus mulai dari pemilihan bahan, cutting, sablon, hingga finishing dan pengemasan yang rapi.",
    features: [
      "Kaos, hoodie, totebag, topi, hingga jaket",
      "Bahan Cotton Combed premium",
      "Custom cutting & finishing detail",
      "Opsi label & packaging brand",
    ],
    image: U("photo-1523381210434-271e8be1f52b"),
  },
  {
    tagline: "Creative",
    name: "Desain & Branding",
    description:
      "Tim kreatif kami membantu mewujudkan ide menjadi artwork siap produksi. Dari logo, desain sablon, hingga panduan brand agar tampilan visual Anda konsisten di setiap produk.",
    features: [
      "Desain artwork siap sablon",
      "Logo & pengembangan identitas visual",
      "Color separation profesional",
      "Panduan brand sederhana",
    ],
    image: U("photo-1620799140408-edc6dcb6d633"),
  },
  {
    tagline: "Bulk Order",
    name: "Konveksi Massal",
    description:
      "Kapasitas produksi skala besar untuk komunitas, event, instansi, dan brand yang membutuhkan volume tinggi. Harga kompetitif dengan kontrol kualitas ketat dan tenggat waktu yang terjaga.",
    features: [
      "Kapasitas produksi volume besar",
      "Harga kompetitif untuk bulk order",
      "Quality control di setiap tahap",
      "Tenggat waktu yang terjaga",
    ],
    image: U("photo-1567696911980-2eed69a46042"),
  },
];

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reverse = index % 2 === 1;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-14 items-center transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Image */}
      <div
        className={`group relative aspect-[4/3] overflow-hidden bg-gray-200 order-1 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <Image
          src={service.image}
          alt={`Layanan ${service.name}`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className={`order-2 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
        <div className="flex items-baseline gap-3 mb-3">
          <span className="text-sm font-bold tabular-nums text-fuchsia-700">
            0{index + 1}
          </span>
          <p className="uppercase tracking-[3px] text-fuchsia-700 text-[10px] md:text-xs font-bold">
            {service.tagline}
          </p>
        </div>

        <h3 className="font-serif font-black text-2xl md:text-3xl lg:text-4xl mb-4">
          {service.name}
        </h3>

        <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6 max-w-xl">
          {service.description}
        </p>

        <ul className="space-y-3">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="mt-0.5 w-5 h-5 flex-shrink-0 flex items-center justify-center bg-fuchsia-700/10">
                <Check className="w-3.5 h-3.5 text-fuchsia-700" />
              </span>
              <span className="text-sm md:text-base text-gray-600">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ServicesGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <div className="mb-12 md:mb-16">
        <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl">
          Rincian Layanan.
        </h2>
      </div>

      <div className="space-y-16 md:space-y-24">
        {SERVICES.map((service, index) => (
          <ServiceRow key={service.name} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
