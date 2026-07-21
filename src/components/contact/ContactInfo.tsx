"use client";

import { Mail, MapPin, Phone, Clock3, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "6281234567890";
const WHATSAPP_MESSAGE =
  "Halo Wishway Studio, saya ingin bertanya tentang layanan sablon.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export default function ContactInfo() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* WhatsApp CTA */}
          <div className="col-span-12 lg:col-span-5 bg-fuchsia-700 rounded-sm p-8 md:p-10 flex flex-col justify-between">
            <div>
              <MessageCircle size={34} strokeWidth={1.8} className="text-white" />

              <h2 className="mt-8 md:mt-10 font-serif text-3xl md:text-4xl text-white">
                Chat via WhatsApp
              </h2>

              <p className="mt-4 text-sm md:text-base text-fuchsia-100 leading-7">
                Cara tercepat menghubungi kami. Ceritakan kebutuhan produksi
                Anda, tim kami akan membalas secepatnya.
              </p>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-center bg-white text-fuchsia-700 hover:bg-fuchsia-50 transition uppercase tracking-[2px] text-[11px] md:text-xs font-bold px-8 py-4 w-full sm:w-fit"
            >
              Mulai Chat Sekarang
            </a>
          </div>

          {/* Info cards */}
          <div className="col-span-12 lg:col-span-7 grid gap-6 sm:grid-cols-2">
            <div className="bg-neutral-100 rounded-sm p-8">
              <MapPin size={28} className="text-fuchsia-700" strokeWidth={1.8} />
              <p className="mt-6 text-xs uppercase tracking-widest text-neutral-400">
                Alamat Studio
              </p>
              <p className="mt-2 leading-7 text-neutral-700 text-sm">
                Jl. Industri No. 42, Karanganyar, Surakarta, Jawa Tengah 57128
              </p>
            </div>

            <div className="bg-neutral-100 rounded-sm p-8">
              <Phone size={28} className="text-fuchsia-700" strokeWidth={1.8} />
              <p className="mt-6 text-xs uppercase tracking-widest text-neutral-400">
                Telepon / WhatsApp
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-neutral-700 hover:text-fuchsia-700 transition"
              >
                +62 812-3456-7890
              </a>
            </div>

            <div className="bg-neutral-100 rounded-sm p-8">
              <Mail size={28} className="text-fuchsia-700" strokeWidth={1.8} />
              <p className="mt-6 text-xs uppercase tracking-widest text-neutral-400">
                Email
              </p>
              <a
                href="mailto:info@wishway.com"
                className="mt-2 block text-sm text-neutral-700 hover:text-fuchsia-700 transition"
              >
                info@wishway.com
              </a>
            </div>

            <div className="bg-neutral-100 rounded-sm p-8">
              <Clock3 size={28} className="text-fuchsia-700" strokeWidth={1.8} />
              <p className="mt-6 text-xs uppercase tracking-widest text-neutral-400">
                Jam Operasional
              </p>
              <p className="mt-2 text-sm text-neutral-700 leading-7">
                Senin - Sabtu: 09.00 - 18.00
                <br />
                Minggu: Tutup
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
