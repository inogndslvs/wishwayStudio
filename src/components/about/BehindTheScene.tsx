"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

type Scene = {
  title: string;
  description: string;
  image: string;
  span: string;
};

const SCENES: Scene[] = [
  {
    title: "Area Workshop",
    description:
      "Ruang produksi yang tertata rapi dan terorganisir, memisahkan area cetak, pengeringan, dan finishing agar alur kerja tetap efisien.",
    image: U("photo-1567696911980-2eed69a46042"),
    span: "col-span-2 lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Mesin DTF",
    description:
      "Printer Direct-to-Film untuk cetak full-color dengan detail tajam dan warna konsisten di setiap produksi.",
    image: U("photo-1581092918056-0c4c3acd3789"),
    span: "col-span-1",
  },
  {
    title: "Meja Rotary Manual",
    description:
      "Rotary press manual presisi untuk sablon multi-warna dengan registrasi yang akurat.",
    image: U("photo-1565043589221-1a6fd9ae45c7"),
    span: "col-span-1",
  },
  {
    title: "Proses Penyablonan",
    description:
      "Tim kami menarik rakel secara manual — teknik yang menentukan ketebalan tinta dan ketajaman hasil cetak.",
    image: U("photo-1516110833967-0b5716ca1387"),
    span: "col-span-2",
  },
  {
    title: "Quality Control",
    description:
      "Setiap potong diperiksa satu per satu: ketepatan posisi desain, kerapatan warna, dan hasil curing sebelum dikemas.",
    image: U("photo-1595246140625-573b715d11dc"),
    span: "col-span-1 lg:col-span-2",
  },
  {
    title: "Curing & Finishing",
    description:
      "Pengeringan dengan suhu terkontrol memastikan tinta matang sempurna sehingga sablon tahan cuci berkali-kali.",
    image: U("photo-1526406915894-7bcd65f60845"),
    span: "col-span-1 lg:col-span-2",
  },
];

export default function BehindTheScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const reveal = () =>
    `transition-all duration-700 ease-out ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`;

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div
          className={`mb-10 md:mb-14 max-w-2xl ${reveal()}`}
          style={{ transitionDelay: "0ms" }}
        >
          <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-5">
            Behind The Scene.
          </h2>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            Kami percaya kualitas lahir dari proses yang transparan. Inilah
            kondisi workshop, peralatan, dan tim kami saat bekerja setiap hari.
          </p>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] lg:auto-rows-[220px] gap-3 md:gap-4">
          {SCENES.map((scene, i) => (
            <figure
              key={scene.title}
              className={`group relative overflow-hidden bg-gray-200 ${scene.span} ${reveal()}`}
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}
            >
              <Image
                src={scene.image}
                alt={scene.title}
                fill
                sizes="(max-width: 1024px) 50vw, 50vw"
                className="object-cover"
              />

              {/* Hover caption */}
              <figcaption className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 bg-gradient-to-t from-black/90 via-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="font-serif font-black text-white text-lg md:text-xl leading-tight">
                  {scene.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-200 leading-relaxed mt-2">
                  {scene.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
