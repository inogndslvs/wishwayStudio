import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Color Separation",
    desc: "Proses pemecahan warna digital menjadi layer fisik yang presisi untuk menjaga integritas desain asli Anda.",
  },
  {
    number: "02",
    title: "Precision Squeegee",
    desc: "Teknik penekanan manual yang memastikan tinta meresap sempurna ke serat kain terdalam.",
  },
  {
    number: "03",
    title: "Thermal Curing",
    desc: "Pengeringan suhu tinggi yang menjamin ketahanan sablon bertahun-tahun tanpa retak.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-8 md:py-12 bg-[#f3f1f1]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-8 md:mb-10">
          <div>
            <h2 className="font-serif font-black text-[24px] md:text-[36px] leading-[0.95]">
              Behind The
            </h2>

            <h2 className="font-serif font-black text-[24px] md:text-[36px] text-fuchsia-600 leading-[0.95]">
              Process.
            </h2>

            <p className="text-gray-600 mt-3 md:mt-4 max-w-lg leading-6 md:leading-7 text-xs md:text-sm">
              Setiap goresan rake dan setiap tetes tinta dikalibrasi untuk
              kesempurnaan.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-3 mt-8 lg:mt-0">
            <button className="w-9 md:w-11 h-9 md:h-11 border border-gray-300 flex items-center justify-center hover:bg-fuchsia-700 hover:text-white transition">
              <ArrowLeft className="w-3 md:w-3.5 h-3 md:h-3.5" />
            </button>

            <button className="w-9 md:w-11 h-9 md:h-11 border border-gray-300 flex items-center justify-center hover:bg-fuchsia-700 hover:text-white transition">
              <ArrowRight className="w-3 md:w-3.5 h-3 md:h-3.5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-start lg:items-center">
          {/* Steps */}
          <div className="space-y-6 md:space-y-7">
            {processSteps.map((item, index) => (
              <div key={index}>
                <h1 className="text-xl md:text-3xl font-black text-[rgba(255,0,255,0.2)] font-serif">
                  {item.number}
                </h1>

                <h3 className="uppercase tracking-[2px] text-xs md:text-sm font-black mt-2 md:mt-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-5 md:leading-6 mt-2 md:mt-3 text-[11px] md:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop"
              alt="Printing"
              width={700}
              height={700}
              className="w-full h-[220px] md:h-[320px] object-cover"
            />

            {/* Floating Quote */}
            <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 bg-white p-3 md:p-4 shadow-lg max-w-xs">
              <p className="italic text-gray-500 leading-5 md:leading-6 text-[9px] md:text-xs">
                "Kualitas bukan sekadar hasil akhir, tapi dedikasi pada setiap
                layer."
              </p>

              <p className="uppercase tracking-[2px] text-[7px] md:text-[8px] mt-2 md:mt-3 text-fuchsia-700 font-bold">
                — Head Production
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
