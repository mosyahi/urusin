# Urusin

Panduan & checklist birokrasi interaktif untuk membantu warga Indonesia mengurus dokumen resmi dengan lebih mudah, jelas, transparan, dan tanpa bolak-balik.

**Live Demo:** [https://urusin-wni.vercel.app](https://urusin-wni.vercel.app)

---

## Fitur Utama

- **24 Panduan Layanan Birokrasi Indonesia (Terverifikasi & Terbaru)**
  - **Kependudukan:** e-KTP, Kartu Keluarga (KK), Akta Kelahiran, **Surat Pindah Domisili (SKPWNI)**, **Kartu Identitas Anak (KIA)**, **Akta Kematian**, serta menu spesial **Cara Menjadi WNI** (valid sesuai UU No. 12/2006 & PP 28/2019).
  - **Kendaraan & Lalu Lintas:** SIM A/C (SINAR & Satpas), STNK & Pajak Kendaraan (SIGNAL & Samsat 1/5 Tahunan), serta **Balik Nama & Mutasi Kendaraan (BBNKB II Rp0 sesuai UU HKPD 1/2022 + PNBP PP 76/2020)**.
  - **Imigrasi & Kepolisian:** Paspor RI (M-Paspor, PP 45/2024), SKCK (Super App Presisi).
  - **Kesehatan & Ketenagakerjaan:** BPJS Kesehatan (JKN / Mobile JKN / PANDAWA), Klaim JHT BPJS Ketenagakerjaan (JMO & Lapak Asik), dan **Kartu Kuning / Pencari Kerja (AK1 — SIAPkerja Kemnaker)**.
  - **Pernikahan & Pencatatan Sipil:** Daftar Nikah KUA (SIMKAH) serta **Akta Perkawinan Non-Islam & Akta Perceraian (Disdukcapil)**.
  - **Pertanahan:** Balik Nama Sertifikat Tanah / SHM (ATR/BPN) dan **Pecah / Pemisahan Sertifikat Tanah**.
  - **Pajak, Usaha & Hukum:** NPWP & Aktivasi Coretax DJP, **Lapor SPT Tahunan Coretax (Karyawan & UMKM PP 55/2022)**, NIB UMKM (OSS RBA), **Sertifikat Halal UMK Gratis (SEHATI BPJPH) & PIRT**, serta **Legalisasi Apostille Dokumen Luar Negeri (Ditjen AHU)**.
- **Interactive Decision Wizard & Lompat Cepat**: Pertanyaan singkat yang memfilter syarat berkas, alur online vs datang langsung, serta estimasi tarif PNBP secara real-time, lengkap dengan bar lompat cepat (`01 Kondisi · 02 Berkas · 03 Alur · 04 Biaya`) dan tombol **Salin Link** sesuai kondisi terpilih.
- **Smart Checklist Berkas**: Dikelompokkan berdasarkan jenis (*Dokumen Asli, Fotokopi, Digital, Materai*), dilengkapi *progress bar*, strip **"Sedang Anda urus"** di beranda, tombol **Salin Daftar** (siap tempel ke WhatsApp), mode **Cetak bersih** (`@media print`), dan tersimpan otomatis di `localStorage` tanpa login.
- **Hierarki Aturan Wilayah Berlapis (`Nasional › Provinsi › Kota/Kab › Kecamatan`)**:
  - Mendukung pewarisan aturan bertingkat (*Base Nasional + Regional Overrides*) dengan **pemilih wilayah berpencarian** di header.
  - Memuat **54 wilayah** & **55 regional overrides** lintas **19 provinsi** dari Sumatera, Jawa, Bali, NTB, Kalimantan, Sulawesi, hingga Papua beserta portal Disdukcapil, Bapenda, dan Mal Pelayanan Publik (MPP).
- **10 Bundling Situasi Hidup (*Life Events*)**: Urutan urus lintas dokumen lengkap dengan pelacak progres persiapan:
  - *Dompet Hilang*, *Baru Menikah*, *Baru Punya Anak*, *Baru Mulai Kerja / Fresh Graduate*, *Beli Motor / Mobil Bekas*, *Pindah Kota / Merantau*, *Keluarga Meninggal Dunia*, *Mulai Usaha UMKM / Kuliner*, *Persiapan Kuliah / Kerja ke Luar Negeri*, dan *Resign atau Terkena PHK*.
- **Tanya Udin (`Udin AI` — Asisten Birokrasi Indonesia)**: Asisten chat ringan yang memahami bahasa sehari-hari, 24 layanan, 10 situasi hidup, dan 54 wilayah Indonesia — langsung merujuk data katalog terverifikasi (**Rp0 biaya API**, tanpa halusinasi tarif, dilengkapi tautan 1 klik ke checklist terkait).
- **Laporan Pembaruan Lapangan & Panel Moderasi**: Form warga di tiap halaman layanan yang masuk ke tabel `community_reports` Supabase (dilengkapi honeypot & rate limiting), serta panel moderasi internal `/admin/laporan`.

---

## Arsitektur Irit, Ngebut & Aman

- **0 dependensi runtime tambahan** di luar `next`, `react`, `react-dom`, dan `tailwindcss`.
- **Next.js 16 App Router + Cache Components (`"use cache"`)**: Seluruh halaman publik di-prerender statis & di-cache di Edge CDN sehingga sangat hemat fungsi dan bandwidth di Vercel Hobby + Supabase Free Plan.
- **Resilient Fallback & Merge**: Membaca data Supabase lewat native `fetch` (PostgREST, tanpa SDK berat), tetap menggabungkan data lokal baru, dan otomatis fallback ke `src/data/` jika instance gratis Supabase sedang *paused*.
- **Keamanan & SEO Siap Produksi**:
  - Row Level Security (RLS) ketat di seluruh tabel Supabase + HTTP Security Headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) + rate limiter API.
  - `sitemap.xml` (dengan `lastModified`), `robots.txt`, `manifest.webmanifest`, `rel="canonical"`, OpenGraph & Twitter Card (`1200x630` PNG), multi-size favicon (`favicon.ico`, `icon.svg`, `48/192/512px` PNG), serta JSON-LD lengkap (`WebSite` + `SearchAction`, `Organization`, `HowTo`, `FAQPage`, `BreadcrumbList`).

