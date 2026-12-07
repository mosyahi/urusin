# Urusin

Panduan & checklist birokrasi interaktif untuk membantu masyarakat Indonesia mengurus dokumen resmi (**e-KTP**, **KK**, **Akta Kelahiran**, **SIM**, **STNK**, **Paspor**, **SKCK**, **BPJS Kesehatan**, **NPWP/Coretax**, **NIB UMKM**) dengan lebih mudah, jelas, dan transparan.

## Fitur Utama

- **Interactive Decision Wizard**: Panduan menyesuaikan kondisi spesifik pengguna (baru, perpanjang, hilang, rusak, pindah, dll.).
- **Smart Checklist Berkas**: Daftar dokumen (asli, fotokopi, materai, file digital) yang bisa dicentang, disalin ke WhatsApp, dicetak bersih, dan tersimpan otomatis di `localStorage`.
- **Dukungan Wilayah (Base Nasional + Regional Override)**: Standar nasional berlaku default, dan pengguna dapat memilih daerah (**DKI Jakarta**, **Surabaya**, **Bandung**, **Yogyakarta**, **Semarang**, **Medan**, **Denpasar**, dst.) untuk melihat portal lokal & info MPP tanpa duplikasi konten.
- **Bundling Situasi Hidup (Life Events)**: Urutan urus lintas dokumen (*Dompet Hilang*, *Baru Menikah*, *Baru Punya Anak*, *Baru Mulai Kerja*).
- **Alur Online & Offline + Estimasi Biaya Resmi (PNBP)**: Pemisahan jelas kanal daring resmi vs datang langsung + kalkulator sederhana.
- **Laporan Pembaruan Lapangan & Panel Moderasi**: Form ringan bagi warga untuk melaporkan perubahan aturan/tarif daerah masuk ke antrean Supabase, lengkap dengan panel internal `/admin/laporan` (dilindungi `ADMIN_TOKEN`).
- **SEO Siap Indeks**: `sitemap.xml`, `robots.txt`, dan OpenGraph metadata otomatis mengikuti seluruh layanan dan bundling yang terbit.

## Arsitektur Irit (Vercel + Supabase)

- **0 dependensi runtime tambahan** di luar Next.js, React, dan Tailwind CSS.
- **Static + Next.js 16 Cache Components (`"use cache"`)**: Halaman tetap ringan dan sangat hemat fungsi/egress di Vercel & Supabase.
- **Fallback otomatis**: Jika variabel Supabase belum diisi atau instance gratis sedang paused, aplikasi tetap melayani data lokal dari `src/data/` tanpa error.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Menghubungkan ke Supabase (Opsional)

1. Buat project baru di Supabase.
2. Jalankan SQL migrasi di [supabase/migrations/0001_initial_schema.sql](supabase/migrations/0001_initial_schema.sql) lewat **SQL Editor** Supabase.
3. Jalankan [supabase/seed.sql](supabase/seed.sql) untuk mengisi data awal (dapat dibuat ulang dari `src/data/` kapan saja lewat `npm run db:seed:sql`).
4. Salin `.env.example` menjadi `.env.local` (atau masukkan di Environment Variables Vercel):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `REVALIDATE_SECRET` *(opsional, untuk refresh cache instan via `POST /api/revalidate`)*
