const brands = [
  "VOLT",
  "OUTSIDE",
  "ART.CO",
  "REBEL",
  "NOMAD",
  "MUSE",
  "Aura",
  "DASH",
  "SENSE",
  "CORE",
  "URBAN",
  "KINETIC",
];

const topRow = brands.slice(0, 6);
const bottomRow = brands.slice(6, 12);

export default function ClientSection() {
  return (
    <section className="py-12 md:py-16 bg-[#f6f4f4]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-8 md:mb-10">
          <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl">
            Klien Kami.
          </h2>
        </div>

        {/* Brand Grid with Animation */}
        <div className="space-y-0">
          {/* Top Row - Scroll Left */}
          <div className="overflow-hidden border border-gray-200 border-b-0">
            <div className="animate-scroll-left flex">
              {[...topRow, ...topRow].map((brand, index) => (
                <div
                  key={index}
                  className="border border-gray-200 border-t-0 border-b-0 border-l-0 h-14 sm:h-16 md:h-20 lg:h-24 flex items-center justify-center text-gray-500 font-serif text-[10px] sm:text-xs md:text-sm lg:text-lg font-bold whitespace-nowrap px-2 sm:px-3 md:px-4 lg:px-6 flex-shrink-0 w-1/4 sm:w-1/5 md:w-1/6"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row - Scroll Right */}
          <div className="overflow-hidden border border-gray-200">
            <div className="animate-scroll-right flex">
              {[...bottomRow, ...bottomRow].map((brand, index) => (
                <div
                  key={index}
                  className="border border-gray-200 border-t-0 border-b-0 border-l-0 h-14 sm:h-16 md:h-20 lg:h-24 flex items-center justify-center text-gray-500 font-serif text-[10px] sm:text-xs md:text-sm lg:text-lg font-bold whitespace-nowrap px-2 sm:px-3 md:px-4 lg:px-6 flex-shrink-0 w-1/4 sm:w-1/5 md:w-1/6"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
