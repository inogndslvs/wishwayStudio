"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, Sparkles, Users, Microscope } from "lucide-react";

export default function VisionMission() {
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
        <div className={`mb-10 md:mb-14 ${reveal()}`} style={delay(0)}>
          <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl">
            Visi &amp; Misi.
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
          {/* Visi */}
          <div
            className={`group bg-fuchsia-700 hover:shadow-xl hover:-translate-y-1 p-7 md:p-9 sm:col-span-2 lg:col-span-7 min-h-[240px] md:min-h-[280px] flex flex-col justify-center ${reveal()}`}
            style={delay(1)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white/15 mb-6 group-hover:bg-white/25 transition-colors duration-300">
              <Eye className="w-6 h-6 text-white" />
            </div>

            <h3 className="font-serif font-black text-white text-2xl md:text-3xl mb-3">
              Visi Kami
            </h3>

            <p className="text-sm md:text-base text-fuchsia-50 leading-relaxed max-w-xl">
              Menjadi episentrum produksi fashion artistik yang mendorong batas
              kreativitas melalui teknologi sablon tercanggih dan keahlian tangan
              manusia.
            </p>
          </div>

          {/* Misi 01 */}
          <div
            className={`group bg-white hover:shadow-xl hover:-translate-y-1 p-7 md:p-9 lg:col-span-5 min-h-[240px] md:min-h-[280px] border border-gray-100 flex flex-col justify-center ${reveal()}`}
            style={delay(2)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-fuchsia-700/10 mb-6 group-hover:bg-fuchsia-700 transition-colors duration-300">
              <Sparkles className="text-fuchsia-700 group-hover:text-white w-6 h-6 transition-colors duration-300" />
            </div>

            <h3 className="font-serif font-black text-xl md:text-2xl mb-3">
              Misi No. 01
            </h3>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Kualitas tanpa kompromi pada setiap tetes tinta, dari persiapan
              screen hingga finishing akhir.
            </p>
          </div>

          {/* Misi 02 */}
          <div
            className={`group bg-white hover:shadow-xl hover:-translate-y-1 p-7 md:p-9 lg:col-span-5 min-h-[240px] md:min-h-[260px] border border-gray-100 flex flex-col justify-center ${reveal()}`}
            style={delay(3)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-fuchsia-700/10 mb-6 group-hover:bg-fuchsia-700 transition-colors duration-300">
              <Users className="text-fuchsia-700 group-hover:text-white w-6 h-6 transition-colors duration-300" />
            </div>

            <h3 className="font-serif font-black text-xl md:text-2xl mb-3">
              Misi No. 02
            </h3>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Membangun ekosistem kolaboratif bersama brand lokal, komunitas,
              dan pelaku kreatif di sekitar kami.
            </p>
          </div>

          {/* Misi 03 */}
          <div
            className={`group bg-[#f5f3f3] hover:shadow-xl hover:-translate-y-1 p-7 md:p-9 lg:col-span-7 min-h-[240px] md:min-h-[260px] border border-gray-100 flex flex-col justify-center ${reveal()}`}
            style={delay(4)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-fuchsia-700/10 mb-6 group-hover:bg-fuchsia-700 transition-colors duration-300">
              <Microscope className="text-fuchsia-700 group-hover:text-white w-6 h-6 transition-colors duration-300" />
            </div>

            <h3 className="font-serif font-black text-xl md:text-2xl mb-3">
              Misi No. 03
            </h3>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl">
              Inovasi berkelanjutan dalam teknik pemisahan warna serta
              penggunaan material yang lebih ramah lingkungan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
