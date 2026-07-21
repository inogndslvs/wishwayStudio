const processSteps = [
  {
    no: "01",
    title: "Konsultasi",
    description: "Tahap awal mendiskusikan konsep dan kebutuhan spesifik Anda.",
  },
  {
    no: "02",
    title: "Desain & Approval",
    description:
      "Visualisasi ide dan persetujuan desain sebelum naik produksi.",
  },
  {
    no: "03",
    title: "Produksi",
    description:
      "Eksekusi cetak saring dengan presisi dan quality control ketat.",
  },
  {
    no: "04",
    title: "Finishing & Pengiriman",
    description:
      "Tahap akhir pembersihan, packaging, dan pengiriman ke lokasi.",
  },
];

export default function ServiceProcess() {
  return (
    <section className="bg-[#232323] text-white py-16 md:py-24 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-80 h-full bg-fuchsia-900/20 skew-x-[-12deg]"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="mb-12 md:mb-16">
          <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl">
            Proses Kerja Kami.
          </h2>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          {processSteps.map((item, index) => (
            <div
              key={index}
              className="border-l-4 border-fuchsia-700 pl-6 md:pl-8"
            >
              <div className="font-serif font-black text-5xl md:text-6xl lg:text-7xl text-fuchsia-700 mb-4 md:mb-6">
                {item.no}
              </div>

              <h3 className="font-serif font-black text-lg md:text-xl lg:text-2xl uppercase tracking-[2px] mb-3 md:mb-4">
                {item.title}
              </h3>

              <p className="text-gray-300 text-sm md:text-base leading-7 md:leading-8">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