---

## Struktur Folder

```text
urusin/
├── public/                 # Aset statis (logo SVG, favicons ICO/PNG, og-image.png)
├── scripts/                # Generator seed SQL otomatis dari src/data/
├── supabase/
│   ├── migrations/         # Migrasi SQL bertahap (0001–0004) + RLS & indeks
│   └── seed.sql            # Data awal (54 wilayah, 24 layanan, 55 overrides, 10 situasi)
└── src/
    ├── app/                # Halaman App Router, metadata SEO, sitemap, & API routes
    ├── components/         # Komponen UI ringan (wizard, checklist, region search, Tanya Udin)
    ├── data/               # Dataset terkurasi (24 layanan, 54 wilayah, 55 overrides, 10 situasi)
    ├── lib/                # Mesin aturan berlapis, Udin AI, repository, storage, rate-limit
    └── types/              # Definisi tipe TypeScript
```

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Perintah Berguna

```bash
npm run lint          # Cek ESLint & aturan React 19
npm run build         # Build produksi & verifikasi TypeScript / prerendering
npm run db:seed:sql   # Buat ulang supabase/seed.sql dari src/data/
```

---

## Menghubungkan ke Supabase & Vercel

Tanpa konfigurasi env apa pun, Urusin langsung berjalan 100% menggunakan data statis lokal. Untuk menghubungkan database Supabase:

1. Buat project di Supabase (disarankan region **Singapore / `ap-southeast-1`**).
2. Jalankan file migrasi secara berurutan di **SQL Editor** Supabase:
   - [supabase/migrations/0001_initial_schema.sql](supabase/migrations/0001_initial_schema.sql)
   - [supabase/migrations/0002_fk_covering_indexes.sql](supabase/migrations/0002_fk_covering_indexes.sql)
   - [supabase/migrations/0003_hierarchical_regions_and_categories.sql](supabase/migrations/0003_hierarchical_regions_and_categories.sql)
   - [supabase/migrations/0004_expand_service_categories.sql](supabase/migrations/0004_expand_service_categories.sql)
3. Jalankan [supabase/seed.sql](supabase/seed.sql) untuk mengisi data awal.
4. Salin [.env.example](.env.example) menjadi `.env.local` (atau atur di **Environment Variables** Vercel):
   - `NEXT_PUBLIC_SITE_URL` *(contoh: `https://urusin-wni.vercel.app`)*
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` *(publishable key `sb_publishable_...` atau anon key)*
   - `SUPABASE_SERVICE_ROLE_KEY` & `ADMIN_TOKEN` *(opsional, khusus sisi server untuk panel moderasi `/admin/laporan`)*
   - `REVALIDATE_SECRET` *(opsional, untuk refresh cache instan lewat `POST /api/revalidate`)*

---

## Penafian & Pembuat

Urusin adalah proyek **open source independen** untuk membantu transparansi informasi administrasi publik di Indonesia dan **bukan** situs resmi instansi pemerintah. Selalu konfirmasi kebijakan terbaru melalui tautan portal resmi di setiap panduan.

Dibuat oleh **[Moch Syarif Hidayat](https://github.com/mosyahi)** — [Repository Open Source](https://github.com/mosyahi/urusin).
