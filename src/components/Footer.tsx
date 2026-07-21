import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#f5f3f3] border-t border-gray-200">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">
          {/* Column 1 - Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.svg"
                alt="Wishway Logo"
                width={40}
                height={40}
                className="h-8 w-auto"
              />
              <h3 className="font-serif font-black text-base md:text-lg text-fuchsia-700">
                Wishway Studio
              </h3>
            </div>

            <p className="text-[11px] md:text-xs text-gray-600 leading-6 mb-5">
              Studio sablon premium yang menghadirkan solusi cetak saring
              berkualitas tinggi untuk fashion dan seni.
            </p>

            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 bg-[rgba(255,0,255,0.1)] hover:bg-[rgba(255,0,255,0.2)] rounded-sm flex items-center justify-center transition text-sm font-bold text-fuchsia-700"
                title="Instagram"
              >
                IG
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[rgba(255,0,255,0.1)] hover:bg-[rgba(255,0,255,0.2)] rounded-sm flex items-center justify-center transition text-sm font-bold text-fuchsia-700"
                title="Facebook"
              >
                f
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[rgba(255,0,255,0.1)] hover:bg-[rgba(255,0,255,0.2)] rounded-sm flex items-center justify-center transition text-sm font-bold text-fuchsia-700"
                title="Twitter"
              >
                X
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[rgba(255,0,255,0.1)] hover:bg-[rgba(255,0,255,0.2)] rounded-sm flex items-center justify-center transition text-sm font-bold text-fuchsia-700"
                title="LinkedIn"
              >
                in
              </a>
            </div>
          </div>

          {/* Column 2 - Navigation */}
          <div>
            <h4 className="font-serif font-black text-sm text-fuchsia-700 mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2 text-[11px] md:text-xs">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Layanan & Produk
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h4 className="font-serif font-black text-sm text-fuchsia-700 mb-4">
              Layanan
            </h4>
            <ul className="space-y-2 text-[11px] md:text-xs">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Sablon Kaos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Printing Digital
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Desain Grafis
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Merchandise
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  Branding
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div>
            <h4 className="font-serif font-black text-sm text-fuchsia-700 mb-4">
              Kontak
            </h4>
            <div className="space-y-3 text-[11px] md:text-xs">
              <div className="flex gap-3">
                <MapPin
                  size={16}
                  className="text-fuchsia-700 flex-shrink-0 mt-0.5"
                />
                <p className="text-gray-600">
                  Jl. Industri No. 42, Karanganyar, Surakarta, Jawa Tengah 57128
                </p>
              </div>
              <div className="flex gap-3">
                <Phone
                  size={16}
                  className="text-fuchsia-700 flex-shrink-0 mt-0.5"
                />
                <a
                  href="tel:+62281-123456"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  +62-281-123456
                </a>
              </div>
              <div className="flex gap-3">
                <Mail
                  size={16}
                  className="text-fuchsia-700 flex-shrink-0 mt-0.5"
                />
                <a
                  href="mailto:info@wishway.com"
                  className="text-gray-600 hover:text-fuchsia-700 transition"
                >
                  info@wishway.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Footer Bottom */}
        <div className="pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] md:text-xs text-gray-600 text-center md:text-left">
            © 2024 Wishway Studio. All rights reserved. | Designed with ❤️
          </p>
          <div className="flex gap-6 text-[10px] md:text-xs">
            <a
              href="#"
              className="text-gray-600 hover:text-fuchsia-700 transition"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-fuchsia-700 transition"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-fuchsia-700 transition"
            >
              Kebijakan Layanan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
