# PRD — Wishway Studio Website

## 1. Ringkasan Produk

| | |
|---|---|
| **Nama produk** | Wishway Studio Website |
| **Jenis** | Company profile / marketing website |
| **Bisnis** | Studio sablon (screen printing), printing, dan branding |
| **Target pasar** | Klien sablon & merchandise (kaos, apparel) — area Semarang dan sekitarnya |
| **Bahasa** | Indonesia |
| **Status** | Dalam pengembangan (4 dari 5 halaman selesai) |

## 2. Latar Belakang & Tujuan

Wishway Studio membutuhkan kehadiran online untuk memperkenalkan jasa sablon berkualitas tinggi ("Sablon Berkualitas Tinggi" sebagai value proposition utama) dan mengonversi pengunjung menjadi prospek/klien.

**Tujuan utama:**
1. Menampilkan layanan dan hasil kerja (portfolio) secara profesional.
2. Membangun kepercayaan melalui testimoni, proses kerja, dan profil studio.
3. Mendorong pengunjung menghubungi studio (CTA "Hubungi Kami" / "Mulai Produksi").

**Metrik keberhasilan (diusulkan):**
- Jumlah kontak/inquiry yang masuk melalui website.
- Pengunjung membuka halaman Portfolio dan Layanan.
- Website tampil baik di mobile dan desktop (responsive).

## 3. Target Pengguna

- **Pemilik brand clothing / UMKM** yang butuh produksi sablon kaos & merchandise.
- **Event organizer / komunitas / instansi** yang butuh merchandise dalam jumlah tertentu.
- **Individu** yang ingin custom apparel berkualitas premium.

## 4. Ruang Lingkup Halaman

### 4.1 Beranda (`/`) — ✅ Selesai
- **Hero**: headline "Sablon Berkualitas Tinggi", subteks value proposition, CTA "Mulai Produksi" & "Lihat Portfolio", gambar produk unggulan.
- **Why Section**: alasan memilih Wishway Studio.
- **Client Section**: klien/brand yang pernah dilayani.
- **CTA Section**: ajakan menghubungi studio.
- **Footer**.

### 4.2 Layanan (`/services`) — ✅ Selesai
- Hero layanan.
- Grid daftar layanan (sablon, printing, branding).
- Benefits (keunggulan layanan).
- Proses kerja layanan.
- CTA + Footer.

### 4.3 Portfolio (`/portfolio`) — ✅ Selesai
- Hero portfolio.
- Filter kategori portfolio.
- Grid hasil kerja.
- Proses produksi.
- Testimoni klien.

### 4.4 Tentang Kami (`/about`) — ✅ Selesai
- Hero profil studio.
- Visi & Misi.
- Contact section.

### 4.5 Kontak (`/contact`) — ⚠️ Belum di-develop
Kebutuhan minimum:
- Informasi kontak (alamat, telepon/WhatsApp, email, jam operasional).
- Form inquiry (nama, kontak, jenis kebutuhan, pesan) **atau** tombol langsung ke WhatsApp.
- (Opsional) Peta lokasi studio.

### 4.6 Navigasi Global
- **Navbar** (sticky): Beranda, Layanan, Portfolio, Tentang Kami + tombol "Hubungi Kami". Responsive dengan hamburger menu di mobile.
- **Footer**: dirender di setiap halaman.

## 5. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas | Status |
|----|-----------|-----------|--------|
| F1 | Semua halaman responsive (mobile-first sampai desktop) | Wajib | ✅ |
| F2 | Navigasi antar halaman dengan indikator halaman aktif | Wajib | ✅ |
| F3 | Halaman kontak fungsional dengan cara menghubungi yang jelas | Wajib | ⬜ |
| F4 | Tombol "Hubungi Kami" (Navbar & CTA) mengarah ke `/contact` atau WhatsApp | Wajib | ⬜ |
| F5 | Filter portfolio berdasarkan kategori | Sedang | ✅ (UI) |
| F6 | SEO dasar: metadata per halaman, keyword sablon/printing/Jakarta | Sedang | ✅ (global) |
| F7 | Gambar dioptimasi via `next/image` | Sedang | ✅ |

## 6. Kebutuhan Non-Fungsional

