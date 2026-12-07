import type { RegionInfo } from "@/types/bureaucracy";

export const REGIONS: RegionInfo[] = [
  {
    code: "nasional",
    name: "Standar Nasional (Semua Daerah)",
    level: "nasional",
    shortLabel: "Nasional",
    note: "Mengacu pada aturan pusat & tarif PNBP nasional yang berlaku umum di seluruh Indonesia.",
  },
  {
    code: "dki-jakarta",
    name: "DKI Jakarta",
    level: "provinsi",
    shortLabel: "DKI Jakarta",
    note: "Menampilkan kanal layanan khusus Pemprov DKI (Alpukat Betawi, JAKI, dan MPP/PTSP Kelurahan).",
  },
  {
    code: "kota-surabaya",
    name: "Kota Surabaya",
    level: "kota",
    shortLabel: "Surabaya",
    note: "Menampilkan integrasi Klampid New Generation (KNG) dan Mal Pelayanan Publik (MPP) Siola.",
  },
  {
    code: "kota-bandung",
    name: "Kota Bandung",
    level: "kota",
    shortLabel: "Bandung",
    note: "Menampilkan kanal layanan Disdukcapil Kota Bandung (Salaman / Pemuda) dan MPP Kota Bandung.",
  },
  {
    code: "di-yogyakarta",
    name: "DI Yogyakarta (Kota Yogyakarta)",
    level: "provinsi",
    shortLabel: "Yogyakarta",
    note: "Menampilkan integrasi aplikasi Jogja Smart Service (JSS) dan MPP Balai Kota.",
  },
  {
    code: "kota-semarang",
    name: "Kota Semarang",
    level: "kota",
    shortLabel: "Semarang",
    note: "Menampilkan kanal Si D'Nok Disdukcapil Kota Semarang dan Mal Pelayanan Publik (MPP) Semarang.",
  },
  {
    code: "kota-medan",
    name: "Kota Medan",
    level: "kota",
    shortLabel: "Medan",
    note: "Menampilkan layanan Sibisa Disdukcapil Kota Medan serta Mal Pelayanan Publik (MPP) Medan.",
  },
  {
    code: "kota-denpasar",
    name: "Kota Denpasar",
    level: "kota",
    shortLabel: "Denpasar",
    note: "Menampilkan integrasi Taring Dukcapil Kota Denpasar dan MPP Graha Sewaka Dharma.",
  },
];
