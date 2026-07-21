"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, BadgeCheck, Zap } from "lucide-react";

export default function WhySection() {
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
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const reveal = () =>
    `transition-all duration-700 ease-out ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`;

  const delay = (i: number) => ({ transitionDelay: `${i * 120}ms` });

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div
          className={`mb-10 md:mb-14 ${reveal()}`}
          style={delay(0)}
        >
          <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl">
            Mengapa Wishway?
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
          {/* Card 1 - Produksi Cepat */}
          <div
            className={`group bg-white hover:shadow-xl hover:-translate-y-1 p-7 md:p-9 lg:col-span-5 min-h-[240px] md:min-h-[280px] border border-gray-100 flex flex-col ${reveal()}`}
            style={delay(1)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-fuchsia-700/10 mb-6 group-hover:bg-fuchsia-700 transition-colors duration-300">
              <Zap className="text-fuchsia-700 group-hover:text-white w-6 h-6 transition-colors duration-300" />
            </div>

            <h3 className="font-serif font-black text-xl md:text-2xl mb-3">
              Produksi Cepat
            </h3>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Sistem manajemen workflow yang terintegrasi memastikan pesanan
              Anda selesai tepat waktu tanpa kompromi kualitas.
            </p>
          </div>

          {/* Card 2 - Detail Presisi */}
          <div
            className={`group bg-white hover:shadow-xl hover:-translate-y-1 p-7 md:p-9 lg:col-span-7 min-h-[240px] md:min-h-[280px] border border-gray-100 flex flex-col justify-center ${reveal()}`}
            style={delay(2)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-fuchsia-700/10 mb-6 group-hover:bg-fuchsia-700 transition-colors duration-300">
              <Compass className="text-fuchsia-700 group-hover:text-white w-6 h-6 transition-colors duration-300" />
            </div>

            <h3 className="font-serif font-black text-xl md:text-2xl mb-3">
              Detail Presisi
            </h3>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-lg">
              Penggunaan screen mesh tinggi dan teknik separasi warna mutakhir
              untuk reproduksi desain yang akurat hingga detail terkecil.
            </p>
          </div>

          {/* Card 3 - Ketahanan */}
          <div
            className={`group bg-[#f5f3f3] hover:shadow-xl hover:-translate-y-1 p-7 md:p-9 lg:col-span-7 min-h-[240px] md:min-h-[260px] border border-gray-100 flex flex-col justify-center ${reveal()}`}
            style={delay(3)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-fuchsia-700/10 mb-6 group-hover:bg-fuchsia-700 transition-colors duration-300">
              <BadgeCheck className="text-fuchsia-700 group-hover:text-white w-6 h-6 transition-colors duration-300" />
            </div>

            <h3 className="font-serif font-black text-xl md:text-2xl mb-3">
              Ketahanan Luar Biasa
            </h3>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl">
              Tinta Plastisol &amp; Water-based premium yang telah diuji cuci
              ratusan kali. Warna tetap tajam, tekstur tetap lentur.
            </p>
          </div>

          {/* Card 4 - Stat */}
          <div
            className={`group bg-fuchsia-700 hover:shadow-xl hover:-translate-y-1 lg:col-span-5 min-h-[240px] md:min-h-[260px] flex items-center justify-center ${reveal()}`}
            style={delay(4)}
          >
            <div className="text-center">
              <h2 className="text-white font-black text-5xl md:text-6xl lg:text-7xl font-serif leading-none group-hover:scale-110 transition-transform duration-300">
                100%
              </h2>
              <p className="uppercase tracking-[3px] text-[10px] md:text-xs text-white/90 mt-4">
                Quality Control
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
