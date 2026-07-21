"use client";

import { Mail, MapPin, Phone, Clock3 } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT */}
          <div className="rounded-sm bg-neutral-50 p-8 md:p-10 lg:col-span-7">
            <h2 className="font-serif text-4xl md:text-6xl text-neutral-900">
              Mulai Proyek Anda
            </h2>

            <form className="mt-12 space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block text-xs uppercase tracking-widest text-neutral-400">
                    Nama Lengkap
                  </label>

                  <input
                    type="text"
                    placeholder="Masukkan nama anda"
                    className="h-14 w-full border border-neutral-200 bg-white px-5 outline-none transition focus:border-fuchsia-600"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs uppercase tracking-widest text-neutral-400">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="email@studio.com"
                    className="h-14 w-full border border-neutral-200 bg-white px-5 outline-none transition focus:border-fuchsia-600"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-xs uppercase tracking-widest text-neutral-400">
                  Jenis Layanan
                </label>

                <select className="h-14 w-full border border-neutral-200 bg-white px-5 outline-none focus:border-fuchsia-600">
                  <option>Screen Printing High-End</option>
                  <option>Custom Apparel</option>
                  <option>Merchandise</option>
                  <option>Brand Identity</option>
                </select>
              </div>

              <div>
                <label className="mb-3 block text-xs uppercase tracking-widest text-neutral-400">
                  Pesan Anda
                </label>

                <textarea
                  rows={6}
                  placeholder="Ceritakan konsep desain atau kebutuhan produksi Anda..."
                  className="w-full resize-none border border-neutral-200 bg-white p-5 outline-none focus:border-fuchsia-600"
                />
              </div>

              <button
                type="submit"
                className="bg-fuchsia-700 px-10 py-4 text-sm font-medium uppercase tracking-[3px] text-white transition hover:bg-fuchsia-800"
              >
                Kirim Permintaan
              </button>
            </form>
          </div>

          {/* RIGHT */}
          <div className="space-y-6 lg:col-span-5">
            {/* CONTACT */}
            <div className="bg-neutral-100 p-10">
              <h3 className="font-serif text-4xl">Hubungi Kami</h3>

              <div className="mt-10 space-y-8">
                <div className="flex gap-4">
                  <MapPin size={20} className="mt-1 text-fuchsia-700" />

                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-400">
                      Studio Address
                    </p>

                    <p className="mt-2 leading-7 text-neutral-700">
                      Jl. Industri Kreatif No. 88, Kavling Magenta, Jakarta
                      Selatan 12345
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone size={20} className="mt-1 text-fuchsia-700" />

                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-400">
                      WhatsApp Business
                    </p>

                    <p className="mt-2 text-neutral-700">+62 812 3456 7890</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail size={20} className="mt-1 text-fuchsia-700" />

                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-400">
                      Email Inquiry
                    </p>

                    <p className="mt-2 text-neutral-700">
                      hello@wishwaystudio.art
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* OPENING HOURS */}
            <div className="relative flex h-[340px] items-center justify-center overflow-hidden bg-neutral-300">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border-[6px] border-white/80">
                <Clock3 size={60} className="text-fuchsia-700" />
              </div>

              <div className="absolute bottom-6 left-6 bg-white px-5 py-3 shadow">
                <p className="text-xs uppercase tracking-[2px] text-fuchsia-700">
                  Buka Setiap Hari: 09:00 - 20:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
