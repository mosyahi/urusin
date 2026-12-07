import type { RegionInfo } from "@/types/bureaucracy";

/**
 * Hierarki wilayah bertingkat: Nasional -> Provinsi -> Kota/Kabupaten -> Kecamatan.
 * Memilih wilayah tingkat bawah otomatis mewarisi seluruh aturan dari tingkat di atasnya.
 */
export const REGIONS: RegionInfo[] = [
  {
    code: "nasional",
    name: "Standar Nasional (Semua Daerah)",
    level: "nasional",
    shortLabel: "Nasional",
    parentCode: null,
    note: "Mengacu pada aturan pusat & tarif PNBP nasional yang berlaku umum di seluruh Indonesia.",
  },

  // ================= DKI JAKARTA =================
  {
    code: "dki-jakarta",
    name: "DKI Jakarta",
    level: "provinsi",
    shortLabel: "DKI Jakarta",
    parentCode: "nasional",
    note: "Mencakup layanan Pemprov DKI Jakarta (Alpukat Betawi, JAKI, Bapenda DKI Jakarta).",
  },
  {
    code: "kota-jakarta-selatan",
    name: "Kota Jakarta Selatan",
    level: "kota",
    shortLabel: "Jakarta Selatan",
    parentCode: "dki-jakarta",
    note: "Layanan Sudin Dukcapil Jakarta Selatan, Samsat Jakarta Selatan (Polda Metro), dan MPP Kuningan.",
  },
  {
    code: "kec-tebet-jaksel",
    name: "Kecamatan Tebet",
    level: "kecamatan",
    shortLabel: "Kec. Tebet",
    parentCode: "kota-jakarta-selatan",
    note: "Loket PTSP / Dukcapil Kecamatan Tebet dan Kelurahan di wilayah Tebet.",
  },

  // ================= JAWA BARAT =================
  {
    code: "prov-jawa-barat",
    name: "Jawa Barat",
    level: "provinsi",
    shortLabel: "Jawa Barat",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Jabar (Sapawarga / Sambara).",
  },
  {
    code: "kota-bandung",
    name: "Kota Bandung",
    level: "kota",
    shortLabel: "Kota Bandung",
    parentCode: "prov-jawa-barat",
    note: "Layanan Disdukcapil Kota Bandung (Salaman / Pemuda) dan MPP Kota Bandung Jl. Cianjur.",
  },
  {
    code: "kec-coblong-bandung",
    name: "Kecamatan Coblong",
    level: "kecamatan",
    shortLabel: "Kec. Coblong",
    parentCode: "kota-bandung",
    note: "Loket pelayanan kecamatan & kelurahan wilayah Coblong (Dago, Lebakgede, Sekeloa, dll.).",
  },
  {
    code: "kota-bekasi",
    name: "Kota Bekasi",
    level: "kota",
    shortLabel: "Kota Bekasi",
    parentCode: "prov-jawa-barat",
    note: "Layanan Disdukcapil Kota Bekasi (e-Open) serta MPP Kota Bekasi (BTC Mall).",
  },

  // ================= BANTEN =================
  {
    code: "prov-banten",
    name: "Banten",
    level: "provinsi",
    shortLabel: "Banten",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Banten.",
  },
  {
    code: "kota-tangerang-selatan",
    name: "Kota Tangerang Selatan",
    level: "kota",
    shortLabel: "Tangerang Selatan",
    parentCode: "prov-banten",
    note: "Layanan Rumah Dukcapil Tangsel dan Mal Pelayanan Publik (MPP) Cilenggang.",
  },
  {
    code: "kec-serpong-tangsel",
    name: "Kecamatan Serpong",
    level: "kecamatan",
    shortLabel: "Kec. Serpong",
    parentCode: "kota-tangerang-selatan",
    note: "Loket pelayanan Kecamatan Serpong & akses langsung ke MPP Cilenggang.",
  },

  // ================= JAWA TENGAH =================
  {
    code: "prov-jawa-tengah",
    name: "Jawa Tengah",
    level: "provinsi",
    shortLabel: "Jawa Tengah",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Jateng (New Sakpole).",
  },
  {
    code: "kota-semarang",
    name: "Kota Semarang",
    level: "kota",
    shortLabel: "Kota Semarang",
    parentCode: "prov-jawa-tengah",
    note: "Kanal Si D'Nok Disdukcapil Kota Semarang dan MPP Terminal Mangkang.",
  },
  {
    code: "kec-semarang-tengah",
    name: "Kecamatan Semarang Tengah",
    level: "kecamatan",
    shortLabel: "Kec. Semarang Tengah",
    parentCode: "kota-semarang",
    note: "Loket TPDK Kecamatan Semarang Tengah untuk pencetakan & verifikasi adminduk.",
  },

  // ================= DI YOGYAKARTA =================
  {
    code: "di-yogyakarta",
    name: "DI Yogyakarta",
    level: "provinsi",
    shortLabel: "DI Yogyakarta",
    parentCode: "nasional",
    note: "Mencakup layanan Pemda DIY, Samsat DIY, serta integrasi Jogja Smart Service (JSS).",
  },
  {
    code: "kota-yogyakarta",
    name: "Kota Yogyakarta",
    level: "kota",
    shortLabel: "Kota Yogyakarta",
    parentCode: "di-yogyakarta",
    note: "Integrasi aplikasi Jogja Smart Service (JSS) dan MPP Balai Kota Timoho.",
  },

  // ================= JAWA TIMUR =================
  {
    code: "prov-jawa-timur",
    name: "Jawa Timur",
    level: "provinsi",
    shortLabel: "Jawa Timur",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Jatim (e-Samsat Jatim).",
  },
  {
    code: "kota-surabaya",
    name: "Kota Surabaya",
    level: "kota",
    shortLabel: "Kota Surabaya",
    parentCode: "prov-jawa-timur",
    note: "Integrasi Klampid New Generation (KNG) dan Mal Pelayanan Publik (MPP) Gedung Siola.",
  },
  {
    code: "kec-genteng-surabaya",
    name: "Kecamatan Genteng",
    level: "kecamatan",
    shortLabel: "Kec. Genteng",
    parentCode: "kota-surabaya",
    note: "Layanan Balai RW / Kelurahan Kec. Genteng dan akses terdekat ke MPP Gedung Siola.",
  },

  // ================= SUMATERA UTARA =================
  {
    code: "prov-sumatera-utara",
    name: "Sumatera Utara",
    level: "provinsi",
    shortLabel: "Sumatera Utara",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Sumatera Utara.",
  },
  {
    code: "kota-medan",
    name: "Kota Medan",
    level: "kota",
    shortLabel: "Kota Medan",
    parentCode: "prov-sumatera-utara",
    note: "Layanan Sibisa Disdukcapil Kota Medan serta Mal Pelayanan Publik (MPP) Medan.",
  },

  // ================= BALI =================
  {
    code: "prov-bali",
    name: "Bali",
    level: "provinsi",
    shortLabel: "Bali",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Bali.",
  },
  {
    code: "kota-denpasar",
    name: "Kota Denpasar",
    level: "kota",
    shortLabel: "Kota Denpasar",
    parentCode: "prov-bali",
    note: "Integrasi Taring Dukcapil Kota Denpasar dan MPP Graha Sewaka Dharma.",
  },

  // ================= KALIMANTAN TIMUR =================
  {
    code: "prov-kalimantan-timur",
    name: "Kalimantan Timur",
    level: "provinsi",
    shortLabel: "Kalimantan Timur",
    parentCode: "nasional",
    note: "Mencakup layanan Bapenda Provinsi Kalimantan Timur.",
  },
  {
    code: "kota-balikpapan",
    name: "Kota Balikpapan",
    level: "kota",
    shortLabel: "Kota Balikpapan",
    parentCode: "prov-kalimantan-timur",
    note: "Layanan Disdukcapil Kota Balikpapan dan Mal Pelayanan Publik (MPP) Balikpapan.",
  },

  // ================= SULAWESI SELATAN =================
  {
    code: "prov-sulawesi-selatan",
    name: "Sulawesi Selatan",
    level: "provinsi",
    shortLabel: "Sulawesi Selatan",
    parentCode: "nasional",
    note: "Mencakup layanan Bapenda Provinsi Sulawesi Selatan.",
  },
  {
    code: "kota-makassar",
    name: "Kota Makassar",
    level: "kota",
    shortLabel: "Kota Makassar",
    parentCode: "prov-sulawesi-selatan",
    note: "Layanan Disdukcapil Kota Makassar dan Mal Pelayanan Publik (MPP) Makassar.",
  },
];
