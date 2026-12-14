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
      {
        order: 4,
        serviceSlug: "kartu-kuning-ak1",
        title: "Siapkan Kartu Kuning (AK1) via SIAPkerja (jika diminta lowongan)",
        reason:
          "Beberapa lowongan pabrik, instansi pemda, atau BUMN masih mensyaratkan Kartu AK1 aktif yang bisa dibuat gratis online di SIAPkerja.",
        suggestedPreset: { kondisi: "baru" },
      },
    ],
  },
  {
    slug: "beli-kendaraan-bekas",
    title: "Beli Motor / Mobil Bekas",
    subtitle: "Balik nama STNK & BPKB (BBNKB II Rp0) lalu pastikan pajak tahunan aman",
    summary:
      "Jangan menunda balik nama kendaraan bekas dengan mengandalkan 'pinjam KTP pemilik lama' karena rawan blokir pajak progresif dan tilang ETLE. Kini pokok BBNKB II sudah Rp0 di seluruh Indonesia.",
    urgencyNote:
      "Pastikan saat transaksi Anda menerima STNK asli, BPKB asli, serta kwitansi jual beli bermeterai Rp10.000 bertanda tangan penjual. Cek juga status pajak/tilang ETLE sebelum melunasi pembayaran.",
    estimatedTotalTime: "1 hari (STNK) + 7–14 hari kerja (BPKB)",
    steps: [
      {
        order: 1,
        serviceSlug: "balik-nama-kendaraan",
        title: "Proses Balik Nama (atau Mutasi jika Beda Daerah) di Samsat",
        reason:
          "Bawa kendaraan untuk cek fisik di Samsat Induk. Pokok pajak BBNKB II adalah Rp0 (UU HKPD No. 1/2022), sehingga Anda hanya membayar PNBP STNK, BPKB, TNKB (bila ganti plat), SWDKLLJ, dan PKB tahun berjalan.",
        suggestedPreset: { jenis: "motor", wilayah: "satu_samsat" },
      },
      {
        order: 2,
        serviceSlug: "stnk-pajak",
        title: "Daftarkan Kendaraan ke Aplikasi SIGNAL untuk Pajak Tahunan Berikutnya",
        reason:
          "Setelah STNK atas nama Anda sendiri terbit, pembayaran pajak tahunan ke depan bisa dilakukan 100% online di SIGNAL tanpa perlu fotokopi KTP orang lain.",
        suggestedPreset: { kondisi: "tahunan", kendaraan: "motor" },
      },
    ],
  },
  {
    slug: "pindah-kota-merantau",
    title: "Pindah Kota / Merantau",
    subtitle: "Urutan resmi SKPWNI, KK & e-KTP alamat baru, hingga pindah faskes BPJS",
    summary:
      "Pindah domisili antar-kota atau antar-provinsi kini jauh lebih mudah tanpa surat pengantar RT/RW dan tanpa wajib pulang kampung jika sudah terlanjur merantau.",
    urgencyNote:
      "Jangan langsung mencetak e-KTP baru sebelum SKPWNI dan Kartu Keluarga alamat baru terbit. Setelah NIK resmi pindah alamat, segera sesuaikan faskes BPJS Kesehatan Anda.",
    estimatedTotalTime: "2–5 hari kerja",
    steps: [
      {
        order: 1,
        serviceSlug: "surat-pindah-skpwni",
        title: "Terbitkan Surat Pindah (SKPWNI) dari Disdukcapil",
        reason:
          "SKPWNI adalah dokumen kunci untuk memindahkan database NIK Anda ke kota/kabupaten tujuan. Jika sudah berada di perantauan, Disdukcapil tujuan wajib membantu korespondensi daring ke daerah asal.",
        suggestedPreset: { cakupan: "antar_kota", anggota: "sebagian" },
      },
      {
        order: 2,
        serviceSlug: "kartu-keluarga",
        title: "Lapor Datang & Terbitkan Kartu Keluarga (KK) Alamat Baru",
        reason:
          "Serahkan PDF SKPWNI di Disdukcapil tujuan untuk mencetak KK baru (mandiri atau menumpang KK keluarga/pasangan).",
        suggestedPreset: { kondisi: "ubah_data" },
      },
      {
        order: 3,
        serviceSlug: "ktp-elektronik",
        title: "Cetak Ulang e-KTP dengan Alamat Baru + Aktivasi IKD",
        reason:
          "Tukar fisik e-KTP lama dengan e-KTP alamat baru di loket Dukcapil/MPP tujuan (gratis).",
        suggestedPreset: { kondisi: "pindah" },
      },
      {
        order: 4,
        serviceSlug: "bpjs-kesehatan",
        title: "Pindah Faskes Tingkat 1 ke Klinik / Puskesmas Terdekat",
        reason:
          "Ubah faskes 100% online di Mobile JKN agar Anda langsung bisa berobat di kota baru (aktif mulai tanggal 1 bulan berikutnya).",
        suggestedPreset: { kondisi: "pindah_faskes" },
      },
    ],
  },
  {
    slug: "keluarga-meninggal",
    title: "Keluarga Meninggal Dunia",
    subtitle: "Akta Kematian, update KK, klaim BPJS, hingga pengurusan balik nama waris",
    summary:
      "Di tengah suasana duka, urutan administrasi yang jelas membantu keluarga menghindari tagihan BPJS yang terus berjalan serta memperlancar klaim santunan dan pembagian waris.",
    urgencyNote:
      "Simpan surat keterangan kematian asli dari rumah sakit/dokter (atau Kelurahan jika wafat di rumah) sebagai syarat pertama menerbitkan Akta Kematian resmi Disdukcapil.",
    estimatedTotalTime: "3–14 hari kerja (di luar proses waris tanah)",
    steps: [
      {
        order: 1,
        serviceSlug: "akta-kematian",
        title: "Terbitkan Akta Kematian Resmi di Disdukcapil (Gratis)",
        reason:
          "Akta Kematian ber-QR Code dari Disdukcapil menjadi syarat utama untuk hampir seluruh urusan lanjutan (bank, BPJS, asuransi, dan waris).",
        suggestedPreset: { kondisi: "baru" },
      },
      {
        order: 2,
        serviceSlug: "kartu-keluarga",
        title: "Perbarui Kartu Keluarga & Status Pasangan",
        reason:
          "Menghapus NIK almarhum/almarhumah dari KK serta memperbarui status pasangan menjadi Cerai Mati (sering diproses bersamaan dengan Akta Kematian).",
        suggestedPreset: { kondisi: "ubah_data" },
      },
      {
        order: 3,
        serviceSlug: "bpjs-ketenagakerjaan-jht",
        title: "Klaim JHT / JKM BPJS Ketenagakerjaan & Nonaktifkan BPJS Kesehatan",
        reason:
          "Ahli waris berhak mencairkan saldo JHT & Santunan Kematian (JKM) bila almarhum peserta BPJS TK, serta melapor ke PANDAWA BPJS Kesehatan agar tagihan iuran mandiri berhenti.",
        suggestedPreset: { saldo: "atas_10jt", jenis_klaim: "resign_phk" },
      },
      {
        order: 4,
        serviceSlug: "balik-nama-sertifikat-tanah",
        title: "Urus Turun Waris Sertifikat Tanah (jika ada aset properti)",
        reason:
          "Gunakan Akta Kematian & Surat Keterangan Waris untuk mendaftarkan peralihan hak waris di Kantor Pertanahan (BPN).",
        suggestedPreset: { alasan: "waris" },
      },
    ],
  },
  {
    slug: "mulai-usaha-umkm",
    title: "Mulai Usaha UMKM / Kuliner",
    subtitle: "NPWP, NIB OSS 10 menit, Sertifikat Halal SEHATI gratis, sampai lapor SPT",
    summary:
      "Paket legalitas dasar yang wajib dimiliki pelaku usaha mikro/kecil Indonesia agar bisa mendaftar GoFood/GrabFood/ShopeeFood, mengakses KUR bank, dan ikut pengadaan pemerintah.",
    urgencyNote:
      "Seluruh tahap awal legalitas usaha mikro (aktivasi NPWP, penerbitan NIB OSS, hingga Sertifikat Halal jalur SEHATI) biayanya GRATIS Rp0 bila diurus langsung lewat portal resmi.",
    estimatedTotalTime: "1 hari (NIB) + 12–21 hari kerja (Halal)",
    steps: [
      {
        order: 1,
        serviceSlug: "npwp-coretax",
        title: "Pastikan NIK Aktif sebagai NPWP di Coretax DJP",
        reason:
          "Diperlukan sebagai data dasar pelaku usaha perorangan saat mendaftar akun OSS RBA.",
        suggestedPreset: { kondisi: "aktivasi_coretax" },
      },
      {
        order: 2,
        serviceSlug: "nib-oss",
        title: "Terbitkan Nomor Induk Berusaha (NIB) di OSS RBA",
        reason:
          "NIB adalah identitas resmi usaha Anda (pengganti SIUP/TDP), terbit instan 10–15 menit dan menjadi syarat wajib pengajuan Sertifikat Halal maupun PIRT.",
        suggestedPreset: { skala: "umk_perorangan" },
      },
      {
        order: 3,
        serviceSlug: "sertifikat-halal-sehati",
        title: "Ajukan Sertifikat Halal UMK Gratis (SEHATI) di SIHALAL",
        reason:
          "Untuk produk makanan/minuman sederhana, manfaatkan jalur Self Declare SEHATI bersama Pendamping P3H lokal tanpa biaya.",
        suggestedPreset: { jalur: "self_declare" },
      },
      {
        order: 4,
        serviceSlug: "lapor-spt-tahunan",
        title: "Catat Omzet Bulanan & Lapor SPT Tahunan (UMKM ≤ Rp500jt Bebas PPh)",
        reason:
          "Sesuai PP 55/2022, omzet UMKM Orang Pribadi hingga Rp500 juta/tahun tidak dikenai PPh Final 0,5%, tetapi tetap wajib melapor SPT Tahunan sebelum 31 Maret.",
        suggestedPreset: { profesi: "umkm" },
      },
    ],
  },
  {
    slug: "persiapan-luar-negeri",
    title: "Persiapan Kuliah / Kerja ke Luar Negeri",
    subtitle: "Paspor e-Paspor 10 tahun, SKCK Mabes/Polda, hingga Apostille AHU",
    summary:
      "Mengurus berkas untuk beasiswa, studi, atau kontrak kerja di luar negeri butuh perencanaan urutan yang tepat karena verifikasi spesimen Apostille memakan waktu beberapa hari kerja.",
    urgencyNote:
      "Ajukan Paspor paling awal karena nomor paspor hampir selalu dibutuhkan untuk pendaftaran visa, kampus, dan penerbitan SKCK tingkat Mabes Polri/Polda.",
    estimatedTotalTime: "7–14 hari kerja total",
    steps: [
      {
        order: 1,
        serviceSlug: "paspor",
        title: "Buat / Perpanjang e-Paspor lewat Aplikasi M-Paspor",
        reason:
          "Pilih e-Paspor (masa berlaku 10 tahun untuk dewasa) agar lebih mudah untuk pengajuan visa di banyak negara termasuk bebas visa Jepang dengan registrasi e-Paspor.",
        suggestedPreset: { kondisi: "baru", jenis: "epaspor_10" },
      },
      {
        order: 2,
        serviceSlug: "skck",
        title: "Terbitkan SKCK Keperluan Luar Negeri (Polda / Mabes Polri)",
        reason:
          "Keperluan visa kerja/studi/tinggal luar negeri umumnya mensyaratkan SKCK berbahasa Inggris dari Polda atau Mabes Polri dan membutuhkan salinan paspor aktif.",
        suggestedPreset: { kondisi: "baru", keperluan: "luar_negeri" },
      },
      {
        order: 3,
        serviceSlug: "apostille-dokumen",
        title: "Legalisasi Apostille Ijazah, Akta Lahir, dan SKCK di AHU",
        reason:
          "Cukup 1 stiker Apostille (Rp150.000/dokumen) agar dokumen Indonesia sah dipakai di 120+ negara anggota Konvensi Den Haag tanpa bolak-balik Kemenlu & Kedutaan.",
        suggestedPreset: { dokumen: "pendidikan", terjemahan: "asli_saja" },
      },
    ],
  },
  {
    slug: "resign-atau-phk",
    title: "Resign atau Terkena PHK",
    subtitle: "Amankan BPJS Kesehatan, cairkan JHT via JMO, dan siapkan Kartu Kuning",
    summary:
      "Masa transisi setelah berhenti kerja rawan menimbulkan kendala BPJS Kesehatan mendadak nonaktif atau keterlambatan klaim JHT. Ikuti urutan ini segera setelah menerima Paklaring.",
    urgencyNote:
      "Pastikan Anda meminta Surat Pengalaman Kerja (Paklaring) dan Bukti Potong Pajak 1721-A1 dari HRD sebelum hari terakhir bekerja.",
    estimatedTotalTime: "1–10 hari kerja",
    steps: [
      {
        order: 1,
        serviceSlug: "bpjs-kesehatan",
        title: "Pindah Segmen BPJS Kesehatan (PPU ke Mandiri / Tanggungan Pasangan)",
        reason:
          "Segera setelah kepesertaan dari perusahaan dinonaktifkan di akhir bulan, alihkan ke PBPU Mandiri atau tanggungan pasangan lewat PANDAWA agar perlindungan berobat tidak terputus.",
        suggestedPreset: { kondisi: "pindah_segmen", kelas: "kelas_3" },
      },
      {
        order: 2,
        serviceSlug: "bpjs-ketenagakerjaan-jht",
        title: "Cairkan Saldo JHT lewat JMO atau Lapak Asik",
        reason:
          "Setelah status kepesertaan BPJS TK nonaktif (tunggu 1 bulan sejak berhenti kerja untuk resign), saldo ≤ Rp10 juta bisa cair cepat lewat aplikasi JMO.",
        suggestedPreset: { saldo: "bawah_10jt", jenis_klaim: "resign_phk" },
      },
      {
        order: 3,
        serviceSlug: "kartu-kuning-ak1",
        title: "Buat Kartu Kuning (AK1) di SIAPkerja untuk Melamar Kerja Baru",
        reason:
          "Gratis online lewat SIAPkerja Kemnaker — berguna saat melamar di instansi pemerintah daerah, BUMN, atau perusahaan manufaktur.",
        suggestedPreset: { kondisi: "baru" },
      },
      {
        order: 4,
        serviceSlug: "lapor-spt-tahunan",
        title: "Simpan Bukti Potong 1721-A1 untuk Lapor SPT Tahunan",
        reason:
          "Walaupun berhenti bekerja di tengah tahun, Anda tetap wajib melaporkan penghasilan tahun berjalan di Coretax DJP paling lambat 31 Maret tahun berikutnya.",
        suggestedPreset: { profesi: "karyawan" },
      },
    ],
  },
];