- **Performa**: memanfaatkan optimasi bawaan Next.js (static rendering, image optimization).
- **SEO**: metadata deskriptif, konten berbahasa Indonesia, struktur heading semantik.
- **Kompatibilitas**: browser modern, viewport mobile hingga desktop.
- **Maintainability**: arsitektur section-component per halaman (lihat CLAUDE.md).

## 7. Desain & Branding

- **Warna aksen**: fuchsia/magenta (`#ff00ff`) di atas background terang lembut (`#f7e8f4`, `#f5f3f3`).
- **Tipografi**: Montserrat (body), Bebas Neue (display), heading serif tebal.
- **Gaya visual**: uppercase dengan letter-spacing lebar, elemen tegas tanpa border-radius, kesan "Fashion & Art Production".

## 8. Di Luar Ruang Lingkup (Saat Ini)

- Sistem pemesanan/checkout online.
- CMS / admin panel untuk mengelola konten.
- Autentikasi pengguna.
- Multi-bahasa.
- Blog/artikel.

## 9. Backlog / Langkah Selanjutnya

1. **Develop halaman `/contact`** (F3) — prioritas tertinggi. ✅
2. **Hubungkan tombol "Hubungi Kami" & CTA** ke halaman kontak/WhatsApp (F4).
3. Bersihkan komponen sisa (`src/components/HeroSection.tsx` di root).
4. Perbaiki shade fuchsia di Tailwind config agar efek hover terlihat.
5. Ganti gambar Unsplash placeholder dengan foto asli hasil produksi studio.
6. Tambahkan metadata SEO per halaman (title/description khusus untuk Layanan, Portfolio, dll).

## 10. Design System — Acuan Style (dari Halaman Home)

Halaman **Home** dijadikan referensi visual. Semua halaman lain **wajib** mengikuti token & pola di bawah ini agar konsisten. Nilai ditulis sebagai class Tailwind supaya bisa langsung dipakai.

### 10.1 Layout & Container

- **Container standar**: `max-w-7xl mx-auto px-4 md:px-8` — dipakai di semua section.
- **Padding vertikal section**:
  - Section konten (hero, grid, fitur, CTA): `py-16 md:py-24`.
  - Section "band" ringkas (statistik, deretan logo klien): `py-12 md:py-16`.
- **Background halaman** di-set di `<main>` per halaman (mis. `bg-[#f7e8f4]`, `bg-[#f5f3f3]`), ditambah `text-[#2c2c2c] overflow-hidden`.

### 10.2 Tipografi & Hierarki

| Peran | Class | Catatan |
|---|---|---|
| **Headline hero** | `font-serif font-black text-[40px] sm:text-[52px] md:text-[64px] lg:text-[80px] leading-[0.95]` | 1 kata aksen diberi `text-fuchsia-700` |
| **Judul section (H2)** | `font-serif font-black leading-none text-3xl sm:text-4xl md:text-5xl` | seragam di semua section |
| **Judul kartu (H3)** | `font-serif font-black text-xl md:text-2xl` | |
| **Body / paragraf** | `text-sm md:text-base text-gray-600 leading-relaxed` | |
| **Eyebrow / label kecil** | `uppercase tracking-[2px] md:tracking-[3px] text-[10px] md:text-xs font-bold text-fuchsia-700` | opsional |
| **Tag mini** | `uppercase tracking-[2px] text-[10px] font-bold text-fuchsia-700` | |

- **Pola header section**: cukup **judul H2 saja** (tanpa eyebrow/subjudul) agar seragam. Jika perlu deskripsi, tambahkan 1 paragraf body di bawah judul — tapi terapkan pola yang sama di semua section.
- **Font**: heading pakai `font-serif` (di-map ke Bebas Neue), body Montserrat. Hindari ukuran font di bawah `text-[10px]`.

### 10.3 Warna

- **Aksen brand**: selalu token `fuchsia-700` (semua shade `fuchsia-500–800` di-override ke `#ff00ff` di `tailwind.config.ts`). Jangan campur `fuchsia-500/600` untuk aksen yang sama — pakai `fuchsia-700`.
- **Tint muda** (`fuchsia-50/100/200`, atau `bg-fuchsia-700/10`) untuk latar chip/ikon lembut.
- **Teks**: heading `#2c2c2c` (default), body `text-gray-600`, teks di atas bg gelap/fuchsia `text-white` + varian `text-white/80–90`.
- **Section aksen** (mis. band statistik / kartu penutup): `bg-fuchsia-700` dengan teks putih.

