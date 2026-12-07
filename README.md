# Urusin

Panduan & checklist birokrasi interaktif untuk membantu warga Indonesia mengurus dokumen resmi dengan lebih mudah, jelas, transparan, dan tanpa bolak-balik.

**Live Demo:** [https://urusin-wni.vercel.app](https://urusin-wni.vercel.app)

---

## Fitur Utama

- **14 Panduan Layanan Birokrasi Inti**
  - **Kependudukan:** e-KTP, Kartu Keluarga (KK), Akta Kelahiran, serta menu spesial **Cara Menjadi WNI** (valid sesuai UU No. 12/2006 & PP 28/2019).
  - **Kendaraan & Lalu Lintas:** SIM A/C (SINAR & Satpas), STNK & Pajak Kendaraan (SIGNAL & Samsat 1/5 Tahunan).
  - **Imigrasi & Kepolisian:** Paspor RI (M-Paspor, PP 45/2024), SKCK (Super App Presisi).
  - **Kesehatan & Ketenagakerjaan:** BPJS Kesehatan (JKN / Mobile JKN / PANDAWA), Klaim JHT BPJS Ketenagakerjaan (JMO & Lapak Asik).
  - **Pernikahan, Pertanahan, Pajak & Usaha:** Daftar Nikah KUA (SIMKAH), Balik Nama Sertifikat Tanah / SHM (ATR/BPN), NPWP & Aktivasi Coretax DJP, dan NIB UMKM (OSS RBA).
- **Interactive Decision Wizard**: Pertanyaan singkat (baru, perpanjang, hilang, rusak, pindah, luar KUA, waris, dll.) yang otomatis memfilter syarat berkas, alur, dan estimasi biaya.
- **Smart Checklist Berkas**: Dikelompokkan berdasarkan jenis (*Dokumen Asli, Fotokopi, Digital, Materai*), dilengkapi *progress bar*, tombol **Salin Daftar** (siap tempel ke WhatsApp), mode **Cetak bersih** (`@media print`), dan tersimpan otomatis di `localStorage` tanpa login.
- **Hierarki Aturan Wilayah Berlapis (`Nasional › Provinsi › Kota/Kab › Kecamatan`)**:
  - Mendukung pewarisan aturan bertingkat (*Base Nasional + Regional Overrides*) tanpa duplikasi data.
  - Saat ini memuat **27 wilayah** & **31 regional overrides** mencakup 5 pulau besar (DKI Jakarta, Jawa Barat, Banten, Jawa Tengah, DI Yogyakarta, Jawa Timur, Sumatera Utara, Bali, Kalimantan Timur, Sulawesi Selatan) beserta portal lokal & info Mal Pelayanan Publik (MPP).
- **Bundling Situasi Hidup (*Life Events*)**: Urutan urus lintas dokumen agar tidak mentok syarat di loket berikutnya:
  - *Dompet Hilang*, *Baru Menikah*, *Baru Punya Anak*, dan *Baru Mulai Kerja / Fresh Graduate*.
- **Asisten Chat Ringan (*Tanya Urusin*)**: Menjawab cepat syarat, tarif PNBP, urutan berkas, dan aturan daerah langsung dari katalog terverifikasi (**Rp0 biaya API**, tanpa halusinasi tarif, dilengkapi tautan 1 klik ke checklist terkait).
- **Laporan Pembaruan Lapangan & Panel Moderasi**: Form warga di tiap halaman layanan yang masuk ke tabel `community_reports` Supabase (dilengkapi honeypot & rate limiting), serta panel moderasi internal `/admin/laporan`.

---

## Arsitektur Irit, Ngebut & Aman

- **0 dependensi runtime tambahan** di luar `next`, `react`, `react-dom`, dan `tailwindcss`.
- **Next.js 16 App Router + Cache Components (`"use cache"`)**: Halaman publik di-prerender statis & di-cache di Edge CDN sehingga sangat hemat fungsi dan bandwidth di Vercel Hobby + Supabase Free Plan.
- **Resilient Fallback & Merge**: Membaca data Supabase lewat native `fetch` (PostgREST, tanpa SDK berat), tetap menggabungkan data lokal baru, dan otomatis fallback ke `src/data/` jika instance gratis Supabase sedang *paused*.
- **Keamanan & SEO Siap Produksi**:
  - Row Level Security (RLS) ketat di seluruh tabel Supabase + HTTP Security Headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) + rate limiter API.
  - `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `rel="canonical"`, gambar OpenGraph statis (`1200x630` PNG), multi-size favicon (`favicon.ico`, `icon.svg`, `48/192/512px` PNG), serta JSON-LD (`WebSite`, `Organization`, `HowTo`, `BreadcrumbList`).

---

## Struktur Folder

```text
urusin/
├── public/                 # Aset statis (logo SVG, favicons ICO/PNG, og-image.png)
├── scripts/                # Generator seed SQL otomatis dari src/data/
├── supabase/
│   ├── migrations/         # Migrasi SQL bertahap (0001–0003) + RLS & indeks
│   └── seed.sql            # Data awal (27 wilayah, 14 layanan, 31 overrides, 4 situasi)
└── src/
    ├── app/                # Halaman App Router, metadata SEO, sitemap, & API routes
    ├── components/         # Komponen UI ringan (wizard, checklist, mobile nav, chat)
    ├── data/               # Dataset terkurasi (layanan, wilayah, overrides, situasi)
    ├── lib/                # Mesin aturan berlapis, asisten chat, repository, storage, rate-limit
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
