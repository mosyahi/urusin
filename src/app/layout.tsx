import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Urusin — Panduan & Checklist Birokrasi Interaktif Indonesia",
    template: "%s | Urusin",
  },
  description:
    "Panduan langkah demi langkah, checklist dokumen interaktif, dan estimasi biaya resmi (PNBP) untuk mengurus KTP, KK, SIM, STNK, Paspor, SKCK, dan BPJS di Indonesia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
