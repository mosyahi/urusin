import type { LifeEventBundle } from "@/types/bureaucracy";

export const LIFE_EVENTS: LifeEventBundle[] = [
  {
    slug: "dompet-hilang",
    title: "Dompet Hilang",
    subtitle: "Urutan wajib urus KTP, SIM, dan STNK agar tidak bolak-balik",
    summary:
      "Saat dompet hilang, jangan langsung mengurus SIM atau STNK duluan. Ikuti urutan ini karena e-KTP aktif adalah syarat utama hampir semua loket lainnya.",
    urgencyNote:
      "Langkah pertama (di luar dokumen negara): segera blokir kartu ATM/kredit lewat call center atau mobile banking, lalu buat 1 Surat Keterangan Kehilangan di Polsek/Polres yang mencantumkan semua dokumen yang hilang sekaligus.",
    estimatedTotalTime: "2–4 hari kerja total",
    steps: [
      {
        order: 1,
        serviceSlug: "ktp-elektronik",
        title: "Urus e-KTP Hilang (paling pertama)",
        reason:
          "e-KTP adalah dokumen induk. Tanpa e-KTP (atau IKD aktif), Anda akan ditolak saat mengurus ulang SIM, STNK, maupun penggantian kartu ATM di bank.",
        suggestedPreset: { kondisi: "hilang" },
      },
      {
        order: 2,
        serviceSlug: "sim",
        title: "Cetak Ulang SIM Hilang di Satpas",
        reason:
          "Setelah e-KTP jadi dan Surat Kehilangan ada di tangan, segera urus SIM hilang sebelum masa berlakunya habis agar tidak perlu ujian ulang dari awal.",
        suggestedPreset: { kondisi: "hilang_rusak" },
      },
      {
        order: 3,
        serviceSlug: "stnk-pajak",
        title: "Urus STNK Hilang (jika ikut berada di dompet)",
        reason:
          "Membutuhkan e-KTP sesuai nama pemilik, BPKB asli, Surat Kehilangan Polisi, serta membawa unit kendaraan untuk cek fisik di Samsat Induk.",
        suggestedPreset: { kondisi: "hilang" },
      },
    ],
  },
  {
    slug: "baru-menikah",
    title: "Baru Menikah",
    subtitle: "Pisah Kartu Keluarga, ubah status e-KTP, hingga rapikan data BPJS",
    summary:
      "Setelah akad/pencatatan sipil dan Buku Nikah terbit, perbarui data kependudukan secara berurutan agar data keluarga langsung sinkron untuk urusan perbankan, paspor, dan kesehatan.",
    urgencyNote:
      "Mulailah dari Kartu Keluarga terlebih dahulu. Jangan mengurus perubahan status e-KTP sebelum KK baru terbit karena data e-KTP mengikuti database KK.",
    estimatedTotalTime: "2–5 hari kerja",
    steps: [
      {
        order: 1,
        serviceSlug: "kartu-keluarga",
        title: "Ajukan Pisah KK (KK Keluarga Baru)",
        reason:
          "Menggabungkan suami & istri ke dalam satu Kartu Keluarga baru. Jika beda kota domisili, pastikan salah satu sudah mengurus SKPWNI (surat pindah) terlebih dahulu.",
        suggestedPreset: { kondisi: "pisah_menikah" },
      },
      {
        order: 2,
        serviceSlug: "ktp-elektronik",
        title: "Perbarui Status Kawin & Alamat di e-KTP",
        reason:
          "Setelah KK baru terbit (PDF/cetak HVS A4), ajukan cetak ulang e-KTP dengan status 'Kawin Tercatat'. Banyak Dukcapil bisa memproses ini bersamaan saat KK selesai.",
        suggestedPreset: { kondisi: "ubah_data" },
      },
      {
        order: 3,
        serviceSlug: "bpjs-kesehatan",
        title: "Sesuaikan Data Kepesertaan BPJS Kesehatan",
        reason:
          "Jika pasangan ingin masuk tanggungan perusahaan (PPU) atau mengubah faskes sesuai tempat tinggal baru, gunakan KK terbaru lewat HRD atau Mobile JKN.",
        suggestedPreset: { kondisi: "pindah_faskes" },
      },
    ],
  },
  {
    slug: "baru-punya-anak",
    title: "Baru Punya Anak",
    subtitle: "Update KK + Akta Kelahiran dan daftar BPJS bayi sebelum 28 hari",
    summary:
      "Ada tenggat waktu penting 28 hari untuk pendaftaran BPJS Kesehatan bayi baru lahir. Urus paket KK + Akta Kelahiran segera setelah pulang dari rumah sakit/bidan.",
    urgencyNote:
      "Simpan baik-baik Surat Keterangan Lahir (SKL) asli dari rumah sakit/bidan dan pastikan penulisan nama bayi serta orang tua sudah final sebelum diajukan.",
    estimatedTotalTime: "1–3 hari kerja",
    steps: [
      {
        order: 1,
        serviceSlug: "kartu-keluarga",
        title: "Update KK + Terbitkan Akta Kelahiran (Paket 3-in-1)",
        reason:
          "Dukcapil menerbitkan NIK bayi sekaligus memperbarui KK dan Akta Kelahiran dalam satu pengajuan. NIK bayi ini akan dipakai untuk semua urusan administrasi berikutnya.",
        suggestedPreset: { kondisi: "tambah_bayi" },
      },
      {
        order: 2,
        serviceSlug: "bpjs-kesehatan",
        title: "Daftarkan Bayi ke BPJS Kesehatan (Maksimal 28 Hari)",
        reason:
          "Bayi baru lahir dari ibu peserta JKN aktif wajib didaftarkan paling lambat 28 hari sejak lahir melalui PANDAWA atau Mobile JKN agar jaminan kesehatannya langsung aktif.",
        suggestedPreset: { kondisi: "tambah_bayi" },
      },
    ],
  },
  {
    slug: "mulai-kerja-pertama",
    title: "Baru Mulai Kerja / Fresh Graduate",
    subtitle: "Siapkan SKCK, aktivasi NIK-NPWP Coretax, dan cek status BPJS Kesehatan",
    summary:
      "Saat diterima kerja pertama kali (swasta, BUMN, atau CPNS), HRD biasanya meminta SKCK, bukti NPWP, dan status BPJS Kesehatan dalam waktu singkat. Urus secara berurutan agar tidak terkendala syarat.",
    urgencyNote:
      "Pastikan status BPJS Kesehatan Anda (meski masih ikut tanggungan orang tua) dalam kondisi AKTIF sebelum mengajukan SKCK, karena kepesertaan JKN aktif kini menjadi syarat wajib pembuatan SKCK.",
    estimatedTotalTime: "1–2 hari kerja",
    steps: [
      {
        order: 1,
        serviceSlug: "bpjs-kesehatan",
        title: "Pastikan BPJS Kesehatan Aktif (Syarat SKCK & Onboarding)",
        reason:
          "Cek status kepesertaan di Mobile JKN sebelum mengurus SKCK. Jika nanti didaftarkan perusahaan (PPU), kepesertaan Anda akan otomatis berpindah segmen lewat HRD.",
        suggestedPreset: { kondisi: "daftar_mandiri" },
      },
      {
        order: 2,
        serviceSlug: "skck",
        title: "Urus SKCK lewat Super App Presisi & Cetak di Loket",
        reason:
          "Pilih tingkat kantor polisi sesuai permintaan instansi (Polsek/Polres untuk swasta; Polres/Polda untuk CPNS/BUMN) dan sekalian minta legalisasi 3–5 lembar.",
        suggestedPreset: { kondisi: "baru", keperluan: "kerja_swasta" },
      },
      {
        order: 3,
        serviceSlug: "npwp-coretax",
        title: "Aktivasi NIK sebagai NPWP di Coretax DJP (100% Online)",
        reason:
          "Dibutuhkan HRD untuk pemotongan PPh 21 agar tidak terkena tarif lebih tinggi, serta persiapan pelaporan SPT Tahunan pertama Anda.",
        suggestedPreset: { kondisi: "daftar_baru" },
      },
    ],
  },
];
