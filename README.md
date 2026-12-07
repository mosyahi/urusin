# Urusin

Panduan & checklist birokrasi interaktif untuk membantu masyarakat Indonesia mengurus dokumen resmi (KTP, KK, SIM, STNK, Paspor, SKCK, BPJS, dll.) dengan lebih mudah, jelas, dan transparan.

## Rencana Fitur (MVP)

- **Interactive Decision Wizard**: Panduan menyesuaikan kondisi spesifik pengguna.
- **Smart Checklist Berkas**: Daftar dokumen (asli, fotokopi, materai, file digital) yang bisa dicentang dan tersimpan otomatis di `localStorage`.
- **Bundling Situasi Hidup (Life Events)**: Urutan urus dokumen untuk kejadian tertentu (mis. *Dompet Hilang*, *Baru Punya Anak*, *Baru Menikah*).
- **Alur Online & Offline**: Pemisahan jelas layanan daring resmi vs datang langsung + tips lapangan.
- **Estimasi Biaya Resmi (PNBP)**: Patokan tarif resmi pemerintah dan kalkulator sederhana.

## Tech Stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Struktur Folder

```text
src/
├── app/          # Halaman & routing (Next.js App Router)
├── components/   # Komponen UI reusable
├── data/         # Data panduan, skema wizard, syarat & tarif PNBP
├── lib/          # Utilitas (kalkulator, penyimpanan lokal, helper)
└── types/        # Definisi tipe TypeScript
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.
