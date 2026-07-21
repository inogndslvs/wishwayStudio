"use client";

import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Hendra Wijaya",
    role: "Creative Director, Moda Collective",
    text: '"Wishway adalah partner kunci di balik kesuksesan peluncuran koleksi Summer 2023 kami. Detail teksturnya luar biasa."',
  },
  {
    name: "Santi Pertiwi",
    role: "Founder, Urban Archive",
    text: '"Satu-satunya studio yang berani mengeksekusi desain rumit kami dengan presisi warna 99% akurat sesuai mockup."',
  },
  {
    name: "Budi Santoso",
    role: "Manager, Eternal Youth",
    text: '"Layanan mereka melebihi ekspektasi. Bukan sekadar vendor sablon, tapi konsultan produksi yang sangat berwawasan."',
  },
  {
    name: "Rina Kusuma",
    role: "CEO, Threads & Co",
    text: '"Waktu produksi cepat tanpa mengorbankan kualitas. Tim Wishway sangat responsif dan selalu siap memberikan solusi kreatif."',
  },
  {
    name: "Fajar Hermanto",
    role: "Founder, Streetwear Lab",
    text: '"Hasil printing mereka konsisten dan tahan lama. Pelanggan kami sangat puas dengan durabilitas produk yang dihasilkan."',
  },
  {
    name: "Dewi Lestari",
    role: "Marketing Manager, Fashion Forward",
    text: '"Kolaborasi dengan Wishway membawa brand kami ke level berikutnya. Saran desain mereka sangat berharga dan profesional."',
  },
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [itemsPerView, setItemsPerView] = useState(3);

  // Detect screen size and set items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2); // Tablet
      } else {
        setItemsPerView(3); // Desktop/Laptop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goToPrevious = () => {
    setDirection("prev");
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - itemsPerView : prevIndex - 1,
    );
  };

  const goToNext = () => {
    setDirection("next");
    setCurrentIndex((prevIndex) =>
      prevIndex >= testimonials.length - itemsPerView ? 0 : prevIndex + 1,
    );
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? "next" : "prev");
    setCurrentIndex(index);
  };

  const visibleTestimonials = Array.from(
    { length: itemsPerView },
    (_, i) => testimonials[(currentIndex + i) % testimonials.length],
  );

  return (
    <section className="">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-8 my-6 sm:my-8 md:my-12 lg:my-36">
        <h2 className="text-center font-serif font-black text-[20px] sm:text-[28px] md:text-[36px] leading-[1] mb-6 sm:mb-8 md:mb-12">
          Apa Kata <span className="text-fuchsia-600">Klien Kami.</span>
        </h2>

        {/* Carousel */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4">
          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="flex-shrink-0 w-9 sm:w-11 md:w-12 h-9 sm:h-11 md:h-12 border border-gray-300 flex items-center justify-center hover:bg-fuchsia-700 hover:text-white hover:border-fuchsia-700 transition rounded-sm"
          >
            <ChevronLeft className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6" />
          </button>

          {/* Testimonials Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 overflow-hidden">
            {visibleTestimonials.map((testimonial) => {
              const animationClass =
                direction === "next"
                  ? "animate-slide-in-right"
                  : "animate-slide-in-left";
              return (
                <div
                  key={`${testimonial.name}-${currentIndex}`}
                  className={`bg-white border-t-4 border-fuchsia-700 p-3 sm:p-4 md:p-5 lg:p-6 shadow-sm md:shadow-md transition-all duration-500 flex flex-col rounded-sm ${animationClass}`}
                >
                  {/* Stars */}
                  <div className="flex gap-0.5 text-fuchsia-700 mb-2 sm:mb-3 md:mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 sm:w-3.5 md:w-4 h-3 sm:h-3.5 md:h-4 fill-fuchsia-700"
                      />
                    ))}
                  </div>

                  <p className="text-gray-600 leading-5 sm:leading-6 md:leading-7 text-[11px] sm:text-[12px] md:text-[13px] lg:text-sm flex-1 mb-3 sm:mb-4 md:mb-5 line-clamp-4 sm:line-clamp-none">
                    {testimonial.text}
                  </p>

                  <div className="mt-auto">
                    <h4 className="uppercase tracking-widest text-[10px] sm:text-[11px] md:text-[12px] font-black leading-tight">
                      {testimonial.name}
                    </h4>

                    <p className="uppercase tracking-wide text-[8px] sm:text-[9px] md:text-[10px] text-gray-400 mt-1 leading-tight">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="flex-shrink-0 w-9 sm:w-11 md:w-12 h-9 sm:h-11 md:h-12 border border-gray-300 flex items-center justify-center hover:bg-fuchsia-700 hover:text-white hover:border-fuchsia-700 transition rounded-sm"
          >
            <ChevronRight className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6" />
          </button>
        </div>

        {/* Dot Navigation */}
        <div className="flex justify-center gap-2 mt-4 sm:mt-6 md:mt-8">
          {[...Array(Math.ceil(testimonials.length / itemsPerView))].map(
            (_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full transition ${
                  index === currentIndex
                    ? "bg-fuchsia-700"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
