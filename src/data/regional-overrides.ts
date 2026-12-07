import type { RegionalOverride } from "@/types/bureaucracy";

/**
 * Layer Regional Override — hanya menyimpan perbedaan daerah terhadap standar nasional.
 * Struktur ini siap dipindahkan 1-to-1 ke tabel `service_regional_overrides` di Supabase.
 */
export const REGIONAL_OVERRIDES: RegionalOverride[] = [
  // ================= DKI JAKARTA =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "dki-jakarta",
    localPortalName: "Alpukat Betawi (Disdukcapil DKI Jakarta)",
    localPortalUrl: "https://alpukat-dukcapil.jakarta.go.id/",
    summary:
      "Warga DKI Jakarta dapat mengajukan cetak ulang e-KTP hilang/rusak dan penjadwalan perekaman melalui aplikasi Alpukat Betawi atau loket Dukcapil di Kelurahan.",
    mppNote:
      "Layanan tersedia di loket Dukcapil setiap Kelurahan, Kecamatan, serta Mal Pelayanan Publik (MPP) DKI Jakarta (Kuningan).",
    extraSteps: [
      {
        id: "dki-ktp-alpukat",
        title: "Ajukan antrean & jadwal cetak lewat Alpukat Betawi",
        description:
          "Masuk ke aplikasi/web Alpukat Betawi menggunakan NIK, pilih layanan Pencetakan KTP-el, unggah dokumen pendukung, lalu pilih titik pengambilan di Kelurahan atau Kecamatan.",
        channel: "online",
        linkLabel: "Buka Alpukat Betawi",
        linkUrl: "https://alpukat-dukcapil.jakarta.go.id/",
        tip: "Anda juga bisa memantau status pengajuan lewat aplikasi JAKI (Jakarta Kini).",
      },
    ],
    extraTips: [
      "Untuk warga DKI Jakarta, pencetakan ulang KTP-el bisa dilakukan di loket Dukcapil tingkat Kelurahan tanpa harus ke kantor Sudin.",
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "dki-jakarta",
    localPortalName: "Alpukat Betawi (Disdukcapil DKI Jakarta)",
    localPortalUrl: "https://alpukat-dukcapil.jakarta.go.id/",
    summary:
      "Pengurusan pembaruan KK, pisah KK, hingga paket bayi baru lahir di DKI Jakarta dapat diajukan daring penuh lewat Alpukat Betawi.",
    mppNote:
      "Pendampingan langsung juga tersedia di loket PTSP/Dukcapil Kelurahan seluruh DKI Jakarta.",
    extraSteps: [
      {
        id: "dki-kk-alpukat",
        title: "Ajukan pembaruan KK online di Alpukat Betawi",
        description:
          "Pilih menu Penambahan Anak / Perubahan Biodata / Pemisahan KK, unggah dokumen asli, dan file PDF KK baru akan dikirim ke email setelah verifikasi.",
        channel: "online",
        linkLabel: "Buka Alpukat Betawi",
        linkUrl: "https://alpukat-dukcapil.jakarta.go.id/",
      },
    ],
  },
  {
    serviceSlug: "stnk-pajak",
    regionCode: "dki-jakarta",
    localPortalName: "Samsat & Bapenda DKI Jakarta",
    localPortalUrl: "https://bapenda.jakarta.go.id/",
    summary:
      "Selain SIGNAL nasional, wajib pajak DKI Jakarta bisa mengecek status pajak progresif dan program pemutihan/keringanan denda secara berkala di kanal Bapenda DKI.",
    mppNote:
      "Samsat Induk tersedia per wilayah (Jakarta Pusat, Utara, Barat, Selatan, Timur) dan Gerai Samsat di beberapa pusat perbelanjaan.",
    extraFeeNote:
      "DKI Jakarta menerapkan pajak progresif untuk kepemilikan kendaraan kedua dan seterusnya dengan alamat KK yang sama. Segera lapor jual (blokir STNK) online jika kendaraan lama sudah dijual.",
    extraTips: [
      "Lapor jual kendaraan di DKI Jakarta bisa dilakukan online lewat pajakonline.jakarta.go.id agar tidak terkena tarif pajak progresif.",
    ],
  },

  // ================= KOTA SURABAYA =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-surabaya",
    localPortalName: "Klampid New Generation (KNG) Surabaya",
    localPortalUrl: "https://klampid-dispendukcapil.surabaya.go.id/",
    summary:
      "Warga Surabaya mengurus e-KTP melalui platform Klampid New Generation (KNG) atau langsung di Kelurahan / MPP Siola.",
    mppNote:
      "Tersedia loket pelayanan terpadu di Mal Pelayanan Publik (MPP) Gedung Siola, Jl. Tunjungan.",
    extraSteps: [
      {
        id: "sby-ktp-kng",
        title: "Ajukan permohonan lewat Klampid New Generation (KNG)",
        description:
          "Daftar akun warga di KNG Surabaya, pilih layanan KTP-el, unggah persyaratan, lalu pilih lokasi pengambilan di Kelurahan atau MPP Siola.",
        channel: "online",
        linkLabel: "Buka KNG Surabaya",
        linkUrl: "https://klampid-dispendukcapil.surabaya.go.id/",
      },
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "kota-surabaya",
    localPortalName: "Klampid New Generation (KNG) Surabaya",
    localPortalUrl: "https://klampid-dispendukcapil.surabaya.go.id/",
    summary:
      "Perubahan KK dan paket Akta Kelahiran di Surabaya diproses 100% digital melalui KNG dan bisa dipantau lewat fitur e-Kitir.",
    mppNote:
      "Bantuan petugas tersedia di Balai RW, Kelurahan, dan MPP Siola.",
    extraTips: [
      "Di Surabaya, warga dapat memanfaatkan petugas Kalimasada di tingkat RT/RW atau Kelurahan jika kesulitan mengunggah berkas ke KNG.",
    ],
  },

  // ================= KOTA BANDUNG =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-bandung",
    localPortalName: "Disdukcapil Kota Bandung (Pemuda / Salaman)",
    localPortalUrl: "https://disdukcapil.bandung.go.id/",
    summary:
      "Pengurusan e-KTP di Kota Bandung menggunakan aplikasi Salaman / layanan daring Disdukcapil Kota Bandung serta gerai di MPP Jl. Cianjur.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Bandung berlokasi di Jl. Cianjur No. 34; periksa jadwal antrean online terlebih dahulu.",
    extraTips: [
      "Cek ketersediaan blangko dan jadwal mobil layanan Mepeling (Memberikan Pelayanan Keliling) di Instagram/web resmi Disdukcapil Kota Bandung.",
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "kota-bandung",
    localPortalName: "Aplikasi Salaman — Disdukcapil Kota Bandung",
    localPortalUrl: "https://disdukcapil.bandung.go.id/",
    summary:
      "Pembaruan KK, Akta Kelahiran, dan surat pindah warga Kota Bandung dapat diajukan lewat aplikasi Salaman tanpa perlu datang ke kantor pusat.",
  },

  // ================= DI YOGYAKARTA =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "di-yogyakarta",
    localPortalName: "Jogja Smart Service (JSS)",
    localPortalUrl: "https://jss.jogjakota.go.id/",
    summary:
      "Warga Kota Yogyakarta dapat mengambil antrean dan mengajukan layanan adminduk melalui aplikasi Jogja Smart Service (JSS) serta MPP Balai Kota.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Yogyakarta berada di Kompleks Balai Kota Timoho.",
    extraSteps: [
      {
        id: "diy-ktp-jss",
        title: "Ambil antrean & ajukan lewat Jogja Smart Service (JSS)",
        description:
          "Masuk ke aplikasi JSS, pilih menu Kependudukan, unggah berkas, dan pilih jadwal kedatangan di MPP Balai Kota Yogyakarta.",
        channel: "online",
        linkLabel: "Buka Jogja Smart Service",
        linkUrl: "https://jss.jogjakota.go.id/",
      },
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "di-yogyakarta",
    localPortalName: "Jogja Smart Service (JSS)",
    localPortalUrl: "https://jss.jogjakota.go.id/",
    summary:
      "Pembaruan KK dan pencatatan kelahiran warga Kota Yogyakarta terintegrasi di aplikasi Jogja Smart Service (JSS).",
  },

  // ================= KOTA SEMARANG =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-semarang",
    localPortalName: "Si D'Nok (Disdukcapil Kota Semarang)",
    localPortalUrl: "https://sidnok.semarangkota.go.id/",
    summary:
      "Warga Kota Semarang mengajukan cetak ulang KTP-el, pembaruan data, dan antrean perekaman melalui platform Si D'Nok atau TPDK Kecamatan.",
    mppNote:
      "Layanan terpadu tersedia di Mal Pelayanan Publik (MPP) Kota Semarang (Terminal Mangkang) serta loket TPDK di tiap Kecamatan.",
    extraSteps: [
      {
        id: "smg-ktp-sidnok",
        title: "Ajukan permohonan melalui aplikasi/web Si D'Nok",
        description:
          "Masuk ke Si D'Nok menggunakan NIK, pilih layanan KTP-el, unggah dokumen persyaratan, lalu pilih titik pengambilan di TPDK Kecamatan atau MPP.",
        channel: "online",
        linkLabel: "Buka Si D'Nok Semarang",
        linkUrl: "https://sidnok.semarangkota.go.id/",
      },
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "kota-semarang",
    localPortalName: "Si D'Nok (Disdukcapil Kota Semarang)",
    localPortalUrl: "https://sidnok.semarangkota.go.id/",
    summary:
      "Pembaruan KK dan paket Akta Kelahiran warga Kota Semarang diproses online lewat Si D'Nok dan hasilnya dikirim dalam bentuk PDF ber-TTE.",
  },
  {
    serviceSlug: "akta-kelahiran",
    regionCode: "kota-semarang",
    localPortalName: "Si D'Nok — Paket Lahir Kota Semarang",
    localPortalUrl: "https://sidnok.semarangkota.go.id/",
    summary:
      "Pengajuan Akta Kelahiran di Kota Semarang melalui Si D'Nok dapat digabung langsung dengan pembaruan KK dan KIA.",
  },

  // ================= KOTA MEDAN =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-medan",
    localPortalName: "Sibisa (Disdukcapil Kota Medan)",
    localPortalUrl: "https://sibisa.pemkomedan.go.id/",
    summary:
      "Warga Kota Medan dapat mengajukan layanan KTP-el melalui portal Sibisa atau loket pelayanan di Kecamatan dan MPP Kota Medan.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Medan berlokasi di Jl. Iskandar Muda (eks Plaza Medan Fair/lokasi layanan terpadu Pemko Medan).",
    extraSteps: [
      {
        id: "mdn-ktp-sibisa",
        title: "Ajukan permohonan daring lewat portal Sibisa Medan",
        description:
          "Daftar akun warga di Sibisa Pemko Medan, unggah berkas persyaratan, dan pantau status verifikasi sebelum datang mengambil fisik KTP-el.",
        channel: "online",
        linkLabel: "Buka Portal Sibisa Medan",
        linkUrl: "https://sibisa.pemkomedan.go.id/",
      },
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "kota-medan",
    localPortalName: "Sibisa (Disdukcapil Kota Medan)",
    localPortalUrl: "https://sibisa.pemkomedan.go.id/",
    summary:
      "Perubahan KK, pisah KK, hingga penambahan anggota keluarga di Kota Medan dapat diajukan secara daring melalui Sibisa.",
  },

  // ================= KOTA DENPASAR =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-denpasar",
    localPortalName: "Taring Dukcapil Kota Denpasar",
    localPortalUrl: "https://taringdukcapil.denpasarkota.go.id/",
    summary:
      "Warga Kota Denpasar mengurus pencetakan ulang KTP-el dan pendaftaran adminduk melalui portal Taring Dukcapil serta MPP Graha Sewaka Dharma.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Graha Sewaka Dharma berlokasi di Lumintang, Denpasar Utara.",
    extraSteps: [
      {
        id: "dps-ktp-taring",
        title: "Ajukan layanan lewat Taring Dukcapil Denpasar",
        description:
          "Masuk ke portal Taring Dukcapil, pilih layanan KTP-el, unggah dokumen asli, lalu ambil fisik KTP-el di MPP Graha Sewaka Dharma atau kantor desa/lurah sesuai jadwal.",
        channel: "online",
        linkLabel: "Buka Taring Dukcapil Denpasar",
        linkUrl: "https://taringdukcapil.denpasarkota.go.id/",
      },
    ],
  },
  {
    serviceSlug: "akta-kelahiran",
    regionCode: "kota-denpasar",
    localPortalName: "Taring Dukcapil — Paket Aku Lahir Denpasar",
    localPortalUrl: "https://taringdukcapil.denpasarkota.go.id/",
    summary:
      "Pencatatan Akta Kelahiran warga Kota Denpasar diajukan daring melalui Taring Dukcapil dan langsung terintegrasi dengan pembaruan KK.",
  },
];
