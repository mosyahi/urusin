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
  {
    code: "kota-jakarta-pusat",
    name: "Kota Jakarta Pusat",
    level: "kota",
    shortLabel: "Jakarta Pusat",
    parentCode: "dki-jakarta",
    note: "Layanan Sudin Dukcapil Jakarta Pusat dan Samsat Jakarta Utara–Pusat (Gunung Sahari).",
  },
  {
    code: "kec-kemayoran-jakpus",
    name: "Kecamatan Kemayoran",
    level: "kecamatan",
    shortLabel: "Kec. Kemayoran",
    parentCode: "kota-jakarta-pusat",
    note: "Loket PTSP / Dukcapil Kecamatan Kemayoran dan 8 Kelurahan di wilayah Kemayoran.",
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
  {
    code: "kab-bekasi",
    name: "Kabupaten Bekasi",
    level: "kabupaten",
    shortLabel: "Kab. Bekasi",
    parentCode: "prov-jawa-barat",
    note: "Layanan Disdukcapil Kabupaten Bekasi (Situs Resmi / Botram) dan MPP Cikarang.",
  },
  {
    code: "kota-depok",
    name: "Kota Depok",
    level: "kota",
    shortLabel: "Kota Depok",
    parentCode: "prov-jawa-barat",
    note: "Layanan Silondo Bermula Disdukcapil Kota Depok dan MPP Balai Kota Depok (Jl. Margonda).",
  },
  {
    code: "kec-beji-depok",
    name: "Kecamatan Beji",
    level: "kecamatan",
    shortLabel: "Kec. Beji",
    parentCode: "kota-depok",
    note: "Loket pelayanan adminduk Kecamatan Beji dan 6 Kelurahan wilayah Beji, Depok.",
  },
  {
    code: "kota-bogor",
    name: "Kota Bogor",
    level: "kota",
    shortLabel: "Kota Bogor",
    parentCode: "prov-jawa-barat",
    note: "Layanan Disdukcapil Kota Bogor (SiKancil Berlari) dan MPP Graha Tiyasa (Lippo Plaza Keboen Raya).",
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
  {
    code: "kota-tangerang",
    name: "Kota Tangerang",
    level: "kota",
    shortLabel: "Kota Tangerang",
    parentCode: "prov-banten",
    note: "Layanan Sobat Dukcapil (Tangerang LIVE) dan MPP Puspem Kota Tangerang.",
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
  {
    code: "kota-surakarta",
    name: "Kota Surakarta (Solo)",
    level: "kota",
    shortLabel: "Kota Solo",
    parentCode: "prov-jawa-tengah",
    note: "Layanan Dukcapil Dalam Genggaman Dispendukcapil Surakarta dan MPP Jenderal Sudirman.",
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
  {
    code: "kota-malang",
    name: "Kota Malang",
    level: "kota",
    shortLabel: "Kota Malang",
    parentCode: "prov-jawa-timur",
    note: "Layanan Dispendukcapil Kota Malang dan MPP Merdeka (Alun-Alun Malang).",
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

  // ================= SUMATERA SELATAN =================
  {
    code: "prov-sumatera-selatan",
    name: "Sumatera Selatan",
    level: "provinsi",
    shortLabel: "Sumatera Selatan",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Sumatera Selatan (e-Dempo).",
  },
  {
    code: "kota-palembang",
    name: "Kota Palembang",
    level: "kota",
    shortLabel: "Kota Palembang",
    parentCode: "prov-sumatera-selatan",
    note: "Layanan Disdukcapil Kota Palembang dan Mal Pelayanan Publik (MPP) Jakabaring.",
  },

  // ================= RIAU =================
  {
    code: "prov-riau",
    name: "Riau",
    level: "provinsi",
    shortLabel: "Riau",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Riau.",
  },
  {
    code: "kota-pekanbaru",
    name: "Kota Pekanbaru",
    level: "kota",
    shortLabel: "Kota Pekanbaru",
    parentCode: "prov-riau",
    note: "Layanan Sipenduduk Disdukcapil Pekanbaru dan MPP Jl. Jenderal Sudirman.",
  },

  // ================= SUMATERA BARAT =================
  {
    code: "prov-sumatera-barat",
    name: "Sumatera Barat",
    level: "provinsi",
    shortLabel: "Sumatera Barat",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Sumatera Barat.",
  },
  {
    code: "kota-padang",
    name: "Kota Padang",
    level: "kota",
    shortLabel: "Kota Padang",
    parentCode: "prov-sumatera-barat",
    note: "Layanan Sirancak Disdukcapil Kota Padang dan MPP Plaza Andalas.",
  },

  // ================= LAMPUNG =================
  {
    code: "prov-lampung",
    name: "Lampung",
    level: "provinsi",
    shortLabel: "Lampung",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Lampung (e-Samdes / SIGNAL).",
  },
  {
    code: "kota-bandar-lampung",
    name: "Kota Bandar Lampung",
    level: "kota",
    shortLabel: "Bandar Lampung",
    parentCode: "prov-lampung",
    note: "Layanan Disdukcapil Kota Bandar Lampung dan Gedung Pelayanan Satu Atap Pemkot.",
  },

  // ================= NUSA TENGGARA BARAT =================
  {
    code: "prov-ntb",
    name: "Nusa Tenggara Barat",
    level: "provinsi",
    shortLabel: "NTB",
    parentCode: "nasional",
    note: "Mencakup layanan Bapenda Provinsi NTB dan Samsat Pulau Lombok & Sumbawa.",
  },
  {
    code: "kota-mataram",
    name: "Kota Mataram",
    level: "kota",
    shortLabel: "Kota Mataram",
    parentCode: "prov-ntb",
    note: "Layanan Pemkot & Disdukcapil Kota Mataram serta MPP Mataram Mall.",
  },

  // ================= KALIMANTAN SELATAN =================
  {
    code: "prov-kalimantan-selatan",
    name: "Kalimantan Selatan",
    level: "provinsi",
    shortLabel: "Kalimantan Selatan",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Kalimantan Selatan.",
  },
  {
    code: "kota-banjarmasin",
    name: "Kota Banjarmasin",
    level: "kota",
    shortLabel: "Kota Banjarmasin",
    parentCode: "prov-kalimantan-selatan",
    note: "Layanan Disdukcapil Kota Banjarmasin dan MPP Mitra Plaza.",
  },

  // ================= KALIMANTAN BARAT =================
  {
    code: "prov-kalimantan-barat",
    name: "Kalimantan Barat",
    level: "provinsi",
    shortLabel: "Kalimantan Barat",
    parentCode: "nasional",
    note: "Mencakup layanan pajak kendaraan Bapenda Provinsi Kalimantan Barat.",
  },
  {
    code: "kota-pontianak",
    name: "Kota Pontianak",
    level: "kota",
    shortLabel: "Kota Pontianak",
    parentCode: "prov-kalimantan-barat",
    note: "Layanan Disdukcapil Kota Pontianak dan MPP Kapuas Indah.",
  },

  // ================= SULAWESI UTARA =================
  {
    code: "prov-sulawesi-utara",
    name: "Sulawesi Utara",
    level: "provinsi",
    shortLabel: "Sulawesi Utara",
    parentCode: "nasional",
    note: "Mencakup layanan Bapenda & Samsat Provinsi Sulawesi Utara.",
  },
  {
    code: "kota-manado",
    name: "Kota Manado",
    level: "kota",
    shortLabel: "Kota Manado",
    parentCode: "prov-sulawesi-utara",
    note: "Layanan Pemkot & Disdukcapil Kota Manado serta MPP Kota Manado.",
  },

  // ================= PAPUA =================
  {
    code: "prov-papua",
    name: "Papua",
    level: "provinsi",
    shortLabel: "Papua",
    parentCode: "nasional",
    note: "Mencakup layanan Samsat & Pemprov Papua.",
  },
  {
    code: "kota-jayapura",
    name: "Kota Jayapura",
    level: "kota",
    shortLabel: "Kota Jayapura",
    parentCode: "prov-papua",
    note: "Layanan Pemkot & Disdukcapil Kota Jayapura serta MPP Terminal Tipe A Entrop.",
  },
];
