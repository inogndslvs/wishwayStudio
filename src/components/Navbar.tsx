"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full border-b border-gray-200 bg-[#f5f3f3] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3 flex-shrink-0"
        >
          <Image
            src="/logo.svg"
            alt="Wishway Logo"
            width={40}
            height={40}
            className="h-8 sm:h-10 w-auto"
          />
          <h1 className="text-lg sm:text-2xl md:text-3xl font-black text-fuchsia-700 font-serif">
            Wishway Studios
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-10 lg:gap-14 text-[10px] lg:text-[11px] tracking-[2px] lg:tracking-[3px] uppercase">
          <Link
            href="/"
            className={
              isActive("/")
                ? "text-fuchsia-700 border-b border-fuchsia-700 pb-1"
                : "text-gray-600 hover:text-fuchsia-700 transition"
            }
          >
            Beranda
          </Link>
          <Link
            href="/services"
            className={
              isActive("/services")
                ? "text-fuchsia-700 border-b border-fuchsia-700 pb-1"
                : "text-gray-600 hover:text-fuchsia-700 transition"
            }
          >
            Layanan
          </Link>
          <Link
            href="/portfolio"
            className={
              isActive("/portfolio")
                ? "text-fuchsia-700 border-b border-fuchsia-700 pb-1"
                : "text-gray-600 hover:text-fuchsia-700 transition"
            }
          >
            Portfolio
          </Link>
          <Link
            href="/about"
            className={
              isActive("/about")
                ? "text-fuchsia-700 border-b border-fuchsia-700 pb-1"
                : "text-gray-600 hover:text-fuchsia-700 transition"
            }
          >
            Tentang Kami
          </Link>
        </nav>

        {/* Desktop Button */}
        <button className="hidden lg:block bg-fuchsia-700 hover:bg-fuchsia-800 transition text-white text-[10px] lg:text-[11px] tracking-[2px] uppercase px-6 lg:px-8 py-3 lg:py-4 flex-shrink-0">
          Hubungi Kami
        </button>

        {/* Mobile Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden flex-shrink-0 p-2 text-gray-600 hover:text-fuchsia-700 transition"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-[#f5f3f3] animate-in fade-in slide-in-from-top-2">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 flex flex-col gap-1">
            <Link
              href="/"
              onClick={closeMenu}
              className={`px-4 py-3 rounded-sm text-sm tracking-[2px] uppercase transition ${
                isActive("/")
                  ? "bg-fuchsia-700 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-fuchsia-700"
              }`}
            >
              Beranda
            </Link>
            <Link
              href="/services"
              onClick={closeMenu}
              className={`px-4 py-3 rounded-sm text-sm tracking-[2px] uppercase transition ${
                isActive("/services")
                  ? "bg-fuchsia-700 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-fuchsia-700"
              }`}
            >
              Layanan
            </Link>
            <Link
              href="/portfolio"
              onClick={closeMenu}
              className={`px-4 py-3 rounded-sm text-sm tracking-[2px] uppercase transition ${
                isActive("/portfolio")
                  ? "bg-fuchsia-700 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-fuchsia-700"
              }`}
            >
              Portfolio
            </Link>
            <Link
              href="/about"
              onClick={closeMenu}
              className={`px-4 py-3 rounded-sm text-sm tracking-[2px] uppercase transition ${
                isActive("/about")
                  ? "bg-fuchsia-700 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-fuchsia-700"
              }`}
            >
              Tentang Kami
            </Link>
            <button className="w-full mt-2 bg-fuchsia-700 hover:bg-fuchsia-800 transition text-white text-sm tracking-[2px] uppercase px-4 py-3">
              Hubungi Kami
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
