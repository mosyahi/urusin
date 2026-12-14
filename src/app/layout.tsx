import type { Metadata, Viewport } from "next";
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

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#faf9f5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Urusin",
  title: {
    default: "Urusin — Panduan & Checklist Birokrasi Indonesia",
    template: "%s — Urusin",
  },
  description:
    "Panduan langkah demi langkah, checklist berkas interaktif, aturan 54 wilayah Indonesia, dan estimasi tarif PNBP resmi untuk 24 layanan: e-KTP, KK, SKPWNI, KIA, Akta, SIM, STNK, Balik Nama Kendaraan, Paspor, SKCK, BPJS, JHT, Kartu Kuning, Nikah, SPT Coretax, NIB, Sertifikat Halal, Apostille, dan SHM.",
  keywords: [
    "Urusin",
    "aplikasi urusin",
    "Udin AI",
    "panduan birokrasi Indonesia",
    "checklist dokumen resmi",
    "syarat e-KTP hilang",
    "surat pindah SKPWNI",
    "biaya balik nama motor bekas BBNKB II",
    "biaya perpanjang SIM",
    "tarif paspor terbaru",
    "cara urus SKCK online",
    "lapor SPT tahunan Coretax",
    "sertifikat halal gratis SEHATI",
    "legalisasi Apostille AHU",
    "tarif PNBP resmi",
    "cara menjadi WNI",
  ],
  authors: [{ name: "Moch Syarif Hidayat", url: "https://github.com/mosyahi" }],
  creator: "Moch Syarif Hidayat",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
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

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Urusin",
      alternateName: ["Urusin WNI", "Aplikasi Urusin"],
      url: siteUrl,
      inLanguage: "id-ID",
      description:
        "Panduan & checklist birokrasi interaktif untuk membantu warga Indonesia mengurus dokumen resmi dengan jelas dan transparan.",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Urusin",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-512.png`,
        width: 512,
        height: 512,
      },
      sameAs: ["https://github.com/mosyahi/urusin"],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#faf9f5] text-stone-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <ChatAssistant />
      </body>
    </html>
  );
}
