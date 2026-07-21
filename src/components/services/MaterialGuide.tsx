import Image from "next/image";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=600&auto=format&fit=crop`;

type Fabric = {
  name: string;
  weight: string;
  character: string;
  bestFor: string;
  image: string;
};

const FABRICS: Fabric[] = [
  {
    name: "Cotton Combed 30s",
    weight: "140–160 gsm",
    character: "Tipis, ringan, sangat adem",
    bestFor: "Kaos harian & cuaca panas",
    image: U("photo-1620799140408-edc6dcb6d633"),
  },
  {
    name: "Cotton Combed 24s",
    weight: "170–190 gsm",
    character: "Sedang, lembut, nyaman",
    bestFor: "Kaos distro & sablon premium",
    image: U("photo-1523293182086-7651a899d37f"),
  },
  {
    name: "Cotton Combed 20s",
    weight: "200–220 gsm",
    character: "Tebal, kokoh, jatuh rapi",
    bestFor: "Kaos oversize & hoodie ringan",
    image: U("photo-1594938291221-94f18cbb5660"),
  },
  {
    name: "Polyester (PE)",
    weight: "120–160 gsm",
    character: "Cepat kering, ekonomis",
    bestFor: "Kaos promosi & event budget",
    image: U("photo-1591195853828-11db59a44f6b"),
  },
  {
    name: "Dryfit",
    weight: "130–160 gsm",
    character: "Elastis, menyerap keringat, cepat kering",
    bestFor: "Jersey & seragam olahraga",
    image: U("photo-1545231027-637d2f6210f8"),
  },
];

export default function MaterialGuide() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
      {/* Header */}
      <div className="mb-8 md:mb-12 max-w-2xl">
        <h2 className="font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-5">
          Panduan Memilih Bahan.
        </h2>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          Bingung memilih kain? Setiap bahan punya karakter berbeda. Berikut
          perbandingan singkat agar Anda mendapatkan hasil terbaik sesuai
          kebutuhan.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto border border-gray-200 mb-14 md:mb-20">
        <table className="w-full min-w-[640px] border-collapse bg-white">
          <thead>
            <tr className="bg-fuchsia-700 text-white text-left">
              <th className="px-5 py-4 uppercase tracking-[1px] text-[10px] md:text-xs font-bold">
                Bahan
              </th>
              <th className="px-5 py-4 uppercase tracking-[1px] text-[10px] md:text-xs font-bold">
                Gramasi
              </th>
              <th className="px-5 py-4 uppercase tracking-[1px] text-[10px] md:text-xs font-bold">
                Karakter
              </th>
              <th className="px-5 py-4 uppercase tracking-[1px] text-[10px] md:text-xs font-bold">
                Paling Cocok Untuk
              </th>
            </tr>
          </thead>
          <tbody>
            {FABRICS.map((fabric) => (
              <tr
                key={fabric.name}
                className="border-t border-gray-200 hover:bg-fuchsia-700/5 transition-colors"
              >
                <td className="px-5 py-4 font-serif font-black text-base md:text-lg text-[#2c2c2c] whitespace-nowrap">
                  {fabric.name}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">
                  {fabric.weight}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600">
                  {fabric.character}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600">
                  {fabric.bestFor}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Fabric Texture Gallery */}
      <div className="mb-8 md:mb-10">
        <h3 className="font-serif font-black text-2xl md:text-3xl">
          Kenali Tekstur Bahan
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
        {FABRICS.map((fabric) => (
          <figure key={fabric.name}>
            <div className="group relative aspect-square overflow-hidden bg-gray-200">
              <Image
                src={fabric.image}
                alt={`Tekstur kain ${fabric.name}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-serif font-black text-sm md:text-base text-[#2c2c2c] text-center">
              {fabric.name}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
