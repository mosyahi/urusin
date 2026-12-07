import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ChatAssistant } from "@/components/ChatAssistant";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl } from "@/lib/site";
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
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Urusin — Panduan & Checklist Birokrasi Indonesia",
    template: "%s — Urusin",
  },
  description:
    "Panduan langkah demi langkah, checklist berkas interaktif, dan estimasi tarif PNBP resmi untuk mengurus e-KTP, KK, Akta, SIM, STNK, Paspor, SKCK, BPJS, NPWP, dan NIB di Indonesia.",
  icons: {
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Urusin",
    title: "Urusin — Panduan & Checklist Birokrasi Indonesia",
    description:
      "Checklist berkas interaktif, alur online vs datang langsung, aturan per wilayah, dan estimasi tarif PNBP resmi pemerintah.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Urusin — Panduan & Checklist Birokrasi Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Urusin — Panduan & Checklist Birokrasi Indonesia",
    description:
      "Panduan & checklist birokrasi interaktif untuk membantu warga Indonesia mengurus dokumen resmi tanpa bolak-balik.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "qutjlk4KQG5MpHOMmePJ50xRx3O0G-jmyYihtMNr-_8",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#faf9f5] text-stone-900">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <ChatAssistant />
      </body>
    </html>
  );
}
