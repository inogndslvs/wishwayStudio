# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Wishway Studio — company profile website untuk studio sablon/screen printing. Konten berbahasa Indonesia (`lang="id"`). Stack: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS 3, lucide-react.

## Commands

```bash
npm run dev     # development server (http://localhost:3000)
npm run build   # production build
npm run start   # serve production build
npm run lint    # next lint
```

Tidak ada test suite di project ini.

## Architecture

Pola utama: setiap halaman di `src/app/<route>/page.tsx` hanyalah komposisi section components — semua markup/konten ada di `src/components/`, dikelompokkan per halaman:

- `src/components/home/` → dipakai `src/app/page.tsx`
- `src/components/services/` → `src/app/services/page.tsx`
- `src/components/portfolio/` → `src/app/portfolio/page.tsx`
- `src/components/about/` → `src/app/about/page.tsx`

Saat menambah section baru, ikuti pola ini: buat komponen di folder halaman terkait, lalu impor di `page.tsx`-nya.

Komponen lintas halaman:
- `Navbar.tsx` — dirender global di `src/app/layout.tsx` (sticky, hamburger menu di mobile).
- `Footer.tsx` — TIDAK di layout; diimpor manual di akhir setiap halaman.
- `CTASection` dari `home/` juga di-reuse oleh halaman services.

Catatan status:
- `/contact` masih placeholder (belum di-develop).
- `src/components/HeroSection.tsx` (di root components) adalah sisa lama; versi yang dipakai adalah `src/components/home/HeroSection.tsx`.

## Styling Conventions

- Aksen brand: fuchsia. Di `tailwind.config.ts`, semua shade `fuchsia.500–800` di-override ke `#ff00ff` (jadi variasi shade untuk hover saat ini tidak menghasilkan perbedaan warna).
- Font: Montserrat (body) + Bebas Neue (class `.font-akira`), diimpor via Google Fonts di `src/app/globals.css`. Heading umumnya memakai `font-serif font-black`.
- Gaya khas: teks uppercase dengan letter-spacing lebar (`tracking-[2px]`/`[3px]`), tombol tanpa border-radius.
- Background halaman di-set per halaman lewat class di elemen `<main>` masing-masing `page.tsx` (mis. `bg-[#f7e8f4]`, `bg-[#f5f3f3]`).

## Images

Gambar eksternal berasal dari Unsplash; `images.unsplash.com` sudah terdaftar di `remotePatterns` pada `next.config.js`. Aset lokal di `public/` (`logo.svg`, dll). Selalu pakai `next/image`.
