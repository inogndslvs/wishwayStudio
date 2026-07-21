import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Wishway Studio - Sablon Berkualitas Tinggi",
  description:
    "Wishway Studio adalah studio sablon profesional dengan standar kualitas tinggi. Kami menyediakan jasa sablon, printing, dan branding berkualitas premium.",
  keywords: "sablon, printing, desain, branding, kaos, merchandise, Jakarta",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