### 10.4 Tombol & Hover

Karena semua shade fuchsia identik (`#ff00ff`), **hover tidak boleh mengandalkan perubahan shade** (`hover:bg-fuchsia-800` tidak terlihat). Gunakan **inversi warna** + gerakan:

- **Primary**: `bg-fuchsia-700 text-white border-2 border-fuchsia-700 hover:bg-white hover:text-fuchsia-700 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300`.
- **Secondary (outline)**: `border-2 border-white/gray-300 text-... hover:bg-white hover:text-fuchsia-700` (atau `hover:border-fuchsia-700 hover:text-fuchsia-700`).
- Teks tombol: `uppercase tracking-[2px] text-[10px] md:text-[11px] font-bold`, tanpa border-radius, padding `px-8 md:px-10 py-4 md:py-5`.
- Tombol/link aksi selalu punya tujuan nyata (`href`/`<Link>`), tidak `<button>` mati.

### 10.5 Kartu

- Kartu terang: `bg-white border border-gray-100 p-7 md:p-9`.
- **Hover kartu**: `hover:-translate-y-1 hover:shadow-xl transition-all duration-300` (bungkus dengan `group`).
- Chip ikon: kotak `w-12 h-12 flex items-center justify-center bg-fuchsia-700/10`, ikon `text-fuchsia-700`; saat hover kartu → `group-hover:bg-fuchsia-700` + ikon `group-hover:text-white`.

### 10.6 Animasi

- **Reveal saat scroll**: pakai `IntersectionObserver` (threshold ~0.2–0.3) yang set state `visible` sekali (`observer.disconnect()` setelah muncul). Base: `transition-all duration-700 ease-out` + `opacity-0 translate-y-8` → `opacity-100 translate-y-0`. Untuk beberapa elemen, beri **stagger** via `style={{ transitionDelay: '${i*120}ms' }}`.
- **Counter angka**: `requestAnimationFrame` + easing `easeOutCubic`, diformat `Intl.NumberFormat("id-ID")`, dipicu saat masuk viewport.
- **Crossfade slideshow/carousel**: tumpuk gambar absolut, aktif `opacity-100` lainnya `opacity-0`, `transition-opacity duration-500–1000`.
- **Zoom gambar saat hover**: aktif otomatis lewat aturan global `.group:hover img` di `globals.css` bila figure memakai class `group` + `overflow-hidden`.
- Komponen yang butuh state/observer/ref → tandai `"use client"`. Yang hanya CSS hover + link → biarkan server component.

### 10.7 Gambar

- Selalu `next/image`. Sumber eksternal dari `images.unsplash.com` (sudah di `remotePatterns`). Format URL: `https://images.unsplash.com/<id>?q=80&w=<lebar>&auto=format&fit=crop`.
- **Verifikasi URL Unsplash** (HTTP 200 + `content-type: image/jpeg`) sebelum dipakai agar tidak broken.
- Background full-bleed: `fill` + `sizes="100vw"` + `priority` untuk hero; gambar di bawah lipatan pakai `loading="lazy"`.
- Teks di atas gambar: lapisi overlay gelap/gradient (mis. `bg-gradient-to-r from-black/90 via-black/65 to-black/30`) demi keterbacaan.

### 10.8 Kontak / WhatsApp

- Nomor WhatsApp placeholder saat ini: `6281234567890` (dipakai di `contact/ContactInfo.tsx` & `home/CTASection.tsx`). Link: `https://wa.me/<nomor>?text=<encodeURIComponent(pesan)>`, buka `target="_blank" rel="noopener noreferrer"`.
- **TODO**: sentralisasi nomor/pesan ke satu file konstanta agar sekali ganti berlaku di semua tempat.

### 10.9 Responsif

- Mobile-first; uji di breakpoint `sm` (640), `md` (768), `lg` (1024).
- Ukuran font harus **naik progresif** antar breakpoint (jangan mengecil di tengah, mis. hindari `md:` lebih kecil dari `sm:`).
- Grid: 1 kolom (mobile) → 2 kolom (`sm:`/`md:`) → layout penuh (`lg:`). Tombol menumpuk `flex-col sm:flex-row`.
- Konten lebar (carousel/tabel) dibungkus `overflow-x-auto`; body halaman tidak boleh scroll horizontal.
