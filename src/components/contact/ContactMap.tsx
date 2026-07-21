export default function ContactMap() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-8 md:mb-12 max-w-2xl">
          <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-5">
            Lokasi Studio.
          </h2>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            Jl. Industri No. 42, Karanganyar, Surakarta, Jawa Tengah 57128.
            Silakan mampir untuk konsultasi langsung di workshop kami.
          </p>
        </div>

        <div className="border-[4px] md:border-[6px] border-[rgba(255,0,255,0.15)]">
          <iframe
            src="https://www.google.com/maps?q=Jl.+Industri+No.+42,+Karanganyar,+Surakarta,+Jawa+Tengah+57128&output=embed"
            width="100%"
            height="420"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Wishway Studio"
          />
        </div>
      </div>
    </section>
  );
}
