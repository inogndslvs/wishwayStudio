import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "6281234567890";
const WHATSAPP_MESSAGE =
  "Halo Wishway Studio, saya ingin konsultasi untuk kebutuhan produksi sablon.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export default function CTASection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <Image
        src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2000&auto=format&fit=crop"
        alt="Studio produksi Wishway"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-700/95 via-fuchsia-800/90 to-black/90" />

      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-40 -mt-40" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full -ml-40 -mb-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left — Message */}
          <div className="text-white">

            <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-5">
              Wujudkan Karya Anda Bersama Kami.
            </h2>

            <div className="w-16 h-1 bg-white/70 mb-6" />

            <p className="text-sm md:text-base text-fuchsia-50 max-w-md leading-relaxed">
              Konsultasi gratis, respon cepat. Ceritakan kebutuhan produksi
              sablon Anda, tim kami siap membantu dari desain hingga jadi.
            </p>
          </div>

          {/* Right — Action Card */}
          <div className="bg-white p-7 md:p-10 shadow-2xl">
            <h3 className="font-serif font-black text-2xl md:text-3xl text-[#2c2c2c] mb-2">
              Konsultasi Gratis
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-7">
              Hubungi kami langsung lewat WhatsApp untuk penawaran dan estimasi
              harga tanpa biaya.
            </p>

            {/* Primary — WhatsApp */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 bg-fuchsia-700 text-white border-2 border-fuchsia-700 hover:bg-white hover:text-fuchsia-700 transition-all duration-300 uppercase tracking-[2px] text-[11px] md:text-xs font-bold px-6 py-4 w-full"
            >
              <MessageCircle className="w-5 h-5" />
              Chat via WhatsApp
            </a>

            {/* Secondary — Contact page */}
            <Link
              href="/portfolio"
              className="group flex items-center justify-center gap-2 mt-3 border-2 border-gray-300 text-[#2c2c2c] hover:border-fuchsia-700 hover:text-fuchsia-700 transition-all duration-300 uppercase tracking-[2px] text-[11px] md:text-xs font-bold px-6 py-4 w-full"
            >
              Lihat Portofolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            {/* Quick call */}
            <a
              href="tel:+6281234567890"
              className="flex items-center justify-center gap-2 mt-5 text-gray-500 hover:text-fuchsia-700 transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              +62 812-3456-7890
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
