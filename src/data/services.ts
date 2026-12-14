import type { BureaucracyService } from "@/types/bureaucracy";

export const SERVICES: BureaucracyService[] = [
  {
    slug: "ktp-elektronik",
    name: "e-KTP (KTP Elektronik)",
    shortName: "e-KTP",
    category: "kependudukan",
    agency: "Disdukcapil / Kemendagri",
    summary:
      "Perekaman baru usia 17 tahun, cetak ulang karena hilang atau rusak, perubahan data, hingga pindah domisili.",
    keywords: [
      "ktp",
      "ektp",
      "e-ktp",
      "hilang",
      "rusak",
      "perekaman",
      "pindah domisili",
      "ikd",
      "dukcapil",
    ],
    estimatedTime: "1 hari kerja (jika blangko tersedia)",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "UU No. 24 Tahun 2013 & Perpres 96/2018 (Dukcapil Kemendagri)",
        url: "https://dukcapil.kemendagri.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Apa keperluan pengurusan e-KTP Anda?",
        defaultValue: "hilang",
        options: [
          { value: "baru", label: "Baru (Usia 17 / Belum Pernah Rekam)" },
          { value: "hilang", label: "Hilang" },
          { value: "rusak", label: "Rusak / Foto Buram" },
          { value: "ubah_data", label: "Ubah Data / Status" },
          { value: "pindah", label: "Pindah Domisili" },
        ],
      },
    ],
    requirements: [
      {
        id: "ktp-kk",
        title: "Kartu Keluarga (KK) terbaru",
        detail:
          "Bawa asli atau cetakan PDF HVS A4 ber-QR Code dari Dukcapil. Sesuai Perpres 96/2018, fotokopi KK saja sudah cukup tanpa surat pengantar RT/RW.",
        kind: "fotokopi",
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "ktp-surat-hilang",
        title: "Surat Keterangan Kehilangan dari Kepolisian",
        detail:
          "Diurus gratis di Polsek/Polres terdekat dengan menyebutkan nomor NIK (bisa dilihat dari KK).",
        kind: "asli",
        when: { kondisi: "hilang" },
      },
      {
        id: "ktp-fisik-lama",
        title: "Fisik e-KTP lama",
        detail:
          "Wajib diserahkan ke petugas loket untuk ditarik dan diganti dengan blangko baru.",
        kind: "asli",
        when: { kondisi: ["rusak", "ubah_data", "pindah"] },
      },
      {
        id: "ktp-bukti-ubah",
        title: "Dokumen bukti perubahan data",
        detail:
          "Contoh: Buku Nikah / Akta Perkawinan (ubah status), Ijazah terakhir (gelar), atau SK pindah kerja.",
        kind: "asli",
        when: { kondisi: "ubah_data" },
      },
      {
        id: "ktp-skpwni",
        title: "Surat Keterangan Pindah (SKPWNI)",
        detail:
          "Diterbitkan oleh Disdukcapil daerah asal sebelum lapor datang di daerah tujuan.",
        kind: "asli",
        when: { kondisi: "pindah" },
      },
      {
        id: "ktp-akta-lahir",
        title: "Akta Kelahiran (opsional untuk verifikasi data awal)",
        detail:
          "Membantu memastikan ejaan nama dan tanggal lahir tepat sebelum perekaman biometrik.",
        kind: "fotokopi",
        optional: true,
        when: { kondisi: "baru" },
      },
      {
        id: "ktp-hp-ikd",
        title: "Smartphone dengan aplikasi Identitas Kependudukan Digital (IKD)",
        detail:
          "Disarankan sekalian minta petugas Dukcapil aktivasi IKD (KTP digital) di HP Anda mumpung datang langsung.",
        kind: "digital",
        optional: true,
      },
    ],
    steps: [
      {
        id: "ktp-step-hilang",
        title: "Buat Surat Kehilangan di Polsek/Polres",
        description:
          "Datang ke ruang SPKT Polsek atau Polres terdekat (tidak harus sesuai domisili KTP) dengan membawa KK/foto NIK. Proses sekitar 10–15 menit dan gratis.",
        channel: "offline",
        when: { kondisi: "hilang" },
        tip: "Sebutkan semua dokumen yang ikut hilang dalam satu surat (KTP, SIM, STNK, kartu ATM) agar tidak bolak-balik.",
      },
      {
        id: "ktp-step-online",
        title: "Cek kanal antrean online Dukcapil domisili Anda",
        description:
          "Banyak Disdukcapil kota/kabupaten menyediakan pendaftaran antrean atau pengajuan cetak ulang lewat aplikasi/WhatsApp resmi daerah. Pilih domisili Anda di bagian atas untuk melihat portal lokal.",
        channel: "online",
        linkLabel: "Portal Dukcapil Kemendagri",
        linkUrl: "https://dukcapil.kemendagri.go.id/",
        tip: "Jika daerah Anda belum punya aplikasi lokal, Anda bisa langsung datang ke kantor kecamatan, Disdukcapil, atau Mal Pelayanan Publik (MPP).",
      },
      {
        id: "ktp-step-rekam",
        title: "Perekaman biometrik (foto, sidik jari, iris mata)",
        description:
          "Khusus perekaman baru usia 17 tahun, pemohon wajib hadir langsung karena tidak bisa diwakilkan. Kenakan baju berkerah dan rapi.",
        channel: "offline",
        when: { kondisi: "baru" },
        tip: "Latar foto biasanya merah (tahun lahir ganjil) atau biru (tahun lahir genap) — hindari baju warna yang sama dengan latar agar hasil foto tidak menyatu.",
      },
      {
        id: "ktp-step-loket",
        title: "Verifikasi berkas & cetak e-KTP di loket Dukcapil / MPP",
        description:
          "Serahkan berkas ke petugas loket. Setelah data diverifikasi, e-KTP langsung dicetak di tempat bila stok blangko tersedia.",
        channel: "offline",
        tip: "Datang sebelum pukul 09.00 pagi karena sebagian loket kecamatan membatasi kuota cetak harian sesuai stok blangko.",
      },
      {
        id: "ktp-step-ikd",
        title: "Sekalian aktivasi IKD (KTP Digital)",
        description:
          "Tunjukkan aplikasi IKD di HP Anda kepada petugas untuk pemindaian QR aktivasi. IKD sangat berguna sebagai cadangan resmi bila suatu saat fisik KTP tertinggal atau blangko kosong.",
        channel: "online",
      },
    ],
    fees: [
      {
        id: "ktp-fee-pnbp",
        label: "Biaya penerbitan / cetak ulang e-KTP",
        amount: 0,
        note: "Sesuai Pasal 79A UU No. 24 Tahun 2013, seluruh pengurusan dokumen kependudukan GRATIS.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Jika terjadi perubahan data (status kawin/alamat), pastikan Kartu Keluarga sudah diperbarui terlebih dahulu — banyak loket langsung memproses KK + e-KTP bersamaan.",
      "Tidak ada pungutan resmi untuk pengurusan e-KTP. Jika diminta biaya oleh oknum, laporkan lewat SP4N-LAPOR (lapor.go.id).",
    ],
  },

  {
    slug: "kartu-keluarga",
    name: "Kartu Keluarga (KK)",
    shortName: "Kartu Keluarga",
    category: "kependudukan",
    agency: "Disdukcapil / Kemendagri",
    summary:
      "Pembaruan KK karena bayi baru lahir, pisah KK setelah menikah, perubahan data anggota, atau KK hilang/rusak.",
    keywords: [
      "kk",
      "kartu keluarga",
      "pisah kk",
      "menikah",
      "bayi lahir",
      "akta kelahiran",
      "dukcapil",
      "cetak mandiri",
    ],
    estimatedTime: "1–3 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Permendagri 109/2019 (Cetak Mandiri HVS A4 80gr & TTE)",
        url: "https://dukcapil.kemendagri.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Apa alasan pengurusan Kartu Keluarga?",
        defaultValue: "tambah_bayi",
        options: [
          { value: "tambah_bayi", label: "Tambah Bayi Baru Lahir (+ Akta)" },
          { value: "pisah_menikah", label: "Pisah KK / Baru Menikah" },
          { value: "ubah_data", label: "Ubah Data / Anggota Meninggal" },
          { value: "hilang_rusak", label: "Hilang atau Rusak" },
        ],
      },
    ],
    requirements: [
      {
        id: "kk-lama",
        title: "Kartu Keluarga (KK) asli yang lama",
        detail:
          "Untuk kasus pisah KK setelah menikah, siapkan KK orang tua dari kedua belah pihak (suami dan istri).",
        kind: "asli",
        when: { kondisi: ["tambah_bayi", "pisah_menikah", "ubah_data"] },
      },
      {
        id: "kk-ktp",
        title: "e-KTP pemohon / pasangan",
        detail: "Asli untuk verifikasi dan fotokopi 1 lembar.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "kk-skl",
        title: "Surat Keterangan Lahir (SKL) dari RS / Bidan / Klinik",
        detail:
          "Pastikan nama orang tua di SKL sama persis dengan ejaan di KK & Buku Nikah.",
        kind: "asli",
        when: { kondisi: "tambah_bayi" },
      },
      {
        id: "kk-buku-nikah",
        title: "Buku Nikah / Kutipan Akta Perkawinan",
        detail:
          "Diperlukan untuk mencatat status kawin tercatat dan nama orang tua pada Akta Kelahiran anak.",
        kind: "asli",
        when: { kondisi: ["tambah_bayi", "pisah_menikah"] },
      },
      {
        id: "kk-f102",
        title: "Formulir F-1.02 / F-1.06 (tersedia di loket atau portal online)",
        detail:
          "Formulir pendaftaran peristiwa kependudukan / perubahan elemen data.",
        kind: "lainnya",
      },
      {
        id: "kk-bukti-ubah",
        title: "Dokumen bukti perubahan (Ijazah / SK Kerja / Surat Kematian)",
        detail: "Sesuaikan dengan elemen data yang ingin diubah atau dihapus.",
        kind: "asli",
        when: { kondisi: "ubah_data" },
      },
      {
        id: "kk-surat-hilang",
        title: "Surat Keterangan Kehilangan dari Kepolisian (jika hilang)",
        detail:
          "Jika hanya rusak, cukup bawa fisik KK yang rusak tanpa perlu surat polisi.",
        kind: "asli",
        when: { kondisi: "hilang_rusak" },
      },
      {
        id: "kk-email-aktif",
        title: "Alamat email & nomor WhatsApp aktif",
        detail:
          "Dukcapil akan mengirimkan file PDF KK resmi bertanda tangan elektronik (QR Code) ke email Anda.",
        kind: "digital",
      },
    ],
    steps: [
      {
        id: "kk-step-online",
        title: "Ajukan lewat portal online Dukcapil daerah (jika tersedia)",
        description:
          "Sebagian besar kota besar memproses KK 100% online. Unggah foto/scan dokumen asli yang jelas dan tidak terpotong.",
        channel: "online",
        tip: "Untuk bayi baru lahir, ajukan sekaligus paket 3-in-1 (KK baru + Akta Kelahiran + KIA) agar tidak mengurus dua kali.",
      },
      {
        id: "kk-step-loket",
        title: "Atau serahkan berkas langsung ke loket Dukcapil / Kelurahan / MPP",
        description:
          "Jika daerah Anda belum mendukung penuh pengajuan daring, datang ke loket pelayanan Dukcapil setempat membawa berkas asli.",
        channel: "offline",
      },
      {
        id: "kk-step-cetak",
        title: "Terima PDF & cetak mandiri di kertas HVS A4 80 gram",
        description:
          "Setelah disetujui, Anda menerima tautan/PDF KK dengan Tanda Tangan Elektronik (QR Code). Simpan file PDF-nya baik-baik; Anda bisa mencetak sendiri kapan saja di kertas HVS putih A4 80 gram.",
        channel: "online",
        tip: "KK cetakan HVS A4 ber-QR Code sah secara hukum di bank, imigrasi, sekolah, maupun kepolisian — tidak perlu dilegalisasi lagi.",
      },
    ],
    fees: [
      {
        id: "kk-fee-pnbp",
        label: "Biaya penerbitan & perubahan Kartu Keluarga",
        amount: 0,
        note: "Gratis sesuai UU Adminduk. Cetak mandiri menggunakan kertas HVS A4 biasa.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Setelah pisah KK karena menikah, jika pasangan berasal dari kota berbeda, urus dulu Surat Pindah (SKPWNI) dari Dukcapil daerah asal.",
      "Selalu simpan file PDF KK di Google Drive/cloud pribadi. Jika suatu saat fisik KK hilang, Anda tinggal cetak ulang tanpa perlu mengurus surat kehilangan lagi.",
    ],
  },

  {
    slug: "sim",
    name: "SIM (Surat Izin Mengemudi)",
    shortName: "SIM A / C",
    category: "kendaraan",
    agency: "Korlantas Polri (Satpas)",
    summary:
      "Pembuatan SIM baru, perpanjangan online lewat aplikasi SINAR, dan penerbitan ulang SIM hilang atau rusak.",
    keywords: [
      "sim",
      "sim a",
      "sim c",
      "perpanjang sim",
      "sinar",
      "digital korlantas",
      "satpas",
      "hilang",
      "bpjs",
    ],
    estimatedTime: "Perpanjang online 3–7 hari (termasuk kirim); Satpas 1–3 jam",
    priceSummary: "PNBP mulai Rp75.000",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "PP No. 76 Tahun 2020 tentang Tarif PNBP Polri",
        url: "https://korlantas.polri.go.id/",
      },
      {
        label: "Digital Korlantas POLRI (Aplikasi SINAR)",
        url: "https://digitalkorlantas.polri.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Jenis pengurusan SIM?",
        defaultValue: "perpanjang",
        options: [
          { value: "perpanjang", label: "Perpanjang (Belum Lewat Masa Berlaku)" },
          { value: "baru", label: "Buat Baru / Telat Perpanjang" },
          { value: "hilang_rusak", label: "Hilang atau Rusak" },
        ],
      },
      {
        id: "golongan",
        label: "Golongan SIM yang diurus?",
        defaultValue: "sim_c",
        options: [
          { value: "sim_c", label: "SIM C (Sepeda Motor)" },
          { value: "sim_a", label: "SIM A (Mobil Penumpang)" },
        ],
      },
    ],
    requirements: [
      {
        id: "sim-ktp",
        title: "e-KTP asli & fotokopi (atau foto jelas untuk SINAR)",
        detail: "Usia minimal 17 tahun untuk SIM A dan SIM C.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "sim-lama",
        title: "SIM lama asli",
        detail:
          "Untuk perpanjangan, masa berlaku tidak boleh sudah lewat meski 1 hari. Jika lewat, wajib proses pembuatan SIM baru.",
        kind: "asli",
        when: { kondisi: "perpanjang" },
      },
      {
        id: "sim-surat-hilang",
        title: "Surat Keterangan Kehilangan dari Kepolisian",
        detail:
          "Wajib jika SIM hilang. Bila rusak, cukup bawa fisik SIM yang rusak.",
        kind: "asli",
        when: { kondisi: "hilang_rusak" },
      },
      {
        id: "sim-bpjs",
        title: "Bukti Kepesertaan JKN / BPJS Kesehatan Aktif",
        detail:
          "Sesuai ketentuan terbaru Polri (Perpol 2/2023), pemohon SIM wajib memiliki kepesertaan JKN aktif (cek status di Mobile JKN / WA PANDAWA).",
        kind: "digital",
        sourceServiceSlug: "bpjs-kesehatan",
      },
      {
        id: "sim-rikkes",
        title: "Surat Keterangan Sehat Jasmani (e-Rikkes)",
        detail:
          "Bisa diakses online lewat erikkes.id (untuk perpanjang via SINAR) atau di klinik dokter yang ditunjuk dekat Satpas.",
        kind: "digital",
      },
      {
        id: "sim-psikologi",
        title: "Hasil Tes Psikologi (app.eppsi.id)",
        detail:
          "Berlaku untuk pembuatan baru maupun perpanjangan. Dapat dikerjakan online lewat ePPsi atau langsung di lokasi Satpas.",
        kind: "digital",
      },
      {
        id: "sim-pasfoto",
        title: "Pasfoto digital berlatar biru + tanda tangan di kertas putih",
        detail:
          "Khusus perpanjangan online lewat aplikasi Digital Korlantas POLRI (SINAR). Tidak boleh memakai kacamata/topi.",
        kind: "digital",
        when: { kondisi: "perpanjang" },
      },
    ],
    steps: [
      {
        id: "sim-step-sinar",
        title: "Perpanjang online lewat aplikasi Digital Korlantas POLRI (SINAR)",
        description:
          "Unduh aplikasi Digital Korlantas POLRI, verifikasi NIK & wajah, selesaikan tes e-Rikkes & ePPsi di dalam ekosistemnya, lalu pilih menu SINAR > Perpanjangan SIM dan pilih pengiriman via Pos Indonesia.",
        channel: "online",
        linkLabel: "Info Resmi Digital Korlantas",
        linkUrl: "https://digitalkorlantas.polri.go.id/",
        when: { kondisi: "perpanjang" },
        tip: "Ajukan H-30 sampai H-14 sebelum SIM mati agar aman dari antrean verifikasi dan durasi pengiriman kurir.",
      },
      {
        id: "sim-step-simkel",
        title: "Alternatif offline: SIM Keliling atau Satpas terdekat",
        description:
          "Jika ingin jadi di hari yang sama, datangi layanan SIM Keliling atau Gerai SIM di Mal Pelayanan Publik dengan membawa KTP, SIM lama, dan bukti JKN aktif.",
        channel: "offline",
        when: { kondisi: "perpanjang" },
        tip: "SIM Keliling biasanya hanya melayani perpanjangan SIM A dan SIM C yang belum kedaluwarsa.",
      },
      {
        id: "sim-step-satpas-baru",
        title: "Datang ke Satpas Polres untuk ujian teori & praktik",
        description:
          "Pembuatan SIM baru (atau telat perpanjang) wajib hadir langsung di Satpas: daftar di loket/aplikasi, bayar PNBP di loket BRI, ikuti ujian teori berbasis komputer dan ujian praktik lapangan.",
        channel: "offline",
        when: { kondisi: "baru" },
        tip: "Pelajari modul e-AVIS (soal ujian teori resmi Korlantas) sebelum datang. Sejak 2023, lintasan praktik motor sudah tidak memakai pola angka 8 & zig-zag, melainkan huruf S.",
      },
      {
        id: "sim-step-hilang",
        title: "Datang ke Satpas penerbit / terdekat untuk cetak ulang SIM",
        description:
          "Bawa Surat Kehilangan Polisi, e-KTP, bukti JKN aktif, serta tes kesehatan & psikologi. Jika masa berlaku SIM masih aktif, Anda tidak perlu mengulang ujian teori/praktik.",
        channel: "offline",
        when: { kondisi: "hilang_rusak" },
      },
    ],
    fees: [
      {
        id: "sim-pnbp-c-perpanjang",
        label: "PNBP Perpanjangan SIM C (PP 76/2020)",
        amount: 75000,
        isOfficialPnbp: true,
        when: { kondisi: ["perpanjang", "hilang_rusak"], golongan: "sim_c" },
      },
      {
        id: "sim-pnbp-a-perpanjang",
        label: "PNBP Perpanjangan SIM A (PP 76/2020)",
        amount: 80000,
        isOfficialPnbp: true,
        when: { kondisi: ["perpanjang", "hilang_rusak"], golongan: "sim_a" },
      },
      {
        id: "sim-pnbp-c-baru",
        label: "PNBP Pembuatan Baru SIM C (PP 76/2020)",
        amount: 100000,
        isOfficialPnbp: true,
        when: { kondisi: "baru", golongan: "sim_c" },
      },
      {
        id: "sim-pnbp-a-baru",
        label: "PNBP Pembuatan Baru SIM A (PP 76/2020)",
        amount: 120000,
        isOfficialPnbp: true,
        when: { kondisi: "baru", golongan: "sim_a" },
      },
      {
        id: "sim-opt-rikkes",
        label: "Estimasi Tes Kesehatan (e-Rikkes / Klinik)",
        amount: 40000,
        note: "Di luar PNBP. Tarif bervariasi antar klinik/daerah (sekitar Rp35.000–Rp50.000).",
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: true,
      },
      {
        id: "sim-opt-psikologi",
        label: "Estimasi Tes Psikologi (ePPsi)",
        amount: 60000,
        note: "Di luar PNBP. Tarif online ePPsi sekitar Rp37.500–Rp100.000 tergantung penyelenggara.",
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: true,
      },
      {
        id: "sim-opt-ongkir",
        label: "Estimasi Ongkir Pos Indonesia (jika via SINAR)",
        amount: 20000,
        note: "Hanya berlaku bila memilih pengiriman kurir lewat aplikasi SINAR.",
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: false,
        when: { kondisi: "perpanjang" },
      },
    ],
    fieldTips: [
      "Periksa status BPJS Kesehatan sebelum berangkat. Jika menunggak, aktifkan program cicilan REHAB di Mobile JKN agar verifikasi di Satpas/SINAR tidak tertolak.",
      "Pembayaran PNBP resmi dilakukan melalui bank mitra (BRI / Virtual Account), bukan tunai ke perorangan.",
    ],
  },

  {
    slug: "stnk-pajak",
    name: "STNK & Pajak Kendaraan",
    shortName: "STNK & Pajak",
    category: "kendaraan",
    agency: "Samsat (Polri, Bapenda, Jasa Raharja)",
    summary:
      "Pengesahan pajak tahunan lewat aplikasi SIGNAL, ganti plat nomor 5 tahunan di Samsat, dan pengurusan STNK hilang.",
    keywords: [
      "stnk",
      "pajak motor",
      "pajak mobil",
      "samsat",
      "signal",
      "ganti plat",
      "5 tahunan",
      "cek fisik",
      "hilang",
    ],
    estimatedTime: "Tahunan online 15 menit; 5 tahunan di Samsat 2–4 jam",
    priceSummary: "Sesuai PKB + PNBP (5 thn)",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "SIGNAL — Samsat Digital Nasional",
        url: "https://samsatdigital.id/",
      },
      {
        label: "PP No. 76 Tahun 2020 (PNBP STNK & TNKB)",
        url: "https://korlantas.polri.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Layanan STNK yang dibutuhkan?",
        defaultValue: "tahunan",
        options: [
          { value: "tahunan", label: "Pajak Tahunan (Pengesahan)" },
          { value: "lima_tahunan", label: "Pajak 5 Tahunan (Ganti STNK & Plat)" },
          { value: "hilang", label: "STNK Hilang (Duplikat)" },
        ],
      },
      {
        id: "kendaraan",
        label: "Jenis kendaraan?",
        defaultValue: "motor",
        options: [
          { value: "motor", label: "Sepeda Motor (Roda 2 / 3)" },
          { value: "mobil", label: "Mobil (Roda 4 atau lebih)" },
        ],
      },
    ],
    requirements: [
      {
        id: "stnk-ktp",
        title: "e-KTP asli sesuai nama pemilik di STNK/BPKB",
        detail:
          "Jika kendaraan belum balik nama dan KTP pemilik lama tidak tersedia, pertimbangkan langsung proses BBNKB (balik nama) karena syarat utama pengesahan adalah KTP sesuai nama di STNK.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "stnk-asli",
        title: "STNK asli & lembar notice pajak terakhir",
        detail: "Siapkan fotokopi 1–2 lembar jika mengurus langsung di Samsat.",
        kind: "asli",
        when: { kondisi: ["tahunan", "lima_tahunan"] },
      },
      {
        id: "stnk-bpkb",
        title: "BPKB asli & fotokopi",
        detail:
          "Jika BPKB masih diagunkan di leasing/bank, minta Surat Keterangan Leasing + fotokopi BPKB yang dilegalisasi leasing.",
        kind: "asli",
        when: { kondisi: ["lima_tahunan", "hilang"] },
      },
      {
        id: "stnk-kendaraan",
        title: "Unit kendaraan dibawa ke Samsat untuk Cek Fisik",
        detail:
          "Petugas akan menggesek nomor rangka dan nomor mesin langsung pada kendaraan.",
        kind: "lainnya",
        when: { kondisi: ["lima_tahunan", "hilang"] },
      },
      {
        id: "stnk-surat-hilang",
        title: "Surat Keterangan Kehilangan dari Polsek/Polres",
        detail:
          "Cantumkan nomor polisi, nomor rangka, dan nomor mesin (lihat di BPKB).",
        kind: "asli",
        when: { kondisi: "hilang" },
      },
      {
        id: "stnk-surat-kuasa",
        title: "Surat Kuasa bermaterai Rp10.000 (hanya jika diwakilkan)",
        detail: "Tidak diperlukan jika pemilik kendaraan datang sendiri atau 1 KK di aplikasi SIGNAL.",
        kind: "materai",
        optional: true,
      },
    ],
    steps: [
      {
        id: "stnk-step-signal",
        title: "Bayar pajak tahunan online lewat aplikasi SIGNAL",
        description:
          "Registrasi akun & verifikasi wajah di aplikasi SIGNAL, tambahkan data kendaraan (atas nama sendiri atau anggota dalam 1 KK), bayar lewat bank/QRIS, lalu pilih pengiriman lembar TBPKP via Pos atau gunakan e-Pengesahan digital.",
        channel: "online",
        linkLabel: "Situs Resmi SIGNAL",
        linkUrl: "https://samsatdigital.id/",
        when: { kondisi: "tahunan" },
        tip: "Simpan QR Code e-Pengesahan di HP Anda dan cetak/tempel TBPKP yang dikirim Pos saat tiba.",
      },
      {
        id: "stnk-step-samsat-tahunan",
        title: "Alternatif offline: Samsat Keliling / Drive-Thru / Gerai Mal",
        description:
          "Bawa e-KTP asli dan STNK asli ke gerai Samsat terdekat. Proses pengesahan tahunan biasanya selesai dalam 15–30 menit.",
        channel: "offline",
        when: { kondisi: "tahunan" },
      },
      {
        id: "stnk-step-cek-fisik",
        title: "Lakukan Cek Fisik kendaraan di Samsat Induk",
        description:
          "Masuk langsung ke area Cek Fisik di Samsat induk sesuai domisili pelat nomor. Petugas menggesek nomor rangka & mesin, lalu legalisasi hasil gesekan di loket cek fisik.",
        channel: "offline",
        when: { kondisi: ["lima_tahunan", "hilang"] },
        tip: "Layanan cek fisik resmi di Samsat GRATIS. Siapkan fotokopi KTP, STNK, dan BPKB sebelum masuk gedung utama agar tidak antre fotokopi.",
      },
      {
        id: "stnk-step-loket-5thn",
        title: "Daftar loket progresif, bayar kasir, ambil STNK & Plat baru",
        description:
          "Serahkan map berkas + hasil cek fisik ke loket pendaftaran, tunggu panggilan kasir untuk membayar PKB + SWDKLLJ + PNBP STNK & TNKB, lalu ambil STNK baru dan tukar resi di loket cetak plat nomor.",
        channel: "offline",
        when: { kondisi: "lima_tahunan" },
      },
      {
        id: "stnk-step-hilang-blokir",
        title: "Cek blokir & terbitkan STNK duplikat di Samsat Induk",
        description:
          "Setelah cek fisik, serahkan Surat Kehilangan Polisi, BPKB asli, dan KTP ke loket STNK hilang untuk pengecekan bebas tilang/blokir sebelum cetak STNK baru.",
        channel: "offline",
        when: { kondisi: "hilang" },
      },
    ],
    fees: [
      {
        id: "stnk-swdkllj-motor",
        label: "SWDKLLJ Jasa Raharja (Sepeda Motor)",
        amount: 35000,
        note: "Tarif wajib tahunan Jasa Raharja. Di luar nilai PKB kendaraan (tergantung NJKB & provinsi).",
        isOfficialPnbp: true,
        when: { kendaraan: "motor", kondisi: ["tahunan", "lima_tahunan"] },
      },
      {
        id: "stnk-swdkllj-mobil",
        label: "SWDKLLJ Jasa Raharja (Mobil Penumpang)",
        amount: 143000,
        note: "Tarif wajib tahunan Jasa Raharja. Di luar nilai PKB kendaraan (tergantung NJKB & provinsi).",
        isOfficialPnbp: true,
        when: { kendaraan: "mobil", kondisi: ["tahunan", "lima_tahunan"] },
      },
      {
        id: "stnk-pnbp-cetak-motor",
        label: "PNBP Penerbitan STNK Roda 2/3 (PP 76/2020)",
        amount: 100000,
        isOfficialPnbp: true,
        when: { kendaraan: "motor", kondisi: ["lima_tahunan", "hilang"] },
      },
      {
        id: "stnk-pnbp-cetak-mobil",
        label: "PNBP Penerbitan STNK Roda 4+ (PP 76/2020)",
        amount: 200000,
        isOfficialPnbp: true,
        when: { kendaraan: "mobil", kondisi: ["lima_tahunan", "hilang"] },
      },
      {
        id: "stnk-pnbp-tnkb-motor",
        label: "PNBP Penerbitan TNKB / Plat Nomor Roda 2/3",
        amount: 60000,
        isOfficialPnbp: true,
        when: { kendaraan: "motor", kondisi: "lima_tahunan" },
      },
      {
        id: "stnk-pnbp-tnkb-mobil",
        label: "PNBP Penerbitan TNKB / Plat Nomor Roda 4+",
        amount: 100000,
        isOfficialPnbp: true,
        when: { kendaraan: "mobil", kondisi: "lima_tahunan" },
      },
      {
        id: "stnk-opt-materai",
        label: "Materai Rp10.000 (jika pakai Surat Kuasa)",
        amount: 10000,
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: false,
      },
    ],
    fieldTips: [
      "Nilai PKB (Pajak Kendaraan Bermotor) dan opsen PKB tiap kendaraan berbeda sesuai NJKB & Bapenda provinsi — cek nominal pastinya di notice STNK tahun lalu atau aplikasi SIGNAL.",
      "Pajak 5 tahunan hanya bisa dilakukan di Samsat Induk sesuai domisili pelat nomor, tidak bisa di Samsat Keliling.",
    ],
  },

  {
    slug: "paspor",
    name: "Paspor RI",
    shortName: "Paspor RI",
    category: "imigrasi",
    agency: "Direktorat Jenderal Imigrasi",
    summary:
      "Pembuatan paspor baru, penggantian habis masa berlaku, serta pengurusan paspor hilang/rusak lewat aplikasi M-Paspor.",
    keywords: [
      "paspor",
      "passport",
      "epaspor",
      "e-paspor",
      "m-paspor",
      "imigrasi",
      "percepatan",
      "same day",
      "hilang",
    ],
    estimatedTime: "4 hari kerja (reguler) atau 1 hari (percepatan)",
    priceSummary: "PNBP mulai Rp350.000",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "PP No. 45 Tahun 2024 tentang Tarif PNBP Imigrasi",
        url: "https://www.imigrasi.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Keperluan pengurusan paspor?",
        defaultValue: "baru",
        options: [
          { value: "baru", label: "Buat Paspor Baru" },
          { value: "penggantian", label: "Penggantian (Habis Masa / Penuh)" },
          { value: "hilang", label: "Paspor Hilang" },
          { value: "rusak", label: "Paspor Rusak" },
        ],
      },
      {
        id: "jenis",
        label: "Jenis & masa berlaku paspor?",
        defaultValue: "epaspor_10",
        options: [
          {
            value: "epaspor_10",
            label: "E-Paspor 10 Tahun",
            hint: "Direkomendasikan (bebas visa waiver Jepang & autogate)",
          },
          { value: "epaspor_5", label: "E-Paspor 5 Tahun" },
          { value: "biasa_10", label: "Paspor Biasa 10 Tahun" },
          { value: "biasa_5", label: "Paspor Biasa 5 Tahun" },
        ],
      },
    ],
    requirements: [
      {
        id: "paspor-ktp",
        title: "e-KTP asli & fotokopi ukuran A4 (jangan digunting)",
        detail: "Fotokopi KTP di kertas A4 utuh, tidak perlu dipotong kecil.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "paspor-kk",
        title: "Kartu Keluarga (KK) asli & fotokopi",
        detail: "Pastikan ejaan nama, tempat, dan tanggal lahir konsisten dengan KTP dan Akta.",
        kind: "asli",
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "paspor-pendukung",
        title: "Salah satu dari: Akta Kelahiran / Ijazah / Buku Nikah",
        detail:
          "Wajib asli & fotokopi A4. Pilih dokumen yang memuat nama lengkap, tempat/tanggal lahir, dan nama orang tua secara identik.",
        kind: "asli",
        when: { kondisi: ["baru", "hilang", "rusak"] },
      },
      {
        id: "paspor-lama",
        title: "Paspor lama asli",
        detail:
          "Untuk penggantian paspor terbitan tahun 2009 ke atas di dalam negeri, cukup e-KTP + paspor lama (bawa KK sebagai cadangan).",
        kind: "asli",
        when: { kondisi: ["penggantian", "rusak"] },
      },
      {
        id: "paspor-surat-hilang",
        title: "Surat Keterangan Kehilangan dari Kepolisian",
        detail:
          "Diperlukan untuk proses Berita Acara Pemeriksaan (BAP) di Kantor Imigrasi.",
        kind: "asli",
        when: { kondisi: "hilang" },
      },
      {
        id: "paspor-mpaspor",
        title: "Bukti antrean & bukti bayar dari aplikasi M-Paspor",
        detail:
          "Pembayaran dilakukan di awal via M-Paspor dalam batas waktu 2 jam setelah memilih jadwal.",
        kind: "digital",
        when: { kondisi: ["baru", "penggantian"] },
      },
    ],
    steps: [
      {
        id: "paspor-step-mpaspor",
        title: "Daftar & bayar PNBP lewat aplikasi M-Paspor",
        description:
          "Unduh M-Paspor, isi kuesioner permohonan, unggah foto berkas asli, pilih Kantor Imigrasi/ULP & tanggal kedatangan, lalu bayar kode billing MPN G3 maksimal dalam 2 jam.",
        channel: "online",
        linkLabel: "Info Resmi Ditjen Imigrasi",
        linkUrl: "https://www.imigrasi.go.id/",
        when: { kondisi: ["baru", "penggantian"] },
        tip: "Kuota M-Paspor biasanya dibuka berkala (sering setiap Jumat atau awal bulan). Cek juga Unit Layanan Paspor (ULP) di mal yang sering lebih lengang.",
      },
      {
        id: "paspor-step-bap",
        title: "Datang langsung ke Kantor Imigrasi untuk proses BAP",
        description:
          "Kasus paspor hilang atau rusak tidak memakai antrean reguler M-Paspor — pemohon wajib datang langsung ke Kantor Imigrasi untuk Berita Acara Pemeriksaan (BAP) oleh petugas.",
        channel: "offline",
        when: { kondisi: ["hilang", "rusak"] },
        tip: "Jika rusak/hilang karena bencana alam/kebakaran/kecurian disertai surat keterangan resmi instansi berwenang, biaya beban dapat dibebaskan.",
      },
      {
        id: "paspor-step-wawancara",
        title: "Wawancara singkat, foto, dan pengambilan sidik jari",
        description:
          "Datang 15 menit sebelum jadwal membawa seluruh dokumen ASLI dan fotokopi A4. Hindari pakaian putih (latar foto putih).",
        channel: "offline",
      },
      {
        id: "paspor-step-ambil",
        title: "Ambil paspor jadi (4 hari kerja) atau kirim via Pos",
        description:
          "Paspor reguler selesai sekitar 4 hari kerja setelah wawancara. Anda bisa mengambil langsung atau memilih layanan antar Pos Indonesia di lokasi.",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "paspor-epaspor-10",
        label: "PNBP E-Paspor Masa Berlaku 10 Tahun (PP 45/2024)",
        amount: 950000,
        note: "Masa berlaku 10 tahun hanya untuk WNI berusia 17 tahun ke atas atau sudah menikah.",
        isOfficialPnbp: true,
        when: { jenis: "epaspor_10" },
      },
      {
        id: "paspor-epaspor-5",
        label: "PNBP E-Paspor Masa Berlaku 5 Tahun (PP 45/2024)",
        amount: 650000,
        isOfficialPnbp: true,
        when: { jenis: "epaspor_5" },
      },
      {
        id: "paspor-biasa-10",
        label: "PNBP Paspor Biasa Non-Elektronik 10 Tahun (PP 45/2024)",
        amount: 650000,
        isOfficialPnbp: true,
        when: { jenis: "biasa_10" },
      },
      {
        id: "paspor-biasa-5",
        label: "PNBP Paspor Biasa Non-Elektronik 5 Tahun (PP 45/2024)",
        amount: 350000,
        isOfficialPnbp: true,
        when: { jenis: "biasa_5" },
      },
      {
        id: "paspor-denda-hilang",
        label: "Biaya Beban Paspor Hilang (PP 45/2024)",
        amount: 1000000,
        note: "Dapat dibebaskan (Rp0) jika hilang karena keadaan kahar/bencana alam dengan surat resmi.",
        isOfficialPnbp: true,
        when: { kondisi: "hilang" },
      },
      {
        id: "paspor-denda-rusak",
        label: "Biaya Beban Paspor Rusak (PP 45/2024)",
        amount: 500000,
        note: "Dapat dibebaskan (Rp0) jika rusak akibat bencana alam atau faktor di luar kendali pemohon.",
        isOfficialPnbp: true,
        when: { kondisi: "rusak" },
      },
      {
        id: "paspor-opt-percepatan",
        label: "Tambahan Layanan Percepatan (Selesai di Hari yang Sama)",
        amount: 1000000,
        note: "Opsional. Kuota terbatas dan dipilih langsung di aplikasi M-Paspor.",
        isOfficialPnbp: true,
        toggleable: true,
        defaultSelected: false,
        when: { kondisi: ["baru", "penggantian"] },
      },
    ],
    fieldTips: [
      "Pastikan ejaan nama di KTP, KK, dan Akta Kelahiran 100% sama (termasuk spasi dan tanda baca). Perbedaan satu huruf saja bisa membuat permohonan ditunda.",
      "Gunakan pakaian rapi berkerah warna gelap atau cerah selain putih agar kontras dengan latar belakang foto paspor.",
    ],
  },

  {
    slug: "skck",
    name: "SKCK (Surat Keterangan Catatan Kepolisian)",
    shortName: "SKCK",
    category: "kepolisian",
    agency: "Kepolisian RI (Polsek / Polres / Polda / Mabes)",
    summary:
      "Penerbitan SKCK baru maupun perpanjangan lewat Super App Presisi untuk melamar kerja, CPNS/BUMN, hingga keperluan luar negeri.",
    keywords: [
      "skck",
      "polisi",
      "presisi",
      "super app presisi",
      "lamar kerja",
      "cpns",
      "bumn",
      "sidik jari",
      "visa",
    ],
    estimatedTime: "30–60 menit di loket setelah daftar online",
    priceSummary: "PNBP Rp30.000",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "PP No. 76 Tahun 2020 tentang PNBP Polri (Portal Resmi Polri)",
        url: "https://polri.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Status pengurusan SKCK?",
        defaultValue: "baru",
        options: [
          { value: "baru", label: "Buat Baru (atau Mati > 1 Tahun)" },
          { value: "perpanjang", label: "Perpanjang (Mati < 1 Tahun)" },
        ],
      },
      {
        id: "keperluan",
        label: "Untuk keperluan apa SKCK ini?",
        defaultValue: "kerja_swasta",
        options: [
          {
            value: "kerja_swasta",
            label: "Melamar Kerja Swasta",
            hint: "Cukup di Polsek / Polres",
          },
          {
            value: "cpns_bumn",
            label: "CPNS / PPPK / BUMN",
            hint: "Wajib tingkat Polres / Polda",
          },
          {
            value: "luar_negeri",
            label: "Visa / Sekolah / Kerja Luar Negeri",
            hint: "Wajib tingkat Polda / Mabes Polri",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "skck-ktp",
        title: "e-KTP asli & fotokopi",
        detail: "Sesuai domisili untuk pengurusan di Polsek/Polres setempat.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "skck-kk",
        title: "Fotokopi Kartu Keluarga (KK)",
        kind: "fotokopi",
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "skck-akta",
        title: "Fotokopi Akta Kelahiran atau Ijazah terakhir",
        kind: "fotokopi",
        when: { kondisi: "baru" },
      },
      {
        id: "skck-bpjs",
        title: "Bukti Kepesertaan JKN / BPJS Kesehatan Aktif",
        detail:
          "Syarat wajib nasional berdasarkan Perpol No. 6 Tahun 2023. Tampilkan status aktif di aplikasi Mobile JKN.",
        kind: "digital",
        sourceServiceSlug: "bpjs-kesehatan",
      },
      {
        id: "skck-foto",
        title: "Pasfoto berwarna ukuran 4x6 latar merah (4–6 lembar)",
        detail:
          "Berpakaian sopan/berkerah, tampak muka utuh. Untuk pemohon berhijab, wajah harus terlihat jelas.",
        kind: "lainnya",
      },
      {
        id: "skck-lama",
        title: "SKCK lama asli atau fotokopi legalisir",
        detail: "Hanya berlaku untuk perpanjangan jika masa berlaku belum lewat 1 tahun.",
        kind: "asli",
        when: { kondisi: "perpanjang" },
      },
      {
        id: "skck-paspor",
        title: "Fotokopi Paspor yang masih berlaku",
        detail: "Wajib untuk keperluan visa/studi/bekerja di luar negeri.",
        kind: "fotokopi",
        when: { keperluan: "luar_negeri" },
        sourceServiceSlug: "paspor",
      },
      {
        id: "skck-presisi",
        title: "Barcode pendaftaran & bukti bayar dari Super App Presisi",
        detail: "Diunduh setelah mengisi formulir SKCK online dan membayar BRIVA Rp30.000.",
        kind: "digital",
      },
    ],
    steps: [
      {
        id: "skck-step-presisi",
        title: "Daftar & bayar lewat Super App Presisi Polri",
        description:
          "Unduh Super App Presisi, verifikasi identitas, pilih menu SKCK > Ajukan SKCK, pilih lokasi pengambilan (Polsek/Polres/Polda sesuai keperluan), lalu bayar PNBP Rp30.000 lewat BRIVA.",
        channel: "online",
        linkLabel: "Portal Resmi Polri (Super App Presisi)",
        linkUrl: "https://polri.go.id/",
        tip: "Pastikan tingkat kantor polisi sesuai keperluan Anda: lamaran CPNS/BUMN umumnya mensyaratkan SKCK minimal tingkat Polres.",
      },
      {
        id: "skck-step-sidikjari",
        title: "Rekam rumus sidik jari (jika belum pernah punya)",
        description:
          "Untuk pembuatan baru, datangi unit Inafis/Identifikasi di Polres terlebih dahulu untuk mendapatkan kartu rumus sidik jari.",
        channel: "offline",
        when: { kondisi: "baru" },
        tip: "Simpan kartu rumus sidik jari atau foto kodenya — berguna agar saat perpanjang nanti tidak perlu rekam ulang.",
      },
      {
        id: "skck-step-cetak",
        title: "Tunjukkan barcode & cetak SKCK fisik di loket",
        description:
          "Datang ke loket SKCK kantor polisi yang dipilih, tunjukkan barcode bukti bayar Presisi serta pasfoto 4x6 latar merah. Petugas mencetak SKCK fisik di tempat.",
        channel: "offline",
        tip: "Minta sekalian legalisasi fotokopi SKCK (3–5 lembar) di loket jika Anda melamar ke beberapa instansi sekaligus.",
      },
    ],
    fees: [
      {
        id: "skck-pnbp",
        label: "PNBP Penerbitan / Perpanjangan SKCK (PP 76/2020)",
        amount: 30000,
        note: "Dibayar resmi melalui BRI Virtual Account (BRIVA) di Super App Presisi atau loket resmi.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Masa berlaku SKCK adalah 6 bulan sejak tanggal diterbitkan.",
      "Jika status BPJS Kesehatan Anda sedang tidak aktif karena tunggakan, daftar dulu program cicilan REHAB di Mobile JKN dan bawa bukti pendaftarannya.",
    ],
  },

  {
    slug: "bpjs-kesehatan",
    name: "BPJS Kesehatan (JKN)",
    shortName: "BPJS Kesehatan",
    category: "kesehatan",
    agency: "BPJS Kesehatan",
    summary:
      "Pendaftaran peserta mandiri baru, penambahan bayi baru lahir, pindah faskes tingkat 1, hingga perubahan segmen kepesertaan.",
    keywords: [
      "bpjs",
      "bpjs kesehatan",
      "jkn",
      "mobile jkn",
      "pandawa",
      "faskes",
      "bayi baru lahir",
      "mandiri",
      "pbpu",
      "resign",
    ],
    estimatedTime: "10–30 menit online (aktivasi peserta baru 14 hari kalender)",
    priceSummary: "Daftar Rp0 · Iuran mulai Rp35.000/bln",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "BPJS Kesehatan — Layanan Mobile JKN & PANDAWA",
        url: "https://www.bpjs-kesehatan.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Layanan BPJS Kesehatan yang ingin diurus?",
        defaultValue: "daftar_mandiri",
        options: [
          { value: "daftar_mandiri", label: "Daftar Baru Mandiri (PBPU)" },
          { value: "tambah_bayi", label: "Daftar Bayi Baru Lahir" },
          { value: "pindah_faskes", label: "Pindah Faskes Tingkat 1" },
          {
            value: "pindah_segmen",
            label: "Pindah Segmen (Resign / Kantor ke Mandiri)",
          },
        ],
      },
      {
        id: "kelas",
        label: "Pilihan kelas perawatan (iuran bulanan per orang)?",
        defaultValue: "kelas_3",
        showWhen: { kondisi: ["daftar_mandiri", "pindah_segmen"] },
        options: [
          { value: "kelas_3", label: "Kelas 3 (Rp35.000/bln)" },
          { value: "kelas_2", label: "Kelas 2 (Rp100.000/bln)" },
          { value: "kelas_1", label: "Kelas 1 (Rp150.000/bln)" },
        ],
      },
    ],
    requirements: [
      {
        id: "bpjs-ktp",
        title: "e-KTP pemohon / kepala keluarga",
        kind: "digital",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "bpjs-kk",
        title: "Kartu Keluarga (KK) terbaru",
        detail:
          "Untuk pendaftaran peserta mandiri, seluruh anggota dalam 1 KK yang belum terdaftar akan didaftarkan sekaligus.",
        kind: "digital",
        sourceServiceSlug: "kartu-keluarga",
        when: { kondisi: ["daftar_mandiri", "tambah_bayi", "pindah_segmen"] },
      },
      {
        id: "bpjs-rekening",
        title: "Buku tabungan / rekening bank untuk autodebet (BCA, Mandiri, BNI, BRI, BTN)",
        detail:
          "Wajib bagi peserta Mandiri (PBPU) Kelas 1 dan Kelas 2; disarankan juga untuk Kelas 3 agar tidak lupa bayar.",
        kind: "digital",
        when: { kondisi: ["daftar_mandiri", "pindah_segmen"] },
      },
      {
        id: "bpjs-skl",
        title: "Surat Keterangan Lahir (SKL) & Kartu JKN Ibu Kandung",
        detail:
          "Bayi baru lahir dari ibu peserta JKN aktif wajib didaftarkan paling lambat 28 hari sejak lahir.",
        kind: "digital",
        when: { kondisi: "tambah_bayi" },
      },
      {
        id: "bpjs-mobilejkn",
        title: "Aplikasi Mobile JKN atau WhatsApp resmi PANDAWA (0811-8165-165)",
        detail:
          "Hampir seluruh administrasi BPJS Kesehatan kini selesai lewat HP tanpa perlu antre di kantor cabang.",
        kind: "digital",
      },
    ],
    steps: [
      {
        id: "bpjs-step-mobilejkn",
        title: "Gunakan aplikasi Mobile JKN (tercepat)",
        description:
          "Buka Mobile JKN, pilih menu Pendaftaran Peserta Baru / Perubahan Data Peserta (Pindah Faskes) sesuai kebutuhan. Ikuti verifikasi OTP dan pilih Faskes Tingkat 1 (Puskesmas/Klinik) terdekat.",
        channel: "online",
        linkLabel: "Portal Resmi BPJS Kesehatan",
        linkUrl: "https://www.bpjs-kesehatan.go.id/",
        tip: "Perubahan Faskes Tingkat 1 bisa dilakukan minimal 3 bulan sekali dan mulai berlaku tanggal 1 bulan berikutnya.",
      },
      {
        id: "bpjs-step-pandawa",
        title: "Atau chat layanan WhatsApp resmi PANDAWA (0811-8165-165)",
        description:
          "Kirim pesan ke nomor WA PANDAWA BPJS Kesehatan pada hari kerja (Senin–Jumat, 08.00–17.00), lalu isi formulir tautan aman yang dikirimkan untuk daftar bayi baru lahir atau pindah segmen.",
        channel: "online",
        when: { kondisi: ["tambah_bayi", "pindah_segmen", "daftar_mandiri"] },
        tip: "Pastikan foto berkas (KK/SKL/KTP) terbaca jelas dan tidak buram agar pengajuan langsung disetujui di hari yang sama.",
      },
      {
        id: "bpjs-step-aktivasi",
        title: "Bayar iuran pertama & cek status aktif",
        description:
          "Untuk peserta Mandiri baru, Virtual Account akan aktif setelah masa tunggu 14 hari kalender sejak pendaftaran. Setelah iuran pertama dibayar, kartu langsung aktif di Mobile JKN.",
        channel: "online",
        when: { kondisi: "daftar_mandiri" },
      },
      {
        id: "bpjs-step-kantor",
        title: "Opsi offline: Kantor Cabang BPJS Kesehatan / MPP terdekat",
        description:
          "Datang hanya jika mengalami kendala NIK tidak sinkron dengan Dukcapil atau kendala autodebet yang tidak bisa diselesaikan lewat PANDAWA.",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "bpjs-fee-admin",
        label: "Biaya administrasi pendaftaran / perubahan data",
        amount: 0,
        note: "Seluruh pengurusan administrasi BPJS Kesehatan gratis.",
        isOfficialPnbp: true,
      },
      {
        id: "bpjs-iuran-3",
        label: "Iuran Bulanan Kelas 3 (per orang/bulan)",
        amount: 35000,
        note: "Tarif resmi Rp42.000 dengan subsidi pemerintah Rp7.000 (Perpres 64/2020).",
        isOfficialPnbp: true,
        when: { kondisi: ["daftar_mandiri", "pindah_segmen"], kelas: "kelas_3" },
      },
      {
        id: "bpjs-iuran-2",
        label: "Iuran Bulanan Kelas 2 (per orang/bulan)",
        amount: 100000,
        note: "Tarif resmi Perpres 64/2020 per orang setiap bulan.",
        isOfficialPnbp: true,
        when: { kondisi: ["daftar_mandiri", "pindah_segmen"], kelas: "kelas_2" },
      },
      {
        id: "bpjs-iuran-1",
        label: "Iuran Bulanan Kelas 1 (per orang/bulan)",
        amount: 150000,
        note: "Tarif resmi Perpres 64/2020 per orang setiap bulan.",
        isOfficialPnbp: true,
        when: { kondisi: ["daftar_mandiri", "pindah_segmen"], kelas: "kelas_1" },
      },
    ],
    fieldTips: [
      "Setelah resign dari kantor, segera ajukan pindah segmen ke Mandiri sebelum akhir bulan agar tidak ada kekosongan proteksi dan tidak terkena masa tunggu 14 hari.",
      "Kartu fisik BPJS tidak wajib dicetak lagi — cukup tunjukkan NIK pada e-KTP atau KIS Digital di aplikasi Mobile JKN saat berobat.",
    ],
  },

  {
    slug: "akta-kelahiran",
    name: "Akta Kelahiran",
    shortName: "Akta Kelahiran",
    category: "kependudukan",
    agency: "Disdukcapil / Kemendagri",
    summary:
      "Penerbitan Akta Kelahiran bayi baru lahir, pelaporan terlambat (dewasa/di atas 60 hari), hingga cetak ulang karena hilang atau rusak.",
    keywords: [
      "akta",
      "akta kelahiran",
      "akte lahir",
      "bayi",
      "lahir",
      "dukcapil",
      "hilang",
      "rusak",
    ],
    estimatedTime: "1–3 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Perpres No. 96 Tahun 2018 & Permendagri 108/2019 (Dukcapil)",
        url: "https://dukcapil.kemendagri.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Status pengurusan Akta Kelahiran?",
        defaultValue: "baru_lahir",
        options: [
          { value: "baru_lahir", label: "Bayi Baru Lahir (< 60 Hari)" },
          { value: "terlambat", label: "Terlambat Lapor (> 60 Hari / Dewasa)" },
          { value: "hilang_rusak", label: "Kutipan Akta Hilang / Rusak" },
        ],
      },
    ],
    requirements: [
      {
        id: "akta-skl",
        title: "Surat Keterangan Lahir (SKL) dari RS / Bidan / Penolong Kelahiran",
        detail:
          "Jika SKL hilang atau lahir di rumah tanpa surat bidan, dapat diganti dengan SPTJM Kebenaran Data Kelahiran (F-2.03) bermaterai Rp10.000 + 2 saksi.",
        kind: "asli",
        when: { kondisi: ["baru_lahir", "terlambat"] },
      },
      {
        id: "akta-kk",
        title: "Kartu Keluarga (KK) orang tua / pemohon",
        detail:
          "Untuk bayi baru lahir, pengajuan Akta Kelahiran biasanya langsung diproses sepaket dengan pembaruan KK.",
        kind: "asli",
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "akta-ktp",
        title: "e-KTP orang tua (atau pemohon jika sudah dewasa)",
        kind: "fotokopi",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "akta-buku-nikah",
        title: "Buku Nikah / Kutipan Akta Perkawinan orang tua",
        detail:
          "Jika orang tua belum memiliki Buku Nikah/Akta Perkawinan tercatat, gunakan SPTJM Kebenaran sebagai Pasangan Suami Istri (F-2.04) bermaterai Rp10.000.",
        kind: "asli",
        when: { kondisi: ["baru_lahir", "terlambat"] },
      },
      {
        id: "akta-surat-hilang",
        title: "Surat Keterangan Kehilangan dari Kepolisian (jika hilang)",
        detail:
          "Jika hanya rusak/sobek, cukup bawa fisik kutipan akta yang rusak tanpa surat polisi.",
        kind: "asli",
        when: { kondisi: "hilang_rusak" },
      },
      {
        id: "akta-sptjm-materai",
        title: "Materai Rp10.000 (hanya bila memakai SPTJM)",
        detail: "Tidak diperlukan jika SKL dan Buku Nikah lengkap.",
        kind: "materai",
        optional: true,
        when: { kondisi: ["baru_lahir", "terlambat"] },
      },
      {
        id: "akta-email",
        title: "Alamat email & nomor WhatsApp aktif",
        detail:
          "File PDF Akta Kelahiran ber-QR Code TTE dikirimkan langsung ke email untuk dicetak mandiri di kertas HVS A4 80 gram.",
        kind: "digital",
      },
    ],
    steps: [
      {
        id: "akta-step-online",
        title: "Ajukan daring melalui portal Dukcapil daerah (atau loket MPP)",
        description:
          "Unggah foto dokumen asli pada portal layanan adminduk kota/kabupaten Anda. Banyak rumah sakit bersalin yang bermitra dengan Dukcapil juga langsung membantu pengajuan paket 3-in-1 (Akta + KK + KIA).",
        channel: "online",
        tip: "Periksa ulang penulisan nama anak — maksimal 60 karakter termasuk spasi dan minimal 2 kata sesuai Permendagri 73/2022.",
      },
      {
        id: "akta-step-offline",
        title: "Alternatif offline: Datang ke loket Disdukcapil / Kecamatan",
        description:
          "Serahkan berkas asli dan formulir F-2.01 di loket Dukcapil setempat jika daerah Anda belum mendukung pengajuan online penuh.",
        channel: "offline",
      },
      {
        id: "akta-step-cetak",
        title: "Unduh PDF & cetak mandiri di kertas HVS A4 80 gram",
        description:
          "Akta Kelahiran versi terbaru menggunakan kertas HVS putih 80 gram dengan Tanda Tangan Elektronik (QR Code) yang sah secara nasional.",
        channel: "online",
      },
    ],
    fees: [
      {
        id: "akta-fee-pnbp",
        label: "Biaya penerbitan / pencetakan ulang Akta Kelahiran",
        amount: 0,
        note: "Gratis sesuai UU Adminduk, termasuk untuk pelaporan yang melewati 60 hari.",
        isOfficialPnbp: true,
      },
      {
        id: "akta-opt-materai",
        label: "Materai Rp10.000 (hanya bila perlu SPTJM)",
        amount: 10000,
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: false,
        when: { kondisi: ["baru_lahir", "terlambat"] },
      },
    ],
    fieldTips: [
      "Pencatatan nama anak kini wajib minimal 2 kata, tidak disingkat, dan tidak memakai angka/tanda baca (Permendagri No. 73 Tahun 2022).",
      "Simpan file PDF asli Akta Kelahiran di cloud agar mudah dicetak ulang jika suatu saat dibutuhkan untuk pendaftaran sekolah atau paspor.",
    ],
  },

  {
    slug: "npwp-coretax",
    name: "NPWP & Aktivasi Coretax",
    shortName: "NPWP / Coretax",
    category: "pajak",
    agency: "Direktorat Jenderal Pajak (DJP)",
    summary:
      "Pendaftaran aktivasi NIK sebagai NPWP untuk pekerja/fresh graduate, aktivasi akun Coretax DJP, hingga pengajuan status Non-Efektif.",
    keywords: [
      "npwp",
      "coretax",
      "pajak",
      "djp",
      "nik npwp",
      "efin",
      "spt",
      "fresh graduate",
      "kerja",
      "non efektif",
    ],
    estimatedTime: "15–30 menit (100% online)",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Portal Resmi Coretax DJP",
        url: "https://coretaxdjp.pajak.go.id/",
      },
      {
        label: "Direktorat Jenderal Pajak (pajak.go.id)",
        url: "https://www.pajak.go.id/id",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Keperluan pengurusan NPWP / Coretax Anda?",
        defaultValue: "daftar_baru",
        options: [
          {
            value: "daftar_baru",
            label: "Daftar Baru (Aktivasi NIK sebagai NPWP)",
          },
          {
            value: "aktivasi_coretax",
            label: "Sudah Punya NPWP Lama → Aktivasi Coretax",
          },
          {
            value: "non_efektif",
            label: "Ajukan Status Non-Efektif (Tidak Berpenghasilan)",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "npwp-ktp",
        title: "Nomor Induk Kependudukan (NIK) pada e-KTP",
        detail:
          "Kini format NPWP Orang Pribadi WNI menggunakan 16 digit NIK yang tervalidasi Dukcapil.",
        kind: "digital",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "npwp-kk",
        title: "Nomor Kartu Keluarga (KK) terbaru",
        detail: "Diperlukan untuk pencocokan data kependudukan otomatis di sistem DJP.",
        kind: "digital",
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "npwp-kontak",
        title: "Email aktif & nomor HP (berpulsa/WA untuk OTP)",
        detail:
          "Pastikan nomor HP pribadi yang selalu aktif karena digunakan untuk kode verifikasi login dan tanda tangan elektronik (Kode Otorisasi DJP).",
        kind: "digital",
      },
      {
        id: "npwp-foto-verifikasi",
        title: "Kamera HP/laptop untuk verifikasi wajah (face recognition)",
        detail:
          "Coretax DJP mencocokkan swafoto secara real-time dengan database Dukcapil.",
        kind: "digital",
        when: { kondisi: ["daftar_baru", "aktivasi_coretax"] },
      },
      {
        id: "npwp-bukti-ne",
        title: "Surat pernyataan / dokumen pendukung tidak lagi berpenghasilan di atas PTKP",
        detail:
          "Misalnya surat paklaring resign, surat keterangan kuliah, atau status istri menggabungkan kewajiban pajak ke NPWP suami.",
        kind: "digital",
        when: { kondisi: "non_efektif" },
      },
    ],
    steps: [
      {
        id: "npwp-step-coretax-baru",
        title: "Daftar & aktivasi NIK lewat portal coretaxdjp.pajak.go.id",
        description:
          "Buka coretaxdjp.pajak.go.id, pilih Pendaftaran Baru > Perorangan (WNI), masukkan NIK dan data KK, lakukan verifikasi email/HP serta verifikasi wajah, lalu unduh kartu NPWP elektronik (PDF).",
        channel: "online",
        linkLabel: "Buka Coretax DJP",
        linkUrl: "https://coretaxdjp.pajak.go.id/",
        when: { kondisi: "daftar_baru" },
        tip: "Setelah akun aktif, jangan lupa sekalian buat Kode Otorisasi DJP (passphrase) agar siap saat pelaporan SPT Tahunan.",
      },
      {
        id: "npwp-step-coretax-existing",
        title: "Aktivasi akun Coretax untuk pemilik NPWP lama",
        description:
          "Pilih menu 'Aktivasi Akun Wajib Pajak' di coretaxdjp.pajak.go.id, centang status sudah terdaftar, masukkan NIK 16 digit, konfirmasi email/no HP terdaftar, dan ikuti verifikasi identitas untuk setel kata sandi baru.",
        channel: "online",
        linkLabel: "Buka Coretax DJP",
        linkUrl: "https://coretaxdjp.pajak.go.id/",
        when: { kondisi: "aktivasi_coretax" },
      },
      {
        id: "npwp-step-ne",
        title: "Ajukan Penetapan Wajib Pajak Non-Efektif (NE)",
        description:
          "Masuk ke akun Coretax DJP > Portal Saya > Perubahan Status > Penetapan Wajib Pajak Non-Efektif, pilih alasan yang sesuai, dan kirim permohonan. Alternatif lain: live chat Kring Pajak 1500200.",
        channel: "online",
        linkLabel: "Layanan Resmi pajak.go.id",
        linkUrl: "https://www.pajak.go.id/id",
        when: { kondisi: "non_efektif" },
        tip: "Status Non-Efektif membebaskan Anda dari kewajiban lapor SPT Tahunan selama penghasilan di bawah PTKP (Rp54 juta/tahun untuk lajang).",
      },
      {
        id: "npwp-step-kpp",
        title: "Opsi offline: KPP Pratama terdekat (hanya jika verifikasi data gagal)",
        description:
          "Jika email/nomor HP lama sudah tidak aktif atau NIK tidak cocok saat validasi online, datang ke loket Helpdesk KPP terdekat membawa e-KTP asli dan KK.",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "npwp-fee-pnbp",
        label: "Biaya pendaftaran NPWP, aktivasi Coretax, & layanan pajak DJP",
        amount: 0,
        note: "Seluruh layanan pendaftaran dan administrasi di Ditjen Pajak 100% gratis.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Begitu NIK aktif sebagai NPWP, Anda wajib melapor SPT Tahunan setiap awal tahun (paling lambat 31 Maret) meskipun pajak sudah dipotong kantor — lapor SPT nihil tetap wajib agar tidak kena denda Rp100.000.",
      "Waspadai situs tiruan berbayar yang menawarkan jasa buat NPWP; pendaftaran resmi hanya di domain .pajak.go.id.",
    ],
  },

  {
    slug: "nib-oss",
    name: "NIB UMKM (Nomor Induk Berusaha)",
    shortName: "NIB UMKM",
    category: "usaha",
    agency: "OSS — Kementerian Investasi / BKPM",
    summary:
      "Pembuatan Nomor Induk Berusaha (NIB) resmi untuk usaha mikro & kecil (UMK) perorangan secara online di OSS RBA.",
    keywords: [
      "nib",
      "oss",
      "umkm",
      "izin usaha",
      "usaha",
      "kbli",
      "bkpm",
      "toko online",
      "kuliner",
      "halal",
    ],
    estimatedTime: "15–30 menit (langsung terbit PDF)",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Portal Resmi OSS RBA (Kementerian Investasi / BKPM)",
        url: "https://oss.go.id/id",
      },
    ],
    questions: [
      {
        id: "skala",
        label: "Jenis & skala usaha yang didaftarkan?",
        defaultValue: "umk_perorangan",
        options: [
          {
            value: "umk_perorangan",
            label: "UMK Perorangan (Modal ≤ Rp5 Miliar)",
            hint: "Cocok untuk warung, kedai, jasa lepas, toko online",
          },
          {
            value: "badan_usaha",
            label: "Badan Usaha (PT Perorangan / CV / PT)",
            hint: "Memerlukan AHU Kemenkumham & NPWP Badan",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "nib-ktp",
        title: "NIK e-KTP pemilik usaha",
        kind: "digital",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "nib-npwp",
        title: "NPWP Pribadi / NIK tervalidasi pajak (atau NPWP Badan untuk CV/PT)",
        detail:
          "Sistem OSS terhubung dengan konfirmasi status wajib pajak (KSWP) DJP.",
        kind: "digital",
        sourceServiceSlug: "npwp-coretax",
      },
      {
        id: "nib-kbli",
        title: "Kode KBLI 5 digit yang sesuai bidang usaha",
        detail:
          "Cek kode KBLI di menu Informasi > KBLI pada oss.go.id sebelum mengisi formulir (mis. 56102 Rumah/Warung Makan, 47911 Perdagangan Eceran Online).",
        kind: "digital",
      },
      {
        id: "nib-lokasi",
        title: "Alamat lengkap, luas lahan, & estimasi modal usaha",
        detail:
          "Untuk usaha risiko rendah di rumah sendiri, cukup isi alamat domisili dan pernyataan mandiri KKPR/SPPL di sistem OSS.",
        kind: "lainnya",
      },
      {
        id: "nib-ahu",
        title: "SK Pengesahan / Sertifikat Pendirian dari AHU Kemenkumham",
        detail:
          "Wajib khusus untuk badan usaha (PT Perorangan, CV, Firma, atau PT).",
        kind: "digital",
        when: { skala: "badan_usaha" },
      },
      {
        id: "nib-kontak",
        title: "Nomor WhatsApp & email aktif khusus usaha",
        kind: "digital",
      },
    ],
    steps: [
      {
        id: "nib-step-daftar",
        title: "Buat akun di oss.go.id (atau aplikasi OSS Indonesia)",
        description:
          "Buka oss.go.id, klik Daftar, pilih skala UMK (modal ≤ Rp5 Miliar), pilih Orang Perseorangan atau Badan Usaha, lalu verifikasi OTP lewat WhatsApp/email.",
        channel: "online",
        linkLabel: "Buka Portal OSS (oss.go.id)",
        linkUrl: "https://oss.go.id/id",
        tip: "Siapkan dulu kode KBLI 5 digit sebelum mulai agar tidak bingung saat memilih jenis kegiatan usaha.",
      },
      {
        id: "nib-step-isi",
        title: "Isi data usaha, pilih KBLI, & setujui pernyataan mandiri",
        description:
          "Masuk ke menu Perizinan Berusaha > Permohonan Baru, lengkapi data KBLI, alamat usaha, perkiraan tenaga kerja, serta centang pernyataan mandiri K3L dan SPPL.",
        channel: "online",
      },
      {
        id: "nib-step-cetak",
        title: "Terbitkan & unduh dokumen NIB (PDF ber-QR Code)",
        description:
          "Untuk usaha dengan tingkat risiko rendah, NIB otomatis terbit seketika dan langsung berlaku sebagai legalitas dasar usaha (termasuk untuk daftar QRIS merchant, KUR bank, dan sertifikasi halal self-declare).",
        channel: "online",
      },
      {
        id: "nib-step-mpp",
        title: "Opsi bantuan tatap muka: Gerai DPMPTSP / Mal Pelayanan Publik",
        description:
          "Jika terkendala pemilihan KBLI atau validasi tata ruang, datang ke loket pendampingan OSS di DPMPTSP kota/kabupaten atau MPP setempat — pendampingan ini gratis.",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "nib-fee-pnbp",
        label: "Biaya penerbitan NIB melalui sistem OSS RBA",
        amount: 0,
        note: "Penerbitan NIB di oss.go.id 100% gratis tanpa biaya administrasi.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Untuk usaha kuliner/makanan skala mikro, NIB adalah pintu masuk utama untuk mengurus Sertifikat Halal Gratis (SEHATI) dan PIRT.",
      "Pastikan data NIK & alamat di KTP sudah sinkron dengan DJP agar proses verifikasi otomatis di OSS tidak tertolak.",
    ],
  },

  {
    slug: "nikah-kua",
    name: "Daftar Nikah KUA (SIMKAH)",
    shortName: "Nikah KUA",
    category: "pernikahan",
    agency: "Kementerian Agama (KUA Kecamatan)",
    summary:
      "Pendaftaran nikah secara daring lewat SIMKAH untuk akad di kantor KUA (gratis Rp0) maupun di luar KUA, termasuk pengurusan surat numpang nikah.",
    keywords: [
      "nikah",
      "kua",
      "simkah",
      "buku nikah",
      "numpang nikah",
      "n1",
      "n2",
      "n4",
      "surat pengantar nikah",
      "kawin",
    ],
    estimatedTime: "Daftar minimal 10 hari kerja sebelum akad",
    priceSummary: "Rp0 (di KUA) · Rp600.000 (luar KUA)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "SIMKAH — Sistem Informasi Manajemen Nikah Kemenag",
        url: "https://simkah4.kemenag.go.id/",
      },
      {
        label: "PP No. 59 Tahun 2018 (PNBP Nikah di Luar KUA)",
        url: "https://kemenag.go.id/",
      },
    ],
    questions: [
      {
        id: "lokasi",
        label: "Di mana akad nikah akan dilangsungkan?",
        defaultValue: "kua",
        options: [
          {
            value: "kua",
            label: "Di Kantor KUA (Hari & Jam Kerja)",
            hint: "Gratis Rp0 resmi negara",
          },
          {
            value: "luar_kua",
            label: "Di Luar KUA / Rumah / Gedung / Akhir Pekan",
            hint: "Tarif PNBP resmi Rp600.000",
          },
        ],
      },
      {
        id: "domisili",
        label: "Apakah lokasi KUA sesuai alamat KTP calon pengantin?",
        defaultValue: "sesuai",
        options: [
          { value: "sesuai", label: "Sesuai Kecamatan KTP" },
          {
            value: "numpang",
            label: "Beda Kecamatan (Numpang Nikah)",
            hint: "Perlu surat rekomendasi dari KUA domisili asal",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "kua-n1",
        title: "Surat Pengantar Nikah (Model N1) dari Kelurahan / Desa",
        detail:
          "Diurus di kantor Kelurahan/Desa sesuai domisili KTP (umumnya diawali surat pengantar RT/RW setempat).",
        kind: "asli",
      },
      {
        id: "kua-ktp-kk",
        title: "e-KTP, Kartu Keluarga (KK), & Akta Kelahiran kedua calon pengantin",
        detail: "Bawa asli saat verifikasi di KUA dan siapkan masing-masing 2 lembar fotokopi.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "kua-pasfoto",
        title: "Pasfoto latar biru ukuran 2x3 (4 lembar) & 4x6 (2 lembar) + file digital",
        detail: "Berpakaian rapi/sopan; file digital diunggah ke SIMKAH untuk pencetakan buku nikah.",
        kind: "lainnya",
      },
      {
        id: "kua-rekomendasi",
        title: "Surat Rekomendasi Nikah dari KUA Kecamatan domisili asal",
        detail:
          "Wajib jika akad nikah dilangsungkan di luar kecamatan alamat KTP calon pengantin (numpang nikah).",
        kind: "asli",
        when: { domisili: "numpang" },
      },
      {
        id: "kua-kesehatan",
        title: "Surat keterangan sehat / imunisasi TT calon pengantin dari Puskesmas",
        detail:
          "Sebagian besar KUA mensyaratkan pemeriksaan kesehatan pranikah / sertifikat Elsimil BKKBN (gratis di Puskesmas).",
        kind: "asli",
      },
      {
        id: "kua-billing",
        title: "Bukti bayar kode billing PNBP Rp600.000 (bank/Pos/e-wallet)",
        detail:
          "Kode billing diterbitkan setelah berkas diverifikasi di KUA/SIMKAH — bayar langsung ke kas negara, bukan tunai ke penghulu.",
        kind: "digital",
        when: { lokasi: "luar_kua" },
      },
    ],
    steps: [
      {
        id: "kua-step-kelurahan",
        title: "Urus surat pengantar nikah (N1) di Kelurahan/Desa domisili",
        description:
          "Datangi RT/RW (bila diminta kelurahan setempat) lalu ke kantor Kelurahan/Desa membawa KTP, KK, dan surat pernyataan belum pernah menikah bermaterai untuk menerbitkan formulir N1.",
        channel: "offline",
      },
      {
        id: "kua-step-simkah",
        title: "Daftar jadwal akad secara online di SIMKAH Kemenag",
        description:
          "Buka simkah4.kemenag.go.id, pilih Provinsi, Kabupaten/Kota, dan KUA Kecamatan tujuan, tentukan tanggal & jam akad, lalu isi biodata kedua calon pengantin dan wali nikah.",
        channel: "online",
        linkLabel: "Buka Portal SIMKAH Kemenag",
        linkUrl: "https://simkah4.kemenag.go.id/",
        tip: "Pendaftaran idealnya dilakukan paling lambat 10 hari kerja sebelum hari akad agar tidak perlu surat dispensasi dari Camat.",
      },
      {
        id: "kua-step-verifikasi",
        title: "Verifikasi berkas fisik, bimbingan perkawinan & cek wali di KUA",
        description:
          "Datang ke KUA Kecamatan tujuan bersama calon pasangan & wali nikah membawa berkas asli. Jika memilih akad di luar KUA, bayar kode billing PNBP Rp600.000 lewat bank/QRIS resmi.",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "kua-fee-gratis",
        label: "PNBP Pencatatan Nikah di Kantor KUA (Hari & Jam Kerja)",
        amount: 0,
        note: "100% gratis sesuai PP No. 59 Tahun 2018.",
        isOfficialPnbp: true,
        when: { lokasi: "kua" },
      },
      {
        id: "kua-fee-luar",
        label: "PNBP Pencatatan Nikah di Luar Kantor KUA / Luar Jam Kerja",
        amount: 600000,
        note: "Disetor langsung ke kas negara melalui kode billing MPN G3 (PP 59/2018).",
        isOfficialPnbp: true,
        when: { lokasi: "luar_kua" },
      },
      {
        id: "kua-opt-materai",
        label: "Estimasi Materai Rp10.000 (surat pernyataan belum menikah)",
        amount: 10000,
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: true,
      },
    ],
    fieldTips: [
      "Setelah akad selesai dan Buku Nikah terbit, segera lanjutkan pisah KK dan ubah status e-KTP (lihat paket Situasi Hidup: Baru Menikah).",
      "Untuk pencatatan perkawinan non-Islam, pencatatan dilakukan di Dinas Dukcapil kota/kabupaten setempat (gratis Rp0) setelah pemberkatan agama.",
    ],
  },

  {
    slug: "bpjs-ketenagakerjaan-jht",
    name: "Klaim JHT BPJS Ketenagakerjaan",
    shortName: "Klaim JHT",
    category: "ketenagakerjaan",
    agency: "BPJS Ketenagakerjaan (JMO / Lapak Asik)",
    summary:
      "Pencairan saldo Jaminan Hari Tua (JHT) setelah resign/PHK lewat aplikasi JMO (saldo ≤ Rp10 juta) atau Lapak Asik (saldo > Rp10 juta).",
    keywords: [
      "jht",
      "bpjs ketenagakerjaan",
      "bpjstk",
      "jmo",
      "lapak asik",
      "resign",
      "phk",
      "cairkan jht",
      "paklaring",
    ],
    estimatedTime: "JMO: 1 hari kerja · Lapak Asik: 5 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Portal Resmi Lapak Asik BPJS Ketenagakerjaan",
        url: "https://lapakasik.bpjsketenagakerjaan.go.id/",
      },
      {
        label: "BPJS Ketenagakerjaan — Aplikasi JMO",
        url: "https://www.bpjsketenagakerjaan.go.id/",
      },
    ],
    questions: [
      {
        id: "saldo",
        label: "Berapa perkiraan total saldo JHT Anda saat ini?",
        defaultValue: "bawah_10jt",
        options: [
          {
            value: "bawah_10jt",
            label: "Di bawah / sama dengan Rp10 Juta",
            hint: "Cair tercepat lewat aplikasi JMO di HP",
          },
          {
            value: "atas_10jt",
            label: "Di atas Rp10 Juta",
            hint: "Lewat portal Lapak Asik (wawancara video call) atau cabang",
          },
        ],
      },
      {
        id: "jenis_klaim",
        label: "Alasan pengajuan klaim JHT?",
        defaultValue: "resign_phk",
        options: [
          { value: "resign_phk", label: "Resign / PHK / Habis Kontrak (100%)" },
          {
            value: "sebagian_10",
            label: "Klaim Sebagian 10% (Masih Bekerja, Kepesertaan ≥ 10 Tahun)",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "jht-ktp",
        title: "e-KTP asli & data NIK sinkron Dukcapil",
        kind: "digital",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "jht-kartu",
        title: "Kartu Peserta BPJS Ketenagakerjaan (fisik atau kartu digital di JMO)",
        detail:
          "Pastikan status kepesertaan dari perusahaan lama sudah dinonaktifkan (minimal 1 bulan setelah tanggal berhenti kerja untuk resign/PHK).",
        kind: "digital",
      },
      {
        id: "jht-rekening",
        title: "Rekening bank aktif atas nama sendiri (tidak boleh atas nama orang lain)",
        kind: "digital",
      },
      {
        id: "jht-paklaring",
        title: "Surat Keterangan Berhenti Bekerja / Paklaring / Surat PHK",
        detail: "Wajib diunggah pada jalur Lapak Asik atau jika ada beberapa kartu KPJ yang belum digabung.",
        kind: "digital",
        when: { saldo: "atas_10jt", jenis_klaim: "resign_phk" },
      },
      {
        id: "jht-kk",
        title: "Kartu Keluarga (KK) terbaru",
        kind: "digital",
        when: { saldo: "atas_10jt" },
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "jht-npwp",
        title: "NPWP / NIK tervalidasi pajak (wajib jika saldo > Rp50 Juta)",
        detail:
          "Saldo JHT di atas Rp50 juta dikenakan PPh 21 final progresif sesuai aturan perpajakan.",
        kind: "digital",
        optional: true,
        sourceServiceSlug: "npwp-coretax",
      },
    ],
    steps: [
      {
        id: "jht-step-jmo",
        title: "Ajukan klaim langsung lewat aplikasi JMO (saldo ≤ Rp10 Juta)",
        description:
          "Buka aplikasi JMO, lakukan Pengkinian Data terlebih dahulu, lalu pilih menu Jaminan Hari Tua > Klaim JHT, lakukan verifikasi biometrik wajah, dan masukkan nomor rekening. Dana biasanya cair dalam 1 hari kerja.",
        channel: "online",
        linkLabel: "Info Resmi BPJS Ketenagakerjaan",
        linkUrl: "https://www.bpjsketenagakerjaan.go.id/",
        when: { saldo: "bawah_10jt" },
        tip: "Jika punya lebih dari 1 kartu KPJ, pastikan semua kartu sudah digabungkan (amalgamasi) di menu Pengkinian Data JMO agar seluruh saldo cair sekaligus.",
      },
      {
        id: "jht-step-lapakasik",
        title: "Daftar antrean & unggah berkas di portal Lapak Asik (saldo > Rp10 Juta)",
        description:
          "Kunjungi lapakasik.bpjsketenagakerjaan.go.id, isi data diri, unggah scan KTP, KK, kartu KPJ, paklaring, dan buku tabungan, lalu tunggu jadwal wawancara singkat via video call WhatsApp resmi petugas BPJS.",
        channel: "online",
        linkLabel: "Buka Portal Lapak Asik",
        linkUrl: "https://lapakasik.bpjsketenagakerjaan.go.id/",
        when: { saldo: "atas_10jt" },
        tip: "Siapkan berkas asli di samping Anda saat jadwal video call karena petugas akan meminta Anda menunjukkannya ke kamera.",
      },
      {
        id: "jht-step-cabang",
        title: "Alternatif offline: Kantor Cabang BPJS Ketenagakerjaan terdekat",
        description:
          "Datang ke kantor cabang hanya jika terjadi perbedaan ejaan nama/tanggal lahir antar kartu KPJ dengan e-KTP sehingga gagal verifikasi otomatis.",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "jht-fee-admin",
        label: "Biaya pengajuan klaim JHT (JMO / Lapak Asik / Kantor Cabang)",
        amount: 0,
        note: "Gratis tanpa potongan calo/admin. Untuk saldo > Rp50 juta berlaku potongan PPh 21 final resmi negara.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Jangan gunakan jasa calo pencairan JHT — seluruh proses JMO dan Lapak Asik gratis dan langsung ditransfer ke rekening pribadi Anda.",
      "Pastikan HRD perusahaan lama sudah melaporkan penonaktifan kepesertaan Anda; klaim resign/PHK bisa diajukan 1 bulan sejak tanggal nonaktif.",
    ],
  },

  {
    slug: "balik-nama-sertifikat-tanah",
    name: "Balik Nama Sertifikat Tanah (SHM)",
    shortName: "Balik Nama SHM",
    category: "pertanahan",
    agency: "Kementerian ATR/BPN (Kantor Pertanahan)",
    summary:
      "Peralihan hak kepemilikan sertifikat tanah (SHM/SHGB) karena jual beli (AJB) maupun pewarisan di Kantor Pertanahan (BPN).",
    keywords: [
      "shm",
      "sertifikat tanah",
      "balik nama",
      "bpn",
      "atr bpn",
      "ajb",
      "ppat",
      "bphtb",
      "waris",
      "sentuh tanahku",
    ],
    estimatedTime: "5 hari kerja di BPN (setelah berkas & pajak lengkap)",
    priceSummary: "PNBP (Nilai Tanah ÷ 1.000) + Rp50.000",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Kementerian ATR/BPN & Aplikasi Sentuh Tanahku",
        url: "https://www.atrbpn.go.id/",
      },
      {
        label: "PP No. 128 Tahun 2015 (Tarif PNBP ATR/BPN)",
        url: "https://www.atrbpn.go.id/",
      },
    ],
    questions: [
      {
        id: "alasan",
        label: "Dasar peralihan / balik nama sertifikat tanah?",
        defaultValue: "jual_beli",
        options: [
          { value: "jual_beli", label: "Jual Beli (Akta Jual Beli / AJB)" },
          { value: "waris", label: "Pewarisan (Turun Waris)" },
        ],
      },
    ],
    requirements: [
      {
        id: "shm-sertifikat",
        title: "Sertifikat tanah asli (SHM / SHGB)",
        detail: "Sudah dilakukan pengecekan kesesuaian data fisik & yuridis di BPN.",
        kind: "asli",
      },
      {
        id: "shm-ajb",
        title: "Akta Jual Beli (AJB) asli dari PPAT",
        kind: "asli",
        when: { alasan: "jual_beli" },
      },
      {
        id: "shm-waris",
        title: "Surat Kematian & Surat Keterangan Waris (SKW) / Akta Waris",
        detail:
          "Untuk WNI pribumi dibuat ahli waris disaksikan 2 saksi dan dikuatkan Lurah + Camat; bagi golongan tertentu dibuat Notaris/Balai Harta Peninggalan.",
        kind: "asli",
        when: { alasan: "waris" },
      },
      {
        id: "shm-ktp-kk",
        title: "Fotokopi e-KTP & Kartu Keluarga (KK) penjual/pewaris & pembeli/ahli waris",
        kind: "fotokopi",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "shm-bpjs",
        title: "Bukti Kepesertaan JKN / BPJS Kesehatan Aktif (pembeli)",
        detail:
          "Syarat wajib nasional berdasarkan Inpres No. 1 Tahun 2022 untuk pendaftaran peralihan hak karena jual beli.",
        kind: "digital",
        when: { alasan: "jual_beli" },
        sourceServiceSlug: "bpjs-kesehatan",
      },
      {
        id: "shm-sppt-pbb",
        title: "Fotokopi SPPT PBB tahun berjalan & bukti lunas PBB",
        kind: "fotokopi",
      },
      {
        id: "shm-pajak",
        title: "Bukti setor SSB BPHTB (pembeli/ahli waris) & SSP PPh Final 2,5% (penjual)",
        detail:
          "BPHTB dibayar ke Bapenda kabupaten/kota (5% x (Nilai Transaksi - NPOPTKP daerah)); untuk waris ada NPOPTKP waris yang lebih besar dan bebas PPh jika ada SKB Waris dari DJP.",
        kind: "asli",
      },
    ],
    steps: [
      {
        id: "shm-step-cek",
        title: "Cek keaslian sertifikat & status sengketa lewat Sentuh Tanahku / BPN",
        description:
          "Pastikan sertifikat asli, tidak dalam blokir/sengketa, dan PBB tidak menunggak sebelum menandatangani AJB atau membayar lunas.",
        channel: "online",
        linkLabel: "Portal Resmi ATR/BPN",
        linkUrl: "https://www.atrbpn.go.id/",
        tip: "Gunakan aplikasi resmi Sentuh Tanahku untuk memantau progres berkas balik nama di Kantor Pertanahan secara real-time.",
      },
      {
        id: "shm-step-ajb",
        title: "Pelunasan BPHTB & PPh, lalu tanda tangan AJB di PPAT",
        description:
          "Penjual melunasi PPh Final 2,5% (DJP) dan pembeli melunasi BPHTB (Bapenda kota/kabupaten). Setelah pajak tervalidasi, tanda tangan AJB di hadapan PPAT.",
        channel: "offline",
        when: { alasan: "jual_beli" },
      },
      {
        id: "shm-step-bpn",
        title: "Pendaftaran balik nama di Kantor Pertanahan (BPN) setempat",
        description:
          "Daftarkan berkas lengkap di loket Kantor Pertanahan kabupaten/kota (bisa mandiri untuk waris/jual beli atau melalui PPAT), bayar SPS PNBP resmi di bank/MPN, dan tunggu pencatatan nama baru (± 5 hari kerja).",
        channel: "offline",
        tip: "Banyak Kantor Pertanahan kini menerbitkan Sertifikat Elektronik (e-SHM) yang salinannya bisa diakses langsung di aplikasi Sentuh Tanahku.",
      },
    ],
    fees: [
      {
        id: "shm-pnbp-cek",
        label: "PNBP Pengecekan Sertifikat di BPN (PP 128/2015)",
        amount: 50000,
        isOfficialPnbp: true,
      },
      {
        id: "shm-pnbp-baliknama",
        label: "PNBP Balik Nama BPN — komponen tetap (di luar 1‰ Nilai Tanah)",
        amount: 50000,
        note: "Rumus resmi PP 128/2015: (Nilai Tanah berdasarkan ZNT ÷ 1.000) + Rp50.000. Contoh: nilai tanah Rp500 juta → PNBP Rp550.000. Di luar BPHTB daerah & honor PPAT.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Besaran NPOPTKP (batas bebas pajak BPHTB) berbeda di setiap kota/kabupaten — cek aturan Bapenda setempat sebelum menghitung estimasi BPHTB.",
      "Untuk balik nama waris, ahli waris dapat mengajukan Surat Keterangan Bebas (SKB) PPh Waris di KPP (gratis) agar tidak dikenakan PPh 2,5%.",
    ],
  },

  {
    slug: "cara-menjadi-wni",
    name: "Cara Menjadi WNI (Pewarganegaraan)",
    shortName: "Cara Jadi WNI",
    category: "kependudukan",
    agency: "Ditjen AHU Kemenkum & Ditjen Imigrasi",
    summary:
      "Bukan cuma buat pemain naturalisasi Timnas — panduan resmi dan valid menurut UU No. 12 Tahun 2006 tentang syarat, jalur pewarganegaraan, dan tarif PNBP untuk menjadi Warga Negara Indonesia.",
    keywords: [
      "wni",
      "cara menjadi wni",
      "cara jadi wni",
      "naturalisasi",
      "pewarganegaraan",
      "kewarganegaraan",
      "timnas",
      "wna",
      "ahu",
      "pasal 8",
      "pasal 19",
      "pasal 20",
    ],
    estimatedTime: "3–6 bulan proses verifikasi hingga sumpah WNI",
    priceSummary: "PNBP Rp1 Juta – Rp50 Juta (tergantung jalur)",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "UU No. 12 Tahun 2006 tentang Kewarganegaraan Republik Indonesia",
        url: "https://ahu.go.id/",
      },
      {
        label: "PP No. 28 Tahun 2019 (Tarif PNBP Kewarganegaraan Kemenkumham)",
        url: "https://ahu.go.id/",
      },
      {
        label: "Portal Kewarganegaraan Elektronik Ditjen AHU (kewarganegaraan.ahu.go.id)",
        url: "https://kewarganegaraan.ahu.go.id/",
      },
    ],
    questions: [
      {
        id: "jalur",
        label: "Lewat jalur resmi mana pengajuan menjadi WNI?",
        defaultValue: "naturalisasi_murni",
        options: [
          {
            value: "naturalisasi_murni",
            label: "Pewarganegaraan Biasa (Pasal 8 UU 12/2006)",
            hint: "WNA yang sudah tinggal 5 thn berturut-turut / 10 thn tidak berturut-turut di RI",
          },
          {
            value: "perkawinan",
            label: "Menikah dengan WNI (Pasal 19 UU 12/2006)",
            hint: "Kawin sah dengan WNI & memenuhi syarat tinggal di Indonesia",
          },
          {
            value: "berjasa_timnas",
            label: "Jalur Khusus Berjasa / Atlet Timnas (Pasal 20)",
            hint: "Diusulkan kementerian/lembaga terkait dengan pertimbangan DPR RI",
          },
          {
            value: "anak_ganda",
            label: "Anak Kewarganegaraan Ganda Memilih WNI (Pasal 6)",
            hint: "Anak perkawinan campur usia 18–21 tahun yang memilih WNI",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "wni-usia-tinggal",
        title: "Berusia minimal 18 tahun atau sudah kawin + KITAP/KITAS & bukti tinggal di RI",
        detail:
          "Syarat tinggal resmi: minimal 5 tahun berturut-turut atau 10 tahun tidak berturut-turut di wilayah NKRI (SKIM dari Imigrasi).",
        kind: "asli",
        when: { jalur: ["naturalisasi_murni", "perkawinan"] },
      },
      {
        id: "wni-bahasa-pancasila",
        title: "Mampu berbahasa Indonesia serta mengakui Pancasila & UUD 1945",
        detail:
          "Wajib dibuktikan melalui wawancara verifikasi di Kanwil Kementerian Hukum setempat (termasuk hapal dasar negara & lagu kebangsaan).",
        kind: "lainnya",
        when: { jalur: ["naturalisasi_murni", "perkawinan"] },
      },
      {
        id: "wni-skck",
        title: "SKCK dari Kepolisian RI (tidak pernah dipidana penjara ≥ 1 tahun)",
        kind: "asli",
        sourceServiceSlug: "skck",
        when: { jalur: ["naturalisasi_murni", "perkawinan", "berjasa_timnas"] },
      },
      {
        id: "wni-sehat",
        title: "Surat keterangan sehat jasmani dan rohani dari rumah sakit pemerintah",
        kind: "asli",
        when: { jalur: ["naturalisasi_murni", "perkawinan"] },
      },
      {
        id: "wni-penghasilan",
        title: "Surat keterangan pekerjaan & penghasilan tetap (atau bukti usaha/pajak)",
        detail: "Membuktikan pemohon mampu hidup mandiri dan tidak menjadi beban negara.",
        kind: "asli",
        when: { jalur: "naturalisasi_murni" },
      },
      {
        id: "wni-buku-nikah",
        title: "Kutipan Akta Perkawinan / Buku Nikah sah + KTP & KK pasangan WNI",
        kind: "asli",
        when: { jalur: "perkawinan" },
      },
      {
        id: "wni-surat-kedutaan",
        title: "Surat keterangan dari kedutaan negara asal bahwa tidak menjadi berkewarganegaraan ganda",
        detail:
          "Indonesia menganut asas kewarganegaraan tunggal bagi orang dewasa — setelah resmi jadi WNI, paspor asing wajib dikembalikan dalam 14 hari.",
        kind: "asli",
        when: { jalur: ["naturalisasi_murni", "perkawinan"] },
      },
      {
        id: "wni-usulan-lembaga",
        title: "Surat usulan resmi dari pimpinan Kementerian / Lembaga / Federasi (mis. Kemenpora & PSSI)",
        detail:
          "Jalur Pasal 20 tidak diajukan sendiri secara bebas, melainkan diusulkan negara/kementerian atas dasar jasa luar biasa atau kepentingan negara, lalu dimintakan pertimbangan DPR RI.",
        kind: "asli",
        when: { jalur: "berjasa_timnas" },
      },
      {
        id: "wni-affidavit",
        title: "Akta Kelahiran, Paspor, & Sertifikat Kewarganegaraan Ganda Terbatas (Affidavit)",
        detail:
          "Diajukan paling lambat 3 tahun setelah anak berusia 18 tahun (maksimal usia 21 tahun).",
        kind: "asli",
        when: { jalur: "anak_ganda" },
      },
      {
        id: "wni-pasfoto",
        title: "Pasfoto terbaru 4x6 berlatar merah (6 lembar) + unggah digital di Portal Kewarganegaraan AHU",
        kind: "digital",
      },
    ],
    steps: [
      {
        id: "wni-step-sake",
        title: "Ajukan permohonan & bayar kode billing PNBP di kewarganegaraan.ahu.go.id",
        description:
          "Pendaftaran pewarganegaraan dilakukan secara daring melalui Portal Kewarganegaraan Elektronik Ditjen AHU (kewarganegaraan.ahu.go.id) dengan melampirkan seluruh dokumen terjemahan tersumpah (jika berbahasa asing).",
        channel: "online",
        linkLabel: "Buka Portal Kewarganegaraan AHU",
        linkUrl: "https://kewarganegaraan.ahu.go.id/",
        when: { jalur: ["naturalisasi_murni", "perkawinan", "anak_ganda"] },
        tip: "Pastikan dokumen dari luar negeri sudah dilegalisasi Apostille / kedutaan dan diterjemahkan oleh penerjemah tersumpah resmi.",
      },
      {
        id: "wni-step-timnas",
        title: "Pengusulan oleh Kementerian terkait → Pertimbangan DPR RI → Keppres",
        description:
          "Untuk jalur Pasal 20 (seperti atlet Timnas atau tokoh berjasa), menteri terkait mengajukan usulan ke Presiden melalui Menteri Hukum, lalu dibahas di Komisi DPR RI sebelum Presiden menerbitkan Keputusan Presiden (Keppres).",
        channel: "offline",
        when: { jalur: "berjasa_timnas" },
        tip: "Inilah alasan mengapa proses naturalisasi pemain Timnas selalu melewati rapat kerja DPR RI sebelum pengucapan sumpah WNI!",
      },
      {
        id: "wni-step-verifikasi",
        title: "Verifikasi berkas & wawancara di Kanwil Kemenkum Provinsi",
        description:
          "Pemohon menghadiri verifikasi fisik dan wawancara bahasa Indonesia, wawasan kebangsaan (Pancasila & UUD 1945), serta pengecekan berkas oleh tim verifikator gabungan.",
        channel: "offline",
        when: { jalur: ["naturalisasi_murni", "perkawinan"] },
      },
      {
        id: "wni-step-sumpah",
        title: "Pengucapan Sumpah / Janji Setia & Pengembalian Dokumen WNA",
        description:
          "Setelah Keppres / SK Menteri terbit, pemohon mengucapkan sumpah setia kepada NKRI di hadapan pejabat berwenang (maks. 3 bulan setelah pemberitahuan), lalu mengembalikan paspor & dokumen imigrasi asing maksimal 14 hari setelah sumpah.",
        channel: "offline",
      },
      {
        id: "wni-step-adminduk",
        title: "Selamat resmi jadi WNI! Lanjut urus KK, e-KTP, dan Paspor RI",
        description:
          "Berbekal Berita Acara Sumpah dan SK Pewarganegaraan, daftarkan NIK WNI di Disdukcapil untuk menerbitkan Kartu Keluarga & e-KTP, lalu ajukan Paspor RI lewat M-Paspor.",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "wni-pnbp-pasal8",
        label: "PNBP Permohonan Pewarganegaraan Biasa — Pasal 8 (PP 28/2019)",
        amount: 50000000,
        note: "Tarif resmi negara disetor lewat SIMPONI / kode billing AHU.",
        isOfficialPnbp: true,
        when: { jalur: "naturalisasi_murni" },
      },
      {
        id: "wni-pnbp-pasal19",
        label: "PNBP Pernyataan Menjadi WNI Jalur Perkawinan — Pasal 19 (PP 28/2019)",
        amount: 15000000,
        note: "Tarif resmi negara untuk WNA yang menikah sah dengan WNI.",
        isOfficialPnbp: true,
        when: { jalur: "perkawinan" },
      },
      {
        id: "wni-pnbp-pasal20",
        label: "PNBP Pewarganegaraan Jalur Berjasa / Kepentingan Negara — Pasal 20 (PP 28/2019)",
        amount: 2500000,
        note: "Tarif resmi pemberian pewarganegaraan Pasal 20 sesuai Lampiran PP No. 28 Tahun 2019.",
        isOfficialPnbp: true,
        when: { jalur: "berjasa_timnas" },
      },
      {
        id: "wni-pnbp-anak",
        label: "PNBP Permohonan Memilih WNI bagi Anak Berkewarganegaraan Ganda (PP 28/2019)",
        amount: 1000000,
        note: "Tarif resmi pernyataan memilih kewarganegaraan RI.",
        isOfficialPnbp: true,
        when: { jalur: "anak_ganda" },
      },
    ],
    fieldTips: [
      "Kalau Anda sebenarnya sudah WNI sejak lahir tapi cuma bingung urus dokumen sehari-hari, Anda tidak perlu bayar Rp50 juta — cukup kembali ke beranda dan pilih e-KTP, KK, SIM, atau Paspor 😉",
      "Untuk WNI yang pernah kehilangan kewarganegaraan RI dan ingin kembali menjadi WNI (Pasal 32 UU 12/2006), tersedia jalur khusus 'Memperoleh Kembali Kewarganegaraan RI' di kewarganegaraan.ahu.go.id.",
    ],
  },

  {
    slug: "surat-pindah-skpwni",
    name: "Surat Pindah Domisili (SKPWNI)",
    shortName: "Surat Pindah (SKPWNI)",
    category: "kependudukan",
    agency: "Disdukcapil / Kemendagri",
    summary:
      "Pindah alamat antar-kota/kabupaten atau antar-provinsi dengan SKPWNI resmi Disdukcapil — tanpa surat pengantar RT/RW.",
    keywords: [
      "skpwni",
      "surat pindah",
      "pindah domisili",
      "pindah alamat",
      "pindah kk",
      "pindah ktp",
      "merantau",
      "cabut berkas",
      "dukcapil",
    ],
    estimatedTime: "1–3 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Perpres 96/2018 & Permendagri 108/2019 (Dukcapil Kemendagri)",
        url: "https://dukcapil.kemendagri.go.id/",
      },
    ],
    questions: [
      {
        id: "cakupan",
        label: "Pindah domisili dilakukan dalam cakupan wilayah apa?",
        defaultValue: "antar_kota",
        options: [
          {
            value: "antar_kota",
            label: "Antar-Kota / Kabupaten / Provinsi",
            hint: "Wajib menerbitkan SKPWNI terlebih dahulu",
          },
          {
            value: "dalam_kota",
            label: "Masih dalam 1 Kota / Kabupaten yang sama",
            hint: "Tidak butuh SKPWNI, cukup ubah alamat KK & e-KTP",
          },
        ],
      },
      {
        id: "anggota",
        label: "Siapa saja yang ikut pindah?",
        defaultValue: "sebagian",
        options: [
          { value: "sebagian", label: "Sebagian Anggota (Pindah Sendiri / Numpang KK)" },
          { value: "semua", label: "Seluruh Anggota dalam 1 Kartu Keluarga" },
        ],
      },
    ],
    requirements: [
      {
        id: "skpwni-kk",
        title: "Kartu Keluarga (KK) asal",
        detail:
          "Cukup fotokopi atau PDF HVS A4 ber-QR Code. Sesuai Perpres 96/2018, tidak lagi memerlukan surat pengantar RT/RW maupun Kelurahan.",
        kind: "asli",
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "skpwni-ktp",
        title: "e-KTP pemohon yang pindah",
        detail:
          "e-KTP lama tetap dibawa hingga tiba di daerah tujuan untuk ditukar dengan e-KTP beralamat baru.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "skpwni-f103",
        title: "Formulir F-1.03 (Pendaftaran Perpindahan Penduduk)",
        detail:
          "Disediakan gratis di loket Disdukcapil atau diisi online melalui aplikasi Dukcapil daerah asal.",
        kind: "lainnya",
      },
      {
        id: "skpwni-kk-tujuan",
        title: "Fotokopi KK tujuan & surat pernyataan tidak keberatan pemilik rumah/KK",
        detail:
          "Diperlukan jika Anda akan menumpang ke KK saudara/pasangan atau menyewa rumah di alamat tujuan.",
        kind: "fotokopi",
        optional: true,
        when: { anggota: "sebagian" },
      },
      {
        id: "skpwni-buku-nikah",
        title: "Buku Nikah / Akta Perkawinan (bila pindah mengikuti pasangan)",
        detail: "Opsional untuk memudahkan penggabungan KK di daerah tujuan.",
        kind: "fotokopi",
        optional: true,
      },
    ],
    steps: [
      {
        id: "skpwni-step-dalam",
        title: "Langsung ajukan pembaruan KK & e-KTP tanpa SKPWNI",
        description:
          "Untuk perpindahan dalam satu kota/kabupaten yang sama (termasuk antar-kecamatan), Anda tidak perlu mengurus SKPWNI. Cukup ajukan perubahan alamat KK di Disdukcapil setempat.",
        channel: "online",
        linkLabel: "Portal Dukcapil Kemendagri",
        linkUrl: "https://dukcapil.kemendagri.go.id/",
        when: { cakupan: "dalam_kota" },
      },
      {
        id: "skpwni-step-terbit",
        title: "Ajukan penerbitan SKPWNI (bisa online atau di daerah tujuan)",
        description:
          "Ajukan SKPWNI melalui portal online Disdukcapil daerah asal. Jika Anda sudah terlanjur merantau di kota tujuan, Disdukcapil daerah tujuan kini wajib membantu memfasilitasi permintaan SKPWNI secara daring ke Dukcapil asal tanpa Anda harus pulang kampung.",
        channel: "online",
        linkLabel: "Portal Dukcapil Kemendagri",
        linkUrl: "https://dukcapil.kemendagri.go.id/",
        when: { cakupan: "antar_kota" },
        tip: "SKPWNI terbit dalam bentuk PDF bertanda tangan elektronik (TTE/QR Code) dan berlaku selama 100 hari sejak tanggal diterbitkan.",
      },
      {
        id: "skpwni-step-datang",
        title: "Lapor datang di Disdukcapil kota/kabupaten tujuan",
        description:
          "Serahkan file PDF SKPWNI dan e-KTP lama ke Disdukcapil / MPP kota tujuan untuk menerbitkan Kartu Keluarga baru dan mencetak ulang e-KTP beralamat baru.",
        channel: "offline",
        when: { cakupan: "antar_kota" },
        tip: "Setelah KK & e-KTP alamat baru terbit, jangan lupa ubah faskes BPJS Kesehatan di Mobile JKN.",
      },
    ],
    fees: [
      {
        id: "skpwni-pnbp",
        label: "Biaya penerbitan SKPWNI & KK/e-KTP alamat baru",
        amount: 0,
        note: "Sesuai Pasal 79A UU No. 24 Tahun 2013, pengurusan perpindahan penduduk 100% GRATIS.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Sudah terlanjur merantau jauh? Anda TIDAK wajib pulang ke kampung halaman hanya untuk mengurus surat pindah — minta bantuan loket Disdukcapil domisili sekarang untuk korespondensi SKPWNI antar-Dukcapil.",
      "Jika hanya sebagian anggota KK yang pindah, Disdukcapil daerah asal akan otomatis menerbitkan KK baru untuk anggota keluarga yang tertinggal di alamat lama.",
    ],
  },

  {
    slug: "kartu-identitas-anak-kia",
    name: "Kartu Identitas Anak (KIA)",
    shortName: "KIA (KTP Anak)",
    category: "kependudukan",
    agency: "Disdukcapil / Kemendagri",
    summary:
      "Identitas resmi anak usia 0–17 tahun kurang 1 hari untuk urusan sekolah, perjalanan, tabungan anak, hingga layanan kesehatan.",
    keywords: [
      "kia",
      "ktp anak",
      "kartu identitas anak",
      "identitas anak",
      "dukcapil",
      "anak sekolah",
    ],
    estimatedTime: "1–3 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Permendagri No. 2 Tahun 2016 tentang Kartu Identitas Anak",
        url: "https://dukcapil.kemendagri.go.id/",
      },
    ],
    questions: [
      {
        id: "usia",
        label: "Berapa usia anak saat ini?",
        defaultValue: "balita",
        options: [
          { value: "balita", label: "0 – 5 Tahun (Tanpa Foto)" },
          { value: "sekolah", label: "5 – 17 Tahun kurang 1 hari (Dengan Foto)" },
          { value: "hilang_rusak", label: "Cetak Ulang (Hilang / Rusak)" },
        ],
      },
    ],
    requirements: [
      {
        id: "kia-akta",
        title: "Kutipan Akta Kelahiran anak",
        detail: "Fotokopi atau scan PDF Akta Kelahiran yang mencantumkan NIK anak.",
        kind: "fotokopi",
        sourceServiceSlug: "akta-kelahiran",
      },
      {
        id: "kia-kk",
        title: "Kartu Keluarga (KK) orang tua / wali",
        detail: "Pastikan nama dan NIK anak sudah tercantum pada KK terbaru.",
        kind: "fotokopi",
        sourceServiceSlug: "kartu-keluarga",
      },
      {
        id: "kia-ktp-ortu",
        title: "e-KTP asli kedua orang tua / wali",
        detail: "Asli untuk verifikasi loket atau scan bila mengajukan secara daring.",
        kind: "asli",
      },
      {
        id: "kia-foto",
        title: "Pas foto anak berwarna ukuran 2×3 cm (2 lembar / file JPG)",
        detail:
          "Wajib untuk anak usia 5 tahun ke atas. Latar merah untuk tahun lahir ganjil atau biru untuk tahun lahir genap.",
        kind: "lainnya",
        when: { usia: ["sekolah", "hilang_rusak"] },
      },
      {
        id: "kia-surat-hilang",
        title: "Surat Keterangan Kehilangan dari Kepolisian (khusus jika KIA hilang)",
        detail: "Diperlukan bila mengganti KIA hilang; jika rusak cukup bawa fisik KIA lama.",
        kind: "asli",
        optional: true,
        when: { usia: "hilang_rusak" },
      },
    ],
    steps: [
      {
        id: "kia-step-ajukan",
        title: "Ajukan lewat portal online Disdukcapil atau loket Kelurahan/MPP",
        description:
          "Unggah scan Akta Kelahiran, KK, e-KTP orang tua, serta pas foto anak (jika usia ≥ 5 tahun) melalui aplikasi Dukcapil daerah. Untuk bayi baru lahir, KIA biasanya langsung sepaket dengan Akta Kelahiran & KK baru.",
        channel: "online",
        linkLabel: "Portal Dukcapil Kemendagri",
        linkUrl: "https://dukcapil.kemendagri.go.id/",
      },
      {
        id: "kia-step-ambil",
        title: "Ambil kartu fisik KIA di loket atau lewat pengiriman daerah",
        description:
          "Setelah status pengajuan selesai dicetak, orang tua dapat mengambil fisik KIA di kantor Kecamatan, Kelurahan, atau Mal Pelayanan Publik (MPP) setempat.",
        channel: "offline",
        tip: "KIA usia 0–5 tahun tidak memakai foto dan otomatis perlu diperbarui ketika anak memasuki usia 5 tahun.",
      },
    ],
    fees: [
      {
        id: "kia-pnbp",
        label: "Biaya penerbitan & cetak kartu KIA",
        amount: 0,
        note: "100% GRATIS di seluruh Disdukcapil Indonesia.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Jika baru mengurus Akta Kelahiran bayi, langsung minta paket 3-in-1 (KK + Akta Kelahiran + KIA) agar tidak perlu mengajukan ulang.",
      "Banyak daerah bekerja sama dengan tempat wisata, toko buku, atau fasilitas umum yang memberikan diskon khusus bagi pemegang KIA.",
    ],
  },

  {
    slug: "akta-kematian",
    name: "Akta Kematian",
    shortName: "Akta Kematian",
    category: "kependudukan",
    agency: "Disdukcapil / Kemendagri",
    summary:
      "Pencatatan resmi kematian untuk pembaruan KK, pengurusan waris, penutupan rekening bank, dan klaim santunan BPJS/asuransi.",
    keywords: [
      "akta kematian",
      "surat kematian",
      "meninggal",
      "duka",
      "ahli waris",
      "dukcapil",
      "klaim kematian",
    ],
    estimatedTime: "1–3 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Perpres No. 96 Tahun 2018 & Permendagri 108/2019 (Dukcapil)",
        url: "https://dukcapil.kemendagri.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Apa keperluan pengurusan Akta Kematian?",
        defaultValue: "baru",
        options: [
          { value: "baru", label: "Pencatatan Baru" },
          { value: "hilang_rusak", label: "Cetak Ulang (Hilang / Rusak)" },
        ],
      },
    ],
    requirements: [
      {
        id: "mati-skk",
        title: "Surat Keterangan Kematian dari Dokter / RS atau Kepala Desa / Lurah",
        detail:
          "Jika meninggal di RS, gunakan surat keterangan dokter/RS. Jika meninggal di rumah, gunakan surat keterangan kematian dari Kelurahan/Desa.",
        kind: "asli",
        when: { kondisi: "baru" },
      },
      {
        id: "mati-kk-ktp",
        title: "Kartu Keluarga (KK) & e-KTP almarhum/almarhumah",
        detail:
          "Dibutuhkan untuk menghapus NIK dari KK lama sekaligus menerbitkan KK baru bagi anggota keluarga yang ditinggalkan.",
        kind: "asli",
      },
      {
        id: "mati-pelapor",
        title: "e-KTP pelapor (anak, pasangan, ahli waris, atau ketua RT)",
        detail: "Sertakan juga fotokopi e-KTP 2 orang saksi apabila diminta pada formulir F-2.01.",
        kind: "fotokopi",
      },
      {
        id: "mati-f201",
        title: "Formulir Pelaporan Pencatatan Sipil (F-2.01)",
        detail: "Tersedia gratis di loket Disdukcapil atau diisi online di portal daerah.",
        kind: "lainnya",
      },
    ],
    steps: [
      {
        id: "mati-step-ajukan",
        title: "Ajukan pelaporan kematian online atau ke loket Disdukcapil",
        description:
          "Unggah surat keterangan kematian, KK, dan e-KTP pelapor lewat portal Dukcapil domisili atau bawa ke loket Kelurahan/Disdukcapil. Pelaporan idealnya dilakukan maksimal 30 hari sejak tanggal kematian.",
        channel: "online",
        linkLabel: "Portal Dukcapil Kemendagri",
        linkUrl: "https://dukcapil.kemendagri.go.id/",
        tip: "Minta sekaligus penerbitan KK baru (dan e-KTP pasangan dengan status Cerai Mati) dalam satu pengajuan.",
      },
      {
        id: "mati-step-terbit",
        title: "Terima PDF Kutipan Akta Kematian ber-QR Code (TTE)",
        description:
          "Kutipan Akta Kematian dikirim melalui email dalam bentuk PDF bertanda tangan elektronik. Cetak mandiri di kertas HVS putih A4 80 gram dan dokumen sudah sah tanpa perlu legalisir basah.",
        channel: "online",
      },
    ],
    fees: [
      {
        id: "mati-pnbp",
        label: "Biaya penerbitan Kutipan Akta Kematian & update KK",
        amount: 0,
        note: "100% GRATIS di seluruh Disdukcapil Indonesia.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Akta Kematian resmi Disdukcapil (bukan sekadar surat keterangan RT/Kelurahan) wajib dimiliki untuk klaim JKM/JHT BPJS Ketenagakerjaan, tutup BPJS Kesehatan agar iuran tidak terus berjalan, serta balik nama sertifikat waris.",
      "Jika almarhum meninggal sudah bertahun-tahun lalu dan datanya belum tercatat di database SIAK, tetap bisa diurus selama ada bukti kematian atau penetapan pengadilan.",
    ],
  },

  {
    slug: "akta-perkawinan-perceraian",
    name: "Akta Perkawinan & Perceraian (Sipil)",
    shortName: "Akta Kawin & Cerai",
    category: "pernikahan",
    agency: "Disdukcapil / Kemendagri",
    summary:
      "Pencatatan sipil Akta Perkawinan bagi penganut Non-Islam (Kristen, Katolik, Hindu, Buddha, Konghucu) serta Akta Perceraian.",
    keywords: [
      "akta perkawinan",
      "akta perceraian",
      "nikah sipil",
      "catatan sipil",
      "non islam",
      "cerai",
      "pengadilan negeri",
      "dukcapil",
    ],
    estimatedTime: "1–7 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Perpres No. 96 Tahun 2018 (Pencatatan Perkawinan & Perceraian)",
        url: "https://dukcapil.kemendagri.go.id/",
      },
    ],
    questions: [
      {
        id: "jenis",
        label: "Dokumen pencatatan sipil apa yang ingin diurus?",
        defaultValue: "perkawinan",
        options: [
          {
            value: "perkawinan",
            label: "Akta Perkawinan (Non-Islam)",
            hint: "Setelah pemberkatan / upacara agama sah",
          },
          {
            value: "perceraian",
            label: "Akta Perceraian (Putusan Pengadilan Negeri)",
            hint: "Dilaporkan maks. 60 hari setelah putusan inkrah",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "sipil-surat-agama",
        title: "Surat keterangan telah terjadinya perkawinan dari pemuka agama / penghayat",
        detail:
          "Misalnya surat pemberkatan gereja, vihara, pura, klenteng, atau pemuka penghayat kepercayaan.",
        kind: "asli",
        when: { jenis: "perkawinan" },
      },
      {
        id: "sipil-foto-gandeng",
        title: "Pas foto berdampingan suami & istri ukuran 4×6 cm (3 lembar)",
        detail: "Latar belakang umumnya merah atau biru sesuai ketentuan Disdukcapil setempat.",
        kind: "lainnya",
        when: { jenis: "perkawinan" },
      },
      {
        id: "sipil-ktp-kk",
        title: "e-KTP dan Kartu Keluarga (KK) asli kedua pihak",
        detail: "Sertakan fotokopi Akta Kelahiran masing-masing dan e-KTP 2 orang saksi.",
        kind: "asli",
      },
      {
        id: "sipil-putusan-cerai",
        title: "Salinan Putusan Pengadilan Negeri yang telah berkekuatan hukum tetap (inkrah)",
        detail:
          "Catatan: Untuk perkawinan Islam, Akta Cerai diterbitkan langsung oleh Pengadilan Agama, bukan Disdukcapil.",
        kind: "asli",
        when: { jenis: "perceraian" },
      },
      {
        id: "sipil-akta-kawin-lama",
        title: "Kutipan Akta Perkawinan asli",
        detail: "Diserahkan ke petugas Disdukcapil saat melaporkan pencatatan perceraian.",
        kind: "asli",
        when: { jenis: "perceraian" },
      },
      {
        id: "sipil-f201",
        title: "Formulir Pelaporan Pencatatan Sipil (F-2.01)",
        detail: "Diisi secara daring di portal Disdukcapil daerah atau langsung di loket.",
        kind: "lainnya",
      },
    ],
    steps: [
      {
        id: "sipil-step-daftar",
        title: "Ajukan pencatatan ke Disdukcapil paling lambat 60 hari",
        description:
          "Daftarkan berkas melalui portal online Disdukcapil daerah atau datang langsung ke loket Pencatatan Sipil / MPP. Pelaporan wajib dilakukan maksimal 60 hari sejak tanggal pemberkatan agama atau sejak putusan pengadilan inkrah.",
        channel: "online",
        linkLabel: "Portal Dukcapil Kemendagri",
        linkUrl: "https://dukcapil.kemendagri.go.id/",
      },
      {
        id: "sipil-step-terbit",
        title: "Verifikasi berkas & terbitkan Akta + KK/e-KTP baru sekaligus",
        description:
          "Petugas memverifikasi keaslian dokumen dan menerbitkan Kutipan Akta Perkawinan / Akta Perceraian. Sekaligus ajukan pembaruan KK dan perubahan status pada e-KTP agar tidak perlu datang dua kali.",
        channel: "offline",
        tip: "Untuk perkawinan di luar negeri, pelaporan pencatatan dilakukan maksimal 30 hari setelah WNI kembali ke Indonesia.",
      },
    ],
    fees: [
      {
        id: "sipil-pnbp",
        label: "Biaya pencatatan Akta Perkawinan / Perceraian di Disdukcapil",
        amount: 0,
        note: "Pencatatan sipil di Disdukcapil GRATIS (Rp0). Biaya perkara di Pengadilan Negeri diatur terpisah oleh Mahkamah Agung.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Untuk pasangan beragama Islam, pencatatan nikah dilakukan di KUA (terbit Buku Nikah) dan pencatatan cerai di Pengadilan Agama (terbit Akta Cerai). Setelah itu bawa ke Disdukcapil hanya untuk update KK & e-KTP.",
      "Pastikan ejaan nama pada surat pemberkatan agama sama persis dengan Akta Kelahiran dan e-KTP sebelum diajukan.",
    ],
  },

  {
    slug: "balik-nama-kendaraan",
    name: "Balik Nama & Mutasi Kendaraan (BBNKB II)",
    shortName: "Balik Nama Motor/Mobil",
    category: "kendaraan",
    agency: "Samsat (Polri, Bapenda & Jasa Raharja)",
    summary:
      "Ubah nama pemilik STNK & BPKB saat beli motor/mobil bekas. Pokok BBNKB II kini Rp0 per UU HKPD 1/2022, cukup bayar PNBP Polri & PKB.",
    keywords: [
      "balik nama",
      "bbnkb",
      "bbnkb 2",
      "mutasi kendaraan",
      "cabut berkas",
      "motor bekas",
      "mobil bekas",
      "bpkb",
      "stnk",
      "samsat",
    ],
    estimatedTime: "1 hari (STNK) + 7–14 hari kerja (BPKB baru)",
    priceSummary: "BBNKB II Rp0 + PNBP Rp385rb–Rp675rb",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "UU No. 1 Tahun 2022 (HKPD) — Penghapusan BBNKB II & PP 76/2020 (PNBP Polri)",
        url: "https://samsatdigital.id/",
      },
    ],
    questions: [
      {
        id: "jenis",
        label: "Jenis kendaraan bekas yang akan dibalik nama?",
        defaultValue: "motor",
        options: [
          { value: "motor", label: "Sepeda Motor (Roda 2 / 3)" },
          { value: "mobil", label: "Mobil (Roda 4 atau lebih)" },
        ],
      },
      {
        id: "wilayah",
        label: "Apakah alamat pemilik baru masih satu wilayah Samsat dengan pemilik lama?",
        defaultValue: "satu_samsat",
        options: [
          {
            value: "satu_samsat",
            label: "Satu Wilayah Samsat (Balik Nama Saja)",
            hint: "Tidak perlu cabut berkas antar-daerah",
          },
          {
            value: "mutasi",
            label: "Beda Kota / Provinsi (Mutasi + Balik Nama)",
            hint: "Cabut berkas di Samsat asal lalu daftar di Samsat tujuan",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "bbn-ktp",
        title: "e-KTP asli pemilik baru (pembeli)",
        detail:
          "Harus sesuai wilayah Samsat tujuan. Tidak perlu KTP pemilik lama untuk balik nama.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "bbn-stnk-bpkb",
        title: "STNK asli & BPKB asli kendaraan",
        detail: "Bawa fotokopi masing-masing 2 rangkap untuk berkas Samsat dan Satlantas BPKB.",
        kind: "asli",
      },
      {
        id: "bbn-kwitansi",
        title: "Kwitansi jual beli bermeterai Rp10.000",
        detail:
          "Ditandatangani penjual dan pembeli di atas meterai Rp10.000, mencantumkan nomor polisi, nomor rangka, nomor mesin, dan nominal transaksi.",
        kind: "materai",
      },
      {
        id: "bbn-cek-fisik",
        title: "Unit kendaraan untuk cek fisik (gesek nomor rangka & nomor mesin)",
        detail:
          "Wajib membawa kendaraan fisik ke area cek fisik Samsat Induk agar hasil gesek dilegalisasi petugas.",
        kind: "lainnya",
      },
      {
        id: "bbn-berkas-mutasi",
        title: "Surat Keterangan Fiskal & berkas arsip mutasi dari Samsat asal",
        detail:
          "Diperoleh setelah proses cabut berkas selesai di Samsat/Polda asal sebelum didaftarkan di Samsat tujuan.",
        kind: "asli",
        when: { wilayah: "mutasi" },
      },
    ],
    steps: [
      {
        id: "bbn-step-cek-fisik",
        title: "Lakukan cek fisik kendaraan di Samsat Induk",
        description:
          "Bawa motor/mobil ke loket cek fisik Samsat Induk. Untuk mutasi beda daerah, cek fisik dan cabut berkas dilakukan terlebih dahulu di Samsat asal (atau cek fisik bantuan di Samsat tujuan bila kendaraan sudah berada di kota tujuan).",
        channel: "offline",
        tip: "Cek fisik kendaraan di Samsat resmi TIDAK dipungut biaya PNBP.",
      },
      {
        id: "bbn-step-mutasi-keluar",
        title: "Cabut berkas (mutasi keluar) di Samsat & Bagian BPKB asal",
        description:
          "Ajukan formulir mutasi keluar di Samsat asal, lunasi tunggakan PKB jika ada, dan ambil Surat Keterangan Fiskal serta berkas arsip BPKB untuk dibawa ke Samsat tujuan.",
        channel: "offline",
        when: { wilayah: "mutasi" },
      },
      {
        id: "bbn-step-bayar",
        title: "Daftar balik nama & bayar PNBP STNK, TNKB, SWDKLLJ, dan PKB",
        description:
          "Serahkan berkas di loket BBN II Samsat tujuan. Sesuai Pasal 12 ayat (1) UU HKPD No. 1/2022 yang berlaku nasional sejak Januari 2025, pokok pajak BBNKB II (penyerahan kedua/bekas) adalah Rp0. Anda cukup membayar PKB + Opsen tahun berjalan, SWDKLLJ, serta PNBP penerbitan STNK dan pelat nomor (jika ganti nopol).",
        channel: "offline",
      },
      {
        id: "bbn-step-bpkb",
        title: "Urus balik nama BPKB di bagian BPKB Polres / Ditlantas Polda",
        description:
          "Setelah STNK atas nama Anda terbit, bawa salinan STNK baru, BPKB lama, kwitansi jual beli, hasil cek fisik, dan e-KTP ke kantor pelayanan BPKB (Polres/Polda) untuk pembayaran PNBP BPKB dan pengambilan BPKB atas nama baru.",
        channel: "offline",
        tip: "Selalu minta resi resmi pembayaran PNBP lewat loket bank (BRI/BPD) agar transparan dan terhindar dari calo.",
      },
    ],
    fees: [
      {
        id: "bbn-pajak-bbnkb2",
        label: "Pokok Pajak BBNKB II (Kendaraan Bekas — UU HKPD No. 1/2022)",
        amount: 0,
        note: "Berlaku nasional sejak 5 Januari 2025: BBNKB hanya dikenakan pada kendaraan baru (penyerahan pertama).",
        isOfficialPnbp: true,
      },
      {
        id: "bbn-motor-stnk",
        label: "PNBP Penerbitan STNK Baru — Roda 2/3 (PP 76/2020)",
        amount: 100000,
        isOfficialPnbp: true,
        when: { jenis: "motor" },
      },
      {
        id: "bbn-motor-bpkb",
        label: "PNBP Balik Nama / Ganti Kepemilikan BPKB — Roda 2/3 (PP 76/2020)",
        amount: 225000,
        isOfficialPnbp: true,
        when: { jenis: "motor" },
      },
      {
        id: "bbn-motor-tnkb",
        label: "PNBP Penerbitan TNKB / Pelat Nomor — Roda 2/3 (jika ganti nopol / mutasi)",
        amount: 60000,
        isOfficialPnbp: true,
        toggleable: true,
        defaultSelected: true,
        when: { jenis: "motor" },
      },
      {
        id: "bbn-motor-mutasi",
        label: "PNBP Surat Mutasi Kendaraan ke Luar Daerah — Roda 2/3",
        amount: 150000,
        isOfficialPnbp: true,
        when: { jenis: "motor", wilayah: "mutasi" },
      },
      {
        id: "bbn-motor-swdkllj",
        label: "SWDKLLJ Jasa Raharja — Motor (50–250 cc)",
        amount: 35000,
        isOfficialPnbp: true,
        when: { jenis: "motor" },
      },
      {
        id: "bbn-mobil-stnk",
        label: "PNBP Penerbitan STNK Baru — Roda 4+ (PP 76/2020)",
        amount: 200000,
        isOfficialPnbp: true,
        when: { jenis: "mobil" },
      },
      {
        id: "bbn-mobil-bpkb",
        label: "PNBP Balik Nama / Ganti Kepemilikan BPKB — Roda 4+ (PP 76/2020)",
        amount: 375000,
        isOfficialPnbp: true,
        when: { jenis: "mobil" },
      },
      {
        id: "bbn-mobil-tnkb",
        label: "PNBP Penerbitan TNKB / Pelat Nomor — Roda 4+ (jika ganti nopol / mutasi)",
        amount: 100000,
        isOfficialPnbp: true,
        toggleable: true,
        defaultSelected: true,
        when: { jenis: "mobil" },
      },
      {
        id: "bbn-mobil-mutasi",
        label: "PNBP Surat Mutasi Kendaraan ke Luar Daerah — Roda 4+",
        amount: 250000,
        isOfficialPnbp: true,
        when: { jenis: "mobil", wilayah: "mutasi" },
      },
      {
        id: "bbn-mobil-swdkllj",
        label: "SWDKLLJ Jasa Raharja — Mobil Penumpang",
        amount: 143000,
        isOfficialPnbp: true,
        when: { jenis: "mobil" },
      },
      {
        id: "bbn-materai",
        label: "Meterai kwitansi jual beli (estimasi)",
        amount: 10000,
        note: "Di luar PKB & Opsen PKB tahunan yang nominalnya bergantung pada NJKB kendaraan Anda.",
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: true,
      },
    ],
    fieldTips: [
      "Pokok BBNKB II memang Rp0, tapi Anda tetap membayar PKB tahunan (+ Opsen PKB daerah) bila pajak kendaraan sudah jatuh tempo atau terblokir.",
      "Sebelum melunasi pembelian kendaraan bekas, selalu cek status tilang ETLE & pajak aktif di aplikasi SIGNAL / e-Samsat daerah agar tidak menanggung tunggakan tersembunyi.",
    ],
  },

  {
    slug: "kartu-kuning-ak1",
    name: "Kartu Kuning / Pencari Kerja (AK1)",
    shortName: "Kartu Kuning (AK1)",
    category: "ketenagakerjaan",
    agency: "Disnaker Kab/Kota & Kemnaker RI",
    summary:
      "Kartu tanda pencari kerja resmi (AK1) yang sering diminta saat melamar kerja di instansi daerah, BUMN, pabrik, dan CPNS tertentu.",
    keywords: [
      "kartu kuning",
      "ak1",
      "ak-1",
      "pencari kerja",
      "disnaker",
      "siapkerja",
      "karirhub",
      "melamar kerja",
      "kemnaker",
    ],
    estimatedTime: "15 menit – 1 hari kerja",
    priceSummary: "Gratis (Rp0)",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Portal SIAPkerja Kementerian Ketenagakerjaan RI",
        url: "https://siapkerja.kemnaker.go.id/",
      },
      {
        label: "Karirhub Kemnaker (Layanan Pencari Kerja)",
        url: "https://karirhub.kemnaker.go.id/",
      },
    ],
    questions: [
      {
        id: "kondisi",
        label: "Keperluan pengurusan Kartu Kuning (AK1) Anda?",
        defaultValue: "baru",
        options: [
          { value: "baru", label: "Pembuatan Baru" },
          { value: "lapor", label: "Perpanjang / Lapor Status (Tiap 6 Bulan)" },
        ],
      },
    ],
    requirements: [
      {
        id: "ak1-ktp",
        title: "e-KTP asli sesuai domisili (atau surat keterangan domisili)",
        detail: "Nomor NIK digunakan untuk membuat akun SIAPkerja Kemnaker.",
        kind: "asli",
        sourceServiceSlug: "ktp-elektronik",
      },
      {
        id: "ak1-ijazah",
        title: "Ijazah pendidikan terakhir (asli / fotokopi legalisir)",
        detail: "Siapkan file PDF/JPG untuk unggah online di SIAPkerja dan bawa asli saat ambil fisik.",
        kind: "fotokopi",
      },
      {
        id: "ak1-foto",
        title: "Pas foto berwarna terbaru 3×4 cm (2 lembar & file JPG)",
        detail: "Berpakaian rapi, latar belakang merah atau biru.",
        kind: "lainnya",
      },
      {
        id: "ak1-sertifikat",
        title: "Sertifikat kompetensi / pengalaman kerja (opsional)",
        detail: "Tambahkan jika ingin dicantumkan pada profil keterampilan di kartu AK1.",
        kind: "fotokopi",
        optional: true,
      },
      {
        id: "ak1-kartu-lama",
        title: "Kartu AK1 sebelumnya (khusus lapor 6 bulanan / perpanjangan)",
        detail: "Masa berlaku AK1 adalah 2 tahun dengan kewajiban lapor setiap 6 bulan jika belum bekerja.",
        kind: "asli",
        when: { kondisi: "lapor" },
      },
    ],
    steps: [
      {
        id: "ak1-step-siapkerja",
        title: "Daftar & lengkapi profil di portal SIAPkerja Kemnaker",
        description:
          "Buat akun memakai NIK di siapkerja.kemnaker.go.id, lengkapi riwayat pendidikan, keterampilan, dan unggah pas foto serta ijazah pada layanan Karirhub / pengajuan AK1.",
        channel: "online",
        linkLabel: "Buka Portal SIAPkerja Kemnaker",
        linkUrl: "https://siapkerja.kemnaker.go.id/",
        tip: "Beberapa kota/kabupaten juga sudah menerbitkan e-AK1 ber-QR Code sehingga langsung bisa dicetak mandiri.",
      },
      {
        id: "ak1-step-disnaker",
        title: "Cetak & legalisasi fisik AK1 di Disnaker / MPP (jika diminta perusahaan)",
        description:
          "Jika instansi/pabrik meminta Kartu Kuning fisik berstempel basah, datang ke loket Disnaker kabupaten/kota atau Mal Pelayanan Publik (MPP) sambil membawa kode daftar SIAPkerja dan berkas asli.",
        channel: "offline",
        tip: "Sekalian minta petugas memfotokopi & melegalisir 3–5 lembar kartu AK1 (gratis) supaya siap dipakai melamar ke beberapa lowongan sekaligus.",
      },
    ],
    fees: [
      {
        id: "ak1-pnbp",
        label: "Biaya pembuatan, pencetakan, dan legalisir Kartu Kuning (AK1)",
        amount: 0,
        note: "100% GRATIS di seluruh Disnaker dan portal SIAPkerja Kemnaker.",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Kartu AK1 berlaku selama 2 tahun, tetapi pemegang wajib melapor setiap 6 bulan sekali apabila belum mendapatkan pekerjaan (dan lapor kembali jika sudah diterima bekerja).",
      "Beberapa perusahaan swasta modern tidak lagi meminta AK1 — pastikan dulu di daftar syarat lowongan sebelum datang ke Disnaker.",
    ],
  },

  {
    slug: "lapor-spt-tahunan",
    name: "Lapor SPT Tahunan Pajak (Coretax DJP)",
    shortName: "Lapor SPT Tahunan",
    category: "pajak",
    agency: "Direktorat Jenderal Pajak (Kemenkeu)",
    summary:
      "Pelaporan SPT Tahunan PPh Orang Pribadi secara daring lewat Coretax DJP — wajib sebelum 31 Maret tiap tahun agar bebas denda Rp100.000.",
    keywords: [
      "spt",
      "lapor spt",
      "spt tahunan",
      "coretax",
      "pajak tahunan",
      "1721 a1",
      "1721 a2",
      "djp",
      "efiling",
      "umkm",
    ],
    estimatedTime: "10–25 menit online",
    priceSummary: "Gratis (Rp0) — Denda telat Rp100rb",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Portal Coretax DJP (Pelaporan SPT Tahunan Online)",
        url: "https://coretaxdjp.pajak.go.id/",
      },
      {
        label: "Direktorat Jenderal Pajak RI (Panduan SPT & PP 55/2022)",
        url: "https://pajak.go.id/",
      },
    ],
    questions: [
      {
        id: "profesi",
        label: "Sumber penghasilan utama Anda sepanjang tahun pajak?",
        defaultValue: "karyawan",
        options: [
          {
            value: "karyawan",
            label: "Karyawan Swasta / PNS / TNI / Polri",
            hint: "Memiliki Bukti Potong 1721-A1 / 1721-A2",
          },
          {
            value: "umkm",
            label: "Usaha UMKM / Pedagang / Freelancer",
            hint: "Omzet ≤ Rp4,8 M/tahun (PP 55/2022)",
          },
          {
            value: "nihil",
            label: "Belum Bekerja / Penghasilan di Bawah PTKP",
            hint: "Tetap wajib lapor SPT Nihil selama status NPWP Aktif",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "spt-akun",
        title: "Akun Coretax DJP aktif (NIK 16 digit) & Passphrase / Kode Otorisasi DJP",
        detail:
          "Pastikan NIK sudah aktif sebagai NPWP dan Anda sudah membuat Kode Otorisasi DJP (pengganti EFIN) untuk menandatangani SPT secara elektronik.",
        kind: "digital",
        sourceServiceSlug: "npwp-coretax",
      },
      {
        id: "spt-bupot",
        title: "Bukti Potong Pajak 1721-A1 (swasta) atau 1721-A2 (ASN/TNI/Polri)",
        detail:
          "Minta ke HRD/Bendahara kantor. Di Coretax, data bukti potong biasanya sudah otomatis terisi (prepopulated) — cukup cocokan angkanya.",
        kind: "digital",
        when: { profesi: "karyawan" },
      },
      {
        id: "spt-rekap-omzet",
        title: "Rekap peredaran bruto (omzet) bulanan selama 1 tahun pajak",
        detail:
          "Sesuai UU HPP & PP 55/2022, UMKM Orang Pribadi dengan omzet sampai Rp500 juta/tahun tidak dikenai PPh Final 0,5%, namun tetap wajib melaporkan rekap omzet di SPT.",
        kind: "digital",
        when: { profesi: "umkm" },
      },
      {
        id: "spt-harta-utang",
        title: "Daftar ringkas harta & utang per 31 Desember",
        detail:
          "Misalnya saldo tabungan, kendaraan, rumah/tanah, investasi, dan sisa cicilan KPR/kendaraan. Daftar ini hanya pelaporan posisi kekayaan, tidak memicu pajak baru.",
        kind: "lainnya",
      },
      {
        id: "spt-kk",
        title: "Data susunan anggota keluarga pada Kartu Keluarga (untuk PTKP)",
        detail: "Menentukan status tanggungan (TK/0, K/0, K/1, dst.).",
        kind: "digital",
        optional: true,
      },
    ],
    steps: [
      {
        id: "spt-step-login",
        title: "Masuk ke Coretax DJP dengan NIK 16 digit",
        description:
          "Buka coretaxdjp.pajak.go.id, login menggunakan NIK, lalu masuk ke menu Surat Pemberitahuan (SPT) → Buat Konsep SPT → pilih PPh Orang Pribadi Tahunan.",
        channel: "online",
        linkLabel: "Buka Coretax DJP",
        linkUrl: "https://coretaxdjp.pajak.go.id/",
      },
      {
        id: "spt-step-isi",
        title: "Periksa data prepopulated, isi daftar harta/utang & tanggungan",
        description:
          "Di Coretax, formulir SPT Orang Pribadi kini terpadu (tidak lagi terpisah 1770 SS / 1770 S). Jawab pertanyaan panduan, verifikasi bukti potong pajak yang sudah masuk otomatis, lalu perbarui daftar harta & utang per 31 Desember.",
        channel: "online",
        tip: "Jika Anda bekerja di 2 perusahaan dalam satu tahun pajak yang sama, cek status perhitungan karena berpotensi menimbulkan Kurang Bayar akibat penggabungan penghasilan.",
      },
      {
        id: "spt-step-kirim",
        title: "Bayar jika Kurang Bayar (opsional) lalu kirim & simpan BPE",
        description:
          "Jika status Nihil, langsung masukkan Passphrase / Kode Otorisasi DJP untuk mengirim SPT. Simpan Bukti Penerimaan Elektronik (BPE) yang dikirim ke email Anda.",
        channel: "online",
      },
    ],
    fees: [
      {
        id: "spt-pnbp",
        label: "Biaya pelaporan SPT Tahunan di Coretax DJP",
        amount: 0,
        note: "Pelaporan GRATIS. Keterlambatan lapor lewat 31 Maret dikenai sanksi administrasi Rp100.000 (Pasal 7 UU KUP).",
        isOfficialPnbp: true,
      },
    ],
    fieldTips: [
      "Jangan menunggu pekan terakhir Maret karena trafik server DJP biasanya sangat padat. Lapor di Januari–Februari segera setelah menerima Bukti Potong 1721-A1/A2.",
      "Jika Anda sudah lama tidak berpenghasilan (mis. ibu rumah tangga, pensiunan, atau kuliah lagi), ajukan status Wajib Pajak Non-Aktif (NE) di Coretax agar tidak wajib lapor SPT setiap tahun.",
    ],
  },

  {
    slug: "sertifikat-halal-sehati",
    name: "Sertifikat Halal UMK (SEHATI) & PIRT",
    shortName: "Sertifikat Halal (SEHATI)",
    category: "usaha",
    agency: "BPJPH (Badan Penyelenggara Jaminan Produk Halal)",
    summary:
      "Sertifikasi halal resmi BPJPH lewat jalur Gratis SEHATI (Self Declare) untuk pelaku UMK makanan/minuman, maupun jalur reguler.",
    keywords: [
      "halal",
      "sertifikat halal",
      "sehati",
      "sihalal",
      "bpjph",
      "self declare",
      "pirt",
      "spp-irt",
      "umkm",
      "kuliner",
    ],
    estimatedTime: "12–21 hari kerja",
    priceSummary: "Gratis Rp0 (SEHATI UMK) / Reguler Rp300rb+",
    isFreeBase: true,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "PTSP SIHALAL — BPJPH RI",
        url: "https://ptsp.halal.go.id/",
      },
      {
        label: "Portal Resmi BPJPH (Program SEHATI)",
        url: "https://bpjph.halal.go.id/",
      },
    ],
    questions: [
      {
        id: "jalur",
        label: "Jalur sertifikasi halal mana yang sesuai dengan produk usaha Anda?",
        defaultValue: "self_declare",
        options: [
          {
            value: "self_declare",
            label: "Gratis SEHATI (Self Declare UMK)",
            hint: "Produk sederhana, tidak berisiko, bukan daging sembelihan",
          },
          {
            value: "reguler",
            label: "Jalur Reguler (Pemeriksaan LPH)",
            hint: "Usaha menengah/besar, atau produk mengandung daging/bahan kompleks",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "halal-nib",
        title: "Nomor Induk Berusaha (NIB) aktif dengan KBLI yang sesuai",
        detail:
          "Wajib dimiliki sebelum mendaftar di SIHALAL. Bisa dibuat gratis 10 menit lewat OSS RBA.",
        kind: "digital",
        sourceServiceSlug: "nib-oss",
      },
      {
        id: "halal-ktp",
        title: "e-KTP pemilik usaha & penyelia halal",
        detail: "Untuk UMK Self Declare, pemilik usaha boleh merangkap sebagai penyelia halal.",
        kind: "digital",
      },
      {
        id: "halal-bahan",
        title: "Daftar lengkap nama produk, merek/kemasan, dan seluruh bahan baku",
        detail:
          "Pastikan seluruh bahan pabrikan yang dipakai (kecap, tepung, margarin, minyak, bumbu) sudah memiliki sertifikat halal.",
        kind: "digital",
      },
      {
        id: "halal-proses",
        title: "Alur proses produksi singkat & foto produk/dapur produksi",
        detail:
          "Untuk jalur SEHATI, akan diverifikasi langsung oleh Pendamping Proses Produk Halal (P3H) terdaftar.",
        kind: "digital",
      },
      {
        id: "halal-pirt",
        title: "SPP-IRT / Izin Edar BPOM (opsional, disarankan untuk pangan kemasan)",
        detail:
          "Untuk pangan olahan industri rumah tangga kering/tahan simpan > 7 hari, ajukan SPP-IRT gratis lewat OSS → menu PB-UMKU.",
        kind: "digital",
        optional: true,
      },
    ],
    steps: [
      {
        id: "halal-step-akun",
        title: "Buat akun pelaku usaha di PTSP SIHALAL",
        description:
          "Buka ptsp.halal.go.id, login/daftar menggunakan akun yang terhubung dengan NIB OSS Anda, lalu pilih menu Pengajuan Sertifikasi (Self Declare atau Reguler).",
        channel: "online",
        linkLabel: "Buka PTSP SIHALAL BPJPH",
        linkUrl: "https://ptsp.halal.go.id/",
      },
      {
        id: "halal-step-p3h",
        title: "Pilih Pendamping P3H & masukkan kode fasilitasi SEHATI",
        description:
          "Pada jalur Self Declare, pilih Pendamping Proses Produk Halal (P3H) terdekat di kota/kecamatan Anda. P3H akan berkunjung atau memverifikasi bahan & proses produksi Anda secara gratis tanpa biaya pendampingan.",
        channel: "offline",
        when: { jalur: "self_declare" },
        tip: "Pastikan kuota SEHATI periode berjalan masih tersedia di bpjph.halal.go.id sebelum submit.",
      },
      {
        id: "halal-step-lph",
        title: "Pilih Lembaga Pemeriksa Halal (LPH) & jadwalkan audit",
        description:
          "Pada jalur reguler, pilih LPH terdaftar, bayar kode billing pendaftaran + biaya pemeriksaan LPH, lalu jalani audit lapangan hingga sidang fatwa.",
        channel: "offline",
        when: { jalur: "reguler" },
      },
      {
        id: "halal-step-unduh",
        title: "Unduh Sertifikat Halal digital (berlaku seumur hidup selama tidak ubah komposisi)",
        description:
          "Setelah Komite Fatwa menerbitkan ketetapan halal, Sertifikat Halal resmi BPJPH dapat langsung diunduh dari dashboard SIHALAL dan label Halal Indonesia bisa dicantumkan di kemasan.",
        channel: "online",
      },
    ],
    fees: [
      {
        id: "halal-fee-sehati",
        label: "Biaya Sertifikasi Halal Jalur SEHATI (Self Declare UMK)",
        amount: 0,
        note: "Disubsidi pemerintah (Rp0) selama kuota SEHATI BPJPH tersedia dan produk memenuhi kriteria Self Declare.",
        isOfficialPnbp: true,
        when: { jalur: "self_declare" },
      },
      {
        id: "halal-fee-reguler-daftar",
        label: "Biaya pendaftaran sertifikasi reguler UMK (Keputusan Kepala BPJPH)",
        amount: 300000,
        note: "Belum termasuk biaya pemeriksaan/audit LPH (sekitar Rp350.000 untuk UMK; lebih tinggi untuk skala menengah/besar).",
        isOfficialPnbp: true,
        when: { jalur: "reguler" },
      },
      {
        id: "halal-fee-lph",
        label: "Estimasi biaya pemeriksaan LPH skala UMK",
        amount: 350000,
        note: "Nominal akhir sesuai kompleksitas bahan & tarif LPH yang dipilih.",
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: true,
        when: { jalur: "reguler" },
      },
    ],
    fieldTips: [
      "Sertifikat Halal kini berlaku SEPANJANG MASA (tidak perlu perpanjangan tiap 4 tahun) selama tidak ada perubahan bahan maupun proses produksi.",
      "Produk olahan daging (bakso, rendang, soto, abon) wajib masuk jalur Reguler karena melibatkan bahan hewani sembelihan — jangan memaksakan jalur Self Declare agar pengajuan tidak ditolak.",
    ],
  },

  {
    slug: "apostille-dokumen",
    name: "Legalisasi Apostille Dokumen ke Luar Negeri",
    shortName: "Apostille AHU",
    category: "hukum",
    agency: "Ditjen AHU — Kementerian Hukum RI",
    summary:
      "Pengesahan satu pintu dokumen Indonesia (ijazah, akta lahir, SKCK, akta nikah) agar sah dipakai kuliah, kerja, atau nikah di 120+ negara.",
    keywords: [
      "apostille",
      "legalisasi",
      "ahu",
      "luar negeri",
      "beasiswa",
      "ijazah luar negeri",
      "akta lahir luar negeri",
      "kemenkum",
      "kemenkumham",
    ],
    estimatedTime: "3–5 hari kerja",
    priceSummary: "PNBP Rp150.000 / dokumen",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Portal Resmi Apostille — Ditjen AHU Kemenkum RI",
        url: "https://apostille.ahu.go.id/",
      },
      {
        label: "Portal Utama Ditjen AHU Kemenkum RI",
        url: "https://ahu.go.id/",
      },
    ],
    questions: [
      {
        id: "dokumen",
        label: "Jenis dokumen apa yang ingin di-Apostille?",
        defaultValue: "pendidikan",
        options: [
          { value: "pendidikan", label: "Ijazah / Transkrip Nilai (Kuliah / Kerja)" },
          { value: "sipil", label: "Akta Kelahiran / Buku Nikah / SKCK" },
          { value: "notaris", label: "Dokumen Notaris / Perusahaan / Surat Kuasa" },
        ],
      },
      {
        id: "terjemahan",
        label: "Apakah negara tujuan meminta terjemahan tersumpah juga ikut di-Apostille?",
        defaultValue: "asli_saja",
        options: [
          { value: "asli_saja", label: "Dokumen Asli Saja (1 Sertifikat)" },
          {
            value: "plus_terjemahan",
            label: "Dokumen Asli + Hasil Penerjemah Tersumpah (2 Sertifikat)",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "apo-ktp",
        title: "e-KTP pemohon (dan surat kuasa bermeterai bila diwakilkan)",
        detail: "Scan berwarna jelas untuk pendaftaran akun di apostille.ahu.go.id.",
        kind: "digital",
      },
      {
        id: "apo-dok-pendidikan",
        title: "Scan Ijazah & Transkrip Nilai asli (serta data nama rektor/pejabat penandatangan)",
        detail:
          "Pastikan tanda tangan pejabat penerbit sudah terdaftar di database spesimen AHU (atau unggah versi legalisir terbaru kampus).",
        kind: "digital",
        when: { dokumen: "pendidikan" },
      },
      {
        id: "apo-dok-sipil",
        title: "Scan Akta Kelahiran / Buku Nikah / SKCK Mabes Polri asli",
        detail:
          "Untuk Akta/KK keluaran baru ber-QR Code TTE Dukcapil, langsung unggah PDF aslinya. Untuk SKCK ke luar negeri, gunakan SKCK tingkat Mabes Polri / Polda sesuai ketentuan negara tujuan.",
        kind: "digital",
        when: { dokumen: "sipil" },
      },
      {
        id: "apo-dok-notaris",
        title: "Dokumen asli yang telah disahkan / dilegalisasi Notaris terdaftar",
        detail: "Nama notaris harus aktif dalam database AHU Online.",
        kind: "digital",
        when: { dokumen: "notaris" },
      },
      {
        id: "apo-terjemahan",
        title: "Dokumen hasil Penerjemah Tersumpah terdaftar di Kemenkum",
        detail:
          "Masing-masing dokumen (asli dan terjemahannya) dihitung sebagai 1 permohonan Apostille terpisah.",
        kind: "asli",
        when: { terjemahan: "plus_terjemahan" },
      },
    ],
    steps: [
      {
        id: "apo-step-cek-negara",
        title: "Pastikan negara tujuan termasuk anggota Konvensi Apostille",
        description:
          "Lebih dari 120 negara (Jepang, Korea Selatan, Jerman, Belanda, Australia, AS, Inggris, Singapura, dll.) menerima Apostille tanpa perlu legalisasi Kemenlu & Kedutaan. Jika negara tujuan belum anggota (mis. beberapa negara Timur Tengah), gunakan jalur legalisasi reguler Kemenkum → Kemenlu → Kedutaan.",
        channel: "online",
        linkLabel: "Cek Daftar Negara & Daftar di Apostille AHU",
        linkUrl: "https://apostille.ahu.go.id/",
      },
      {
        id: "apo-step-daftar",
        title: "Buat akun & unggah dokumen di apostille.ahu.go.id",
        description:
          "Isi negara tujuan, jenis dokumen, dan nama pejabat penandatangan. Setelah verifikasi spesimen disetujui (sekitar 1–3 hari kerja), sistem akan menerbitkan kode billing SIMPONI.",
        channel: "online",
        linkLabel: "Portal Apostille AHU",
        linkUrl: "https://apostille.ahu.go.id/",
      },
      {
        id: "apo-step-bayar",
        title: "Bayar PNBP Rp150.000/dokumen & cetak stiker Sertifikat Apostille",
        description:
          "Lunasi kode billing lewat bank/e-wallet/marketplace, lalu cetak Sertifikat Apostille di Kantor Wilayah Kemenkum Provinsi terdekat atau pilih titik cetak/pengiriman yang tersedia di portal.",
        channel: "offline",
        tip: "Jangan melaminating dokumen asli maupun stiker Apostille karena akan merusak fitur verifikasi fisik.",
      },
    ],
    fees: [
      {
        id: "apo-pnbp-1",
        label: "PNBP Sertifikat Apostille — Dokumen Asli (PP 28/2019)",
        amount: 150000,
        note: "Tarif resmi negara per 1 dokumen melalui kode billing SIMPONI.",
        isOfficialPnbp: true,
      },
      {
        id: "apo-pnbp-2",
        label: "PNBP Sertifikat Apostille — Dokumen Terjemahan Tersumpah",
        amount: 150000,
        note: "Dikenakan terpisah bila dokumen hasil terjemahan juga memerlukan stiker Apostille.",
        isOfficialPnbp: true,
        when: { terjemahan: "plus_terjemahan" },
      },
    ],
    fieldTips: [
      "Tanyakan lebih dulu ke kampus/HRD/kedutaan negara tujuan apakah mereka membutuhkan Apostille pada dokumen asli saja atau juga pada terjemahan tersumpahnya — ini bisa menghemat ratusan ribu rupiah.",
      "Jika spesimen tanda tangan pejabat lama (mis. rektor tahun 2005) belum terdaftar di AHU, minta surat keterangan/legalisir ulang dari pejabat aktif instansi penerbit.",
    ],
  },

  {
    slug: "pecah-sertifikat-tanah",
    name: "Pecah / Pemisahan Sertifikat Tanah (ATR/BPN)",
    shortName: "Pecah Sertifikat Tanah",
    category: "pertanahan",
    agency: "Kementerian ATR/BPN (Kantor Pertanahan)",
    summary:
      "Memecah 1 SHM/SHGB menjadi beberapa bidang sertifikat baru — misalnya untuk pembagian waris keluarga atau menjual sebagian kavling tanah.",
    keywords: [
      "pecah sertifikat",
      "pemecahan sertifikat",
      "pemisahan tanah",
      "shm",
      "bpn",
      "atr bpn",
      "sentuh tanahku",
      "waris tanah",
      "kavling",
    ],
    estimatedTime: "15–30 hari kerja (termasuk jadwal ukur)",
    priceSummary: "PNBP Ukur + Daftar mulai ~Rp200rb",
    isFreeBase: false,
    lastVerified: "Desember 2026",
    officialSources: [
      {
        label: "Kementerian ATR/BPN & Aplikasi Sentuh Tanahku",
        url: "https://www.atrbpn.go.id/",
      },
    ],
    questions: [
      {
        id: "alasan",
        label: "Apa tujuan pemecahan sertifikat tanah ini?",
        defaultValue: "pribadi",
        options: [
          {
            value: "pribadi",
            label: "Pecah Milik Pribadi / Jual Sebagian",
            hint: "Bisa langsung diajukan pemilik atau via PPAT",
          },
          {
            value: "waris",
            label: "Pembagian Waris Keluarga",
            hint: "Umumnya didahului turun waris atas nama semua ahli waris",
          },
        ],
      },
    ],
    requirements: [
      {
        id: "pecah-shm",
        title: "Sertifikat Tanah asli (SHM / SHGB) yang akan dipecah",
        detail:
          "Pastikan sertifikat tidak sedang dalam sengketa atau dibebani Hak Tanggungan (jaminan bank) — jika masih di bank harus di-roya lebih dulu.",
        kind: "asli",
      },
      {
        id: "pecah-ktp-kk",
        title: "Fotokopi e-KTP & Kartu Keluarga pemilik (atau seluruh ahli waris)",
        detail: "Bawa asli untuk verifikasi di loket Kantor Pertanahan.",
        kind: "fotokopi",
      },
      {
        id: "pecah-tapak",
        title: "Sketsa / rencana gambar pemecahan bidang tanah (Site Plan sederhana)",
        detail:
          "Menjelaskan batas pembagian, luas perkiraan tiap bidang, serta akses jalan masing-masing bidang.",
        kind: "lainnya",
      },
      {
        id: "pecah-patok",
        title: "Pemasangan tanda batas (patok permanen) di lokasi tanah",
        detail:
          "Wajib sudah terpasang sebelum petugas ukur BPN datang ke lokasi dan disetujui tetangga berbatasan (asas kontradiktur delimitasi).",
        kind: "lainnya",
      },
      {
        id: "pecah-sppt",
        title: "Fotokopi SPPT PBB tahun terakhir & bukti lunas",
        detail: "Digunakan untuk verifikasi objek tanah dan NOP.",
        kind: "fotokopi",
      },
      {
        id: "pecah-waris",
        title: "Akta Pembagian Hak Bersama (APHB) atau Surat Keterangan Waris",
        detail:
          "Jika pemecahan sekaligus membagi sertifikat ke masing-masing nama ahli waris.",
        kind: "asli",
        when: { alasan: "waris" },
        sourceServiceSlug: "balik-nama-sertifikat-tanah",
      },
    ],
    steps: [
      {
        id: "pecah-step-sentuh",
        title: "Cek plot bidang & simulasi PNBP di aplikasi Sentuh Tanahku",
        description:
          "Unduh aplikasi resmi Sentuh Tanahku (ATR/BPN) untuk memeriksa apakah bidang tanah sudah terpetakan (plotting) dan menghitung estimasi PNBP pengukuran sesuai luas tanah (PP 128/2015).",
        channel: "online",
        linkLabel: "Portal Resmi Kementerian ATR/BPN",
        linkUrl: "https://www.atrbpn.go.id/",
      },
      {
        id: "pecah-step-loket",
        title: "Ajukan berkas pemecahan di loket Kantor Pertanahan (BPN)",
        description:
          "Serahkan sertifikat asli, formulir permohonan, dan sketsa pemecahan di loket BPN Kab/Kota. Petugas akan menerbitkan Surat Perintah Setor (SPS) resmi untuk dibayar lewat bank/pos.",
        channel: "offline",
        tip: "Pemilik sah dapat mengurus pemecahan sendiri langsung ke loket BPN (Program Pelataran akhir pekan tersedia di banyak Kantah) tanpa wajib lewat perantara.",
      },
      {
        id: "pecah-step-ukur",
        title: "Pengukuran lapangan oleh petugas ukur BPN & tanda tangan tetangga batas",
        description:
          "Hadiri jadwal pengukuran di lokasi tanah bersama tetangga yang berbatasan langsung untuk menandatangani Berita Acara Pengukuran.",
        channel: "offline",
      },
      {
        id: "pecah-step-terbit",
        title: "Penerbitan Sertifikat Elektronik hasil pemecahan",
        description:
          "Setelah Surat Ukur baru dan pembukuan hak selesai, sertifikat induk dinonaktifkan dan diganti dengan beberapa sertifikat bidang baru (saat ini diterbitkan dalam format Sertifikat Elektronik / SHM-el sesuai program ATR/BPN).",
        channel: "offline",
      },
    ],
    fees: [
      {
        id: "pecah-pnbp-daftar",
        label: "PNBP Pelayanan Pendaftaran Pemecahan (Rp50.000 × 2 bidang contoh)",
        amount: 100000,
        note: "Tarif resmi PP 128/2015 adalah Rp50.000 per bidang hasil pemecahan.",
        isOfficialPnbp: true,
      },
      {
        id: "pecah-pnbp-ukur",
        label: "Estimasi PNBP Pengukuran bidang luas ≤ 500 m² (PP 128/2015)",
        amount: 150000,
        note: "Rumus resmi: Tu = (L/500 × HSBKu) + Rp100.000; nominal pasti tertera pada SPS BPN.",
        isOfficialPnbp: true,
      },
      {
        id: "pecah-transport-ukur",
        label: "Akomodasi/transportasi petugas ukur (sesuai jarak lokasi)",
        amount: 150000,
        note: "Estimasi di luar SPS apabila lokasi jauh; pastikan tidak membayar biaya tanpa bukti resmi.",
        isOfficialPnbp: false,
        toggleable: true,
        defaultSelected: false,
      },
    ],
    fieldTips: [
      "Untuk pemecahan sertifikat atas nama sendiri (belum dijual ke orang lain), tidak ada pajak BPHTB maupun PPh final karena belum terjadi pengalihan hak.",
      "Pasang patok batas permanen (beton/pipa) dan komunikasikan lebih dulu dengan tetangga batas sebelum hari pengukuran agar proses di lapangan tidak tertunda.",
    ],
  },
];
