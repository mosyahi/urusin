import type { RegionalOverride } from "@/types/bureaucracy";

/**
 * Layer Regional Override bertingkat (Provinsi -> Kota/Kab -> Kecamatan).
 * Setiap level hanya menyimpan perbedaan spesifik level tersebut — saat user memilih
 * Kecamatan, seluruh lapisan induknya (Provinsi & Kota) ikut tergabung otomatis.
 */
export const REGIONAL_OVERRIDES: RegionalOverride[] = [
  // ================= DKI JAKARTA (PROVINSI -> KOTA -> KECAMATAN) =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "dki-jakarta",
    localPortalName: "Disdukcapil DKI Jakarta & Alpukat Betawi",
    localPortalUrl: "https://kependudukancapil.jakarta.go.id/",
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
        linkLabel: "Buka Portal Disdukcapil DKI (Alpukat Betawi)",
        linkUrl: "https://kependudukancapil.jakarta.go.id/",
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
    localPortalName: "Disdukcapil DKI Jakarta & Alpukat Betawi",
    localPortalUrl: "https://kependudukancapil.jakarta.go.id/",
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
        linkLabel: "Buka Portal Disdukcapil DKI (Alpukat Betawi)",
        linkUrl: "https://kependudukancapil.jakarta.go.id/",
      },
    ],
  },
  {
    serviceSlug: "stnk-pajak",
    regionCode: "dki-jakarta",
    localPortalName: "Bapenda & Pajak Online DKI Jakarta",
    localPortalUrl: "https://bapenda.jakarta.go.id/",
    summary:
      "Selain SIGNAL nasional, wajib pajak DKI Jakarta bisa mengecek status pajak progresif dan lapor jual kendaraan secara daring lewat kanal Bapenda DKI.",
    mppNote:
      "Samsat Induk tersedia per wilayah (Jakarta Pusat, Utara, Barat, Selatan, Timur) dan Gerai Samsat di beberapa pusat perbelanjaan.",
    extraFeeNote:
      "DKI Jakarta menerapkan pajak progresif untuk kepemilikan kendaraan kedua dan seterusnya dengan alamat KK yang sama. Segera lapor jual (blokir STNK) online jika kendaraan lama sudah dijual.",
    extraTips: [
      "Lapor jual kendaraan di DKI Jakarta bisa dilakukan online lewat pajakonline.jakarta.go.id agar tidak terkena tarif pajak progresif.",
    ],
  },
  {
    serviceSlug: "stnk-pajak",
    regionCode: "kota-jakarta-selatan",
    summary:
      "Untuk kendaraan berpelat B wilayah Jakarta Selatan, pajak 5 tahunan & STNK hilang diproses di Samsat Jakarta Selatan (Kompleks Polda Metro Jaya, Jl. Jend. Sudirman).",
    mppNote:
      "Tersedia juga Gerai Samsat di MPP Kuningan dan sejumlah mal Jakarta Selatan khusus pengesahan tahunan.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kec-tebet-jaksel",
    summary:
      "Warga Kecamatan Tebet dapat memilih titik pengambilan atau perekaman di loket PTSP/Dukcapil Kecamatan Tebet maupun loket Dukcapil di 7 Kelurahan wilayah Tebet.",
    extraTips: [
      "Loket PTSP Kecamatan Tebet beroperasi Senin–Jumat pukul 07.30–16.00 WIB (istirahat 12.00–13.00). Ambil jadwal di Alpukat Betawi sebelum berangkat.",
    ],
  },

  // ================= JAWA BARAT (PROVINSI -> KOTA -> KECAMATAN) =================
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-jawa-barat",
    localPortalName: "Sapawarga / Sambara (Bapenda Jawa Barat)",
    localPortalUrl: "https://bapenda.jabarprov.go.id/",
    summary:
      "Wajib pajak kendaraan bermotor wilayah Jawa Barat dapat cek tagihan PKB & bayar pajak tahunan lewat aplikasi Sapawarga (fitur Sambara) selain aplikasi SIGNAL nasional.",
    extraSteps: [
      {
        id: "jabar-stnk-sapawarga",
        title: "Cek info PKB & opsen daerah lewat fitur Sambara di aplikasi Sapawarga",
        description:
          "Masukkan nomor polisi di menu Sambara pada aplikasi Sapawarga untuk melihat rincian PKB, denda, atau program pemutihan Bapenda Jabar yang sedang berlaku.",
        channel: "online",
        linkLabel: "Info Bapenda Jawa Barat",
        linkUrl: "https://bapenda.jabarprov.go.id/",
      },
    ],
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-bandung",
    localPortalName: "Disdukcapil Kota Bandung (Pemuda / Salaman)",
    localPortalUrl: "https://disdukcapil.bandung.go.id/",
    summary:
      "Pengurusan e-KTP di Kota Bandung menggunakan layanan daring Disdukcapil Kota Bandung serta gerai di MPP Jl. Cianjur dan kantor Kecamatan.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Bandung berlokasi di Jl. Cianjur No. 34; periksa jadwal antrean online terlebih dahulu.",
    extraTips: [
      "Cek ketersediaan blangko dan jadwal mobil layanan Mepeling (Memberikan Pelayanan Keliling) di web/Instagram resmi Disdukcapil Kota Bandung.",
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
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kec-coblong-bandung",
    summary:
      "Warga Kecamatan Coblong (Dago, Lebakgede, Sekeloa, Cipaganti, Sadangserang, Lebaksiliwangi) dapat melakukan perekaman & verifikasi di loket pelayanan Kecamatan Coblong (Jl. Sangkuriang) sebelum pencetakan.",
    extraTips: [
      "Bawa KK asli dan datang pagi (08.00–10.00 WIB) untuk antrean perekaman di Kecamatan Coblong agar kebagian kuota hari yang sama.",
    ],
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-bekasi",
    localPortalName: "e-Open Disdukcapil Kota Bekasi",
    localPortalUrl: "https://disdukcapil.bekasikota.go.id/",
    summary:
      "Warga Kota Bekasi mengajukan permohonan KTP-el dan adminduk melalui aplikasi e-Open atau loket pelayanan Kecamatan dan MPP Kota Bekasi.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Bekasi tersedia di Bekasi Trade Center (BTC) Mall dan gerai pelayanan mal terpilih.",
  },

  // ================= BANTEN (PROVINSI -> KOTA -> KECAMATAN) =================
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-banten",
    localPortalName: "Bapenda Provinsi Banten",
    localPortalUrl: "https://bapenda.bantenprov.go.id/",
    summary:
      "Wajib pajak kendaraan wilayah Banten (termasuk Tangerang Raya & Serang) dapat memantau informasi PKB dan jadwal Samsat Keliling melalui portal Bapenda Banten selain SIGNAL.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-tangerang-selatan",
    localPortalName: "Rumah Dukcapil Kota Tangerang Selatan",
    localPortalUrl: "https://rumahdukcapil.tangerangselatankota.go.id/",
    summary:
      "Warga Tangerang Selatan mengajukan layanan KTP-el, KK, dan Akta secara online lewat Rumah Dukcapil Tangsel serta layanan tatap muka di MPP Cilenggang.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Tangerang Selatan berada di Gedung Graha Karya / Cilenggang, Serpong.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kec-serpong-tangsel",
    summary:
      "Warga Kecamatan Serpong bisa langsung memanfaatkan loket Kecamatan Serpong atau MPP Cilenggang yang lokasinya berada di wilayah Serpong.",
  },

  // ================= JAWA TENGAH (PROVINSI -> KOTA -> KECAMATAN) =================
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-jawa-tengah",
    localPortalName: "New Sakpole (Bapenda Jawa Tengah)",
    localPortalUrl: "https://bapenda.jatengprov.go.id/",
    summary:
      "Wajib pajak kendaraan Jawa Tengah dapat mengecek besaran PKB dan membayar pajak tahunan lewat aplikasi New Sakpole selain SIGNAL.",
  },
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
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kec-semarang-tengah",
    summary:
      "Warga Kecamatan Semarang Tengah dapat memilih TPDK Kecamatan Semarang Tengah sebagai titik ambil fisik KTP-el setelah status pengajuan di Si D'Nok disetujui.",
  },

  // ================= DI YOGYAKARTA (PROVINSI -> KOTA) =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-yogyakarta",
    localPortalName: "Jogja Smart Service (JSS)",
    localPortalUrl: "https://jss.jogjakota.go.id/",
    summary:
      "Warga Kota Yogyakarta mengambil antrean dan mengajukan layanan adminduk melalui aplikasi Jogja Smart Service (JSS) serta MPP Balai Kota.",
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
    regionCode: "kota-yogyakarta",
    localPortalName: "Jogja Smart Service (JSS)",
    localPortalUrl: "https://jss.jogjakota.go.id/",
    summary:
      "Pembaruan KK dan pencatatan kelahiran warga Kota Yogyakarta terintegrasi di aplikasi Jogja Smart Service (JSS).",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "di-yogyakarta",
    localPortalName: "Portal Layanan Pemda DIY",
    localPortalUrl: "https://jogjaprov.go.id/",
    summary:
      "Untuk kabupaten/kota di DI Yogyakarta (Sleman, Bantul, Kulon Progo, Gunungkidul, Kota Yogyakarta), layanan adminduk dapat dilakukan di Kapanewon/Kemantren atau MPP masing-masing kabupaten/kota.",
  },

  // ================= JAWA TIMUR (PROVINSI -> KOTA -> KECAMATAN) =================
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-jawa-timur",
    localPortalName: "e-Samsat Bapenda Jawa Timur",
    localPortalUrl: "https://bapenda.jatimprov.go.id/info/",
    summary:
      "Wajib pajak kendaraan bermotor Jawa Timur dapat mengecek estimasi PKB dan pengesahan tahunan melalui portal Bapenda Jatim / e-Samsat Jatim selain SIGNAL.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-surabaya",
    localPortalName: "Klampid New Generation (KNG) Surabaya",
    localPortalUrl: "https://klampid-disdukcapil.surabaya.go.id/",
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
        linkUrl: "https://klampid-disdukcapil.surabaya.go.id/",
      },
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "kota-surabaya",
    localPortalName: "Klampid New Generation (KNG) Surabaya",
    localPortalUrl: "https://klampid-disdukcapil.surabaya.go.id/",
    summary:
      "Perubahan KK dan paket Akta Kelahiran di Surabaya diproses 100% digital melalui KNG dan bisa dipantau lewat fitur e-Kitir.",
    mppNote:
      "Bantuan petugas tersedia di Balai RW, Kelurahan, dan MPP Siola.",
    extraTips: [
      "Di Surabaya, warga dapat memanfaatkan petugas Kalimasada di tingkat RT/RW atau Kelurahan jika kesulitan mengunggah berkas ke KNG.",
    ],
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kec-genteng-surabaya",
    summary:
      "Warga Kecamatan Genteng (Embong Kaliasin, Ketabang, Kapasari, Peneleh, Genteng) dapat dibantu petugas Kalimasada di Balai RW atau langsung mengambil cetakan di MPP Gedung Siola yang berada di wilayah Kec. Genteng.",
  },

  // ================= SUMATERA UTARA (PROVINSI -> KOTA) =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-medan",
    localPortalName: "Disdukcapil Kota Medan (SIBISA)",
    localPortalUrl: "https://disdukcapil.medan.go.id/",
    summary:
      "Warga Kota Medan dapat mengajukan layanan KTP-el melalui portal Sibisa atau loket pelayanan di Kecamatan dan MPP Kota Medan.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Medan tersedia untuk pengurusan lintas instansi di pusat kota.",
    extraSteps: [
      {
        id: "mdn-ktp-sibisa",
        title: "Ajukan permohonan daring lewat portal Sibisa Medan",
        description:
          "Daftar akun warga di Sibisa Pemko Medan, unggah berkas persyaratan, dan pantau status verifikasi sebelum datang mengambil fisik KTP-el.",
        channel: "online",
        linkLabel: "Buka Portal Disdukcapil Medan",
        linkUrl: "https://disdukcapil.medan.go.id/",
      },
    ],
  },
  {
    serviceSlug: "kartu-keluarga",
    regionCode: "kota-medan",
    localPortalName: "Disdukcapil Kota Medan (SIBISA)",
    localPortalUrl: "https://disdukcapil.medan.go.id/",
    summary:
      "Perubahan KK, pisah KK, hingga penambahan anggota keluarga di Kota Medan dapat diajukan secara daring melalui Sibisa.",
  },

  // ================= BALI (PROVINSI -> KOTA) =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-denpasar",
    localPortalName: "Portal Resmi Kota Denpasar (Taring Dukcapil)",
    localPortalUrl: "https://denpasarkota.go.id/",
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
        linkLabel: "Buka Portal Resmi Kota Denpasar",
        linkUrl: "https://denpasarkota.go.id/",
      },
    ],
  },
  {
    serviceSlug: "akta-kelahiran",
    regionCode: "kota-denpasar",
    localPortalName: "Portal Kota Denpasar — Paket Aku Lahir",
    localPortalUrl: "https://denpasarkota.go.id/",
    summary:
      "Pencatatan Akta Kelahiran warga Kota Denpasar diajukan daring melalui Taring Dukcapil dan langsung terintegrasi dengan pembaruan KK.",
  },

  // ================= KALIMANTAN TIMUR & BALIKPAPAN =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-balikpapan",
    localPortalName: "Disdukcapil Kota Balikpapan",
    localPortalUrl: "https://capil.balikpapan.go.id/",
    summary:
      "Warga Kota Balikpapan dapat mengajukan layanan adminduk secara daring melalui portal Disdukcapil Kota Balikpapan atau datang ke loket Kecamatan dan MPP Balikpapan.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Balikpapan melayani lintas instansi termasuk Dukcapil, Samsat, dan perizinan.",
  },

  // ================= SULAWESI SELATAN & MAKASSAR =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-makassar",
    localPortalName: "Disdukcapil Kota Makassar",
    localPortalUrl: "https://dukcapil.makassarkota.go.id/",
    summary:
      "Warga Kota Makassar mengurus KTP-el melalui layanan daring Disdukcapil Kota Makassar, loket pelayanan di Kecamatan, atau gerai MPP Kota Makassar.",
    mppNote:
      "Tersedia layanan terpadu di Mal Pelayanan Publik (MPP) Kota Makassar (Jl. Slamet Riyadi).",
  },

  // ================= DKI JAKARTA (JAKPUS / KEMAYORAN) =================
  {
    serviceSlug: "stnk-pajak",
    regionCode: "kota-jakarta-pusat",
    summary:
      "Kendaraan berpelat B wilayah Jakarta Pusat untuk pajak 5 tahunan, STNK hilang, dan balik nama dilayani di Samsat Jakarta Utara–Pusat (Jl. Gunung Sahari Raya).",
    mppNote:
      "Untuk pengesahan tahunan juga tersedia Gerai Samsat di pusat perbelanjaan wilayah Jakarta Pusat & aplikasi SIGNAL.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kec-kemayoran-jakpus",
    summary:
      "Warga Kecamatan Kemayoran dapat memilih titik cetak atau perekaman di loket PTSP Kecamatan Kemayoran maupun 8 Kelurahan di bawahnya via Alpukat Betawi.",
  },

  // ================= JAWA BARAT (DEPOK, BOGOR, KAB BEKASI) =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-depok",
    localPortalName: "Disdukcapil Kota Depok (Silondo Bermula)",
    localPortalUrl: "https://disdukcapil.depok.go.id/",
    summary:
      "Warga Kota Depok dapat mengajukan layanan adminduk (e-KTP, KK, KIA, Akta, SKPWNI) secara daring lewat Silondo Bermula atau di MPP Balai Kota Depok.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Depok berlokasi di Gedung Dibaleka II, Balai Kota Depok (Jl. Margonda Raya).",
  },
  {
    serviceSlug: "surat-pindah-skpwni",
    regionCode: "kota-depok",
    localPortalName: "Disdukcapil Kota Depok (Silondo Bermula)",
    localPortalUrl: "https://disdukcapil.depok.go.id/",
    summary:
      "Pengajuan surat pindah keluar maupun lapor datang SKPWNI warga Kota Depok dapat diproses daring lewat Silondo Bermula tanpa perlu antre pagi di loket.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kec-beji-depok",
    summary:
      "Warga Kecamatan Beji (Beji, Beji Timur, Kemiri Muka, Kukusan, Pondok Cina, Tanah Baru) dapat melakukan perekaman biometrik di loket Kecamatan Beji sebelum pencetakan.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-bogor",
    localPortalName: "Disdukcapil Kota Bogor (SiKancil Berlari)",
    localPortalUrl: "https://disdukcapil.kotabogor.go.id/",
    summary:
      "Pengurusan KTP-el, KK, dan Akta warga Kota Bogor tersedia lewat portal Disdukcapil Kota Bogor serta gerai MPP Graha Tiyasa.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Graha Tiyasa Kota Bogor berlokasi di Lippo Plaza Keboen Raya.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kab-bekasi",
    localPortalName: "Disdukcapil Kabupaten Bekasi",
    localPortalUrl: "https://disdukcapil.bekasikab.go.id/",
    summary:
      "Warga Kabupaten Bekasi dapat mengakses layanan adminduk daring melalui portal Disdukcapil Kab. Bekasi, layanan keliling Botram, dan MPP Lotte Grosir Cikarang.",
  },

  // ================= BANTEN (KOTA TANGERANG) =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-tangerang",
    localPortalName: "Sobat Dukcapil — Kota Tangerang",
    localPortalUrl: "https://disdukcapil.tangerangkota.go.id/",
    summary:
      "Warga Kota Tangerang mengajukan cetak ulang e-KTP, KK, dan KIA melalui aplikasi Tangerang LIVE / Sobat Dukcapil serta gerai MPP Puspem Kota Tangerang.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Tangerang berada di Gedung Pusat Pemerintahan Kota Tangerang.",
  },

  // ================= JAWA TENGAH (SOLO) & JAWA TIMUR (MALANG) =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-surakarta",
    localPortalName: "Dispendukcapil Kota Surakarta (Solo)",
    localPortalUrl: "https://dispendukcapil.surakarta.go.id/",
    summary:
      "Warga Kota Surakarta (Solo) dapat mengurus KTP-el, KK, KIA, dan SKPWNI lewat layanan daring Dukcapil Dalam Genggaman serta MPP Jenderal Sudirman.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Jenderal Sudirman Kota Surakarta berlokasi di Jl. Jenderal Sudirman No. 5.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-malang",
    localPortalName: "Dispendukcapil Kota Malang",
    localPortalUrl: "https://dispendukcapil.malangkota.go.id/",
    summary:
      "Warga Kota Malang dapat mengurus KTP-el dan adminduk melalui portal Dispendukcapil Kota Malang atau gerai MPP Merdeka.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Merdeka Kota Malang berlokasi di Jl. Merdeka Timur (area Alun-Alun Malang).",
  },

  // ================= SUMATERA (PALEMBANG, PEKANBARU, PADANG, BANDAR LAMPUNG) =================
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-sumatera-selatan",
    localPortalName: "Bapenda Provinsi Sumatera Selatan",
    localPortalUrl: "https://bapenda.sumselprov.go.id/",
    summary:
      "Wajib pajak kendaraan Sumatera Selatan dapat mengecek info PKB, e-Dempo, dan program pemutihan daerah melalui Bapenda Sumsel selain SIGNAL.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-palembang",
    localPortalName: "Disdukcapil Kota Palembang",
    localPortalUrl: "https://disdukcapil.palembang.go.id/",
    summary:
      "Warga Kota Palembang dapat mengajukan layanan kependudukan melalui portal Disdukcapil Palembang, UPTD Kecamatan, serta MPP Jakabaring.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Palembang berlokasi di kawasan Jakabaring (Jl. Gubernur H. A. Bastari).",
  },
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-riau",
    localPortalName: "Bapenda Provinsi Riau",
    localPortalUrl: "https://bapenda.riau.go.id/",
    summary:
      "Wajib pajak kendaraan wilayah Riau dapat memantau tarif PKB & informasi Samsat setempat di portal Bapenda Riau selain aplikasi SIGNAL.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-pekanbaru",
    localPortalName: "Disdukcapil Kota Pekanbaru (Sipenduduk)",
    localPortalUrl: "https://disdukcapil.pekanbaru.go.id/",
    summary:
      "Warga Kota Pekanbaru dapat mengurus e-KTP, KK, dan SKPWNI lewat portal Sipenduduk Disdukcapil atau langsung di MPP Pekanbaru.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Pekanbaru berlokasi di Jl. Jenderal Sudirman No. 464.",
  },
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-sumatera-barat",
    localPortalName: "Bapenda Provinsi Sumatera Barat",
    localPortalUrl: "https://bapenda.sumbarprov.go.id/",
    summary:
      "Wajib pajak kendaraan Sumatera Barat dapat mengakses informasi Samsat & PKB di Bapenda Sumbar selain aplikasi SIGNAL nasional.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-padang",
    localPortalName: "Disdukcapil Kota Padang (Sirancak)",
    localPortalUrl: "https://disdukcapil.padang.go.id/",
    summary:
      "Warga Kota Padang dapat mengajukan pencetakan e-KTP dan dokumen kependudukan lewat Sirancak Disdukcapil serta MPP Plaza Andalas.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Padang berlokasi di Lantai 4 Plaza Andalas.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-bandar-lampung",
    localPortalName: "Disdukcapil Kota Bandar Lampung",
    localPortalUrl: "https://disdukcapil.bandarlampungkota.go.id/",
    summary:
      "Warga Kota Bandar Lampung dapat mengurus KTP-el, KK, dan Akta melalui Disdukcapil Kota Bandar Lampung maupun Gedung Pelayanan Satu Atap Pemkot.",
  },

  // ================= NTB, KALIMANTAN, SULAWESI UTARA, PAPUA =================
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-mataram",
    localPortalName: "Portal Resmi Pemkot Mataram",
    localPortalUrl: "https://mataramkota.go.id/",
    summary:
      "Warga Kota Mataram mengurus KTP-el & layanan adminduk melalui Disdukcapil Kota Mataram atau Mal Pelayanan Publik (MPP) Mataram Mall.",
  },
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-kalimantan-selatan",
    localPortalName: "Bapenda Provinsi Kalimantan Selatan",
    localPortalUrl: "https://bapenda.kalselprov.go.id/",
    summary:
      "Wajib pajak kendaraan Kalimantan Selatan dapat cek informasi PKB & jadwal Samsat Keliling melalui portal Bapenda Kalsel selain SIGNAL.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-banjarmasin",
    localPortalName: "Disdukcapil Kota Banjarmasin",
    localPortalUrl: "https://disdukcapil.banjarmasinkota.go.id/",
    summary:
      "Warga Kota Banjarmasin mengajukan permohonan KTP-el & adminduk lewat portal Disdukcapil Kota Banjarmasin serta MPP Mitra Plaza.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Banjarmasin berlokasi di Mitra Plaza, Jl. Pangeran Antasari.",
  },
  {
    serviceSlug: "stnk-pajak",
    regionCode: "prov-kalimantan-barat",
    localPortalName: "Bapenda Provinsi Kalimantan Barat",
    localPortalUrl: "https://bapenda.kalbarprov.go.id/",
    summary:
      "Wajib pajak kendaraan Kalimantan Barat dapat memantau informasi Samsat & PKB di Bapenda Kalbar selain aplikasi SIGNAL nasional.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-pontianak",
    localPortalName: "Disdukcapil Kota Pontianak",
    localPortalUrl: "https://disdukcapil.pontianak.go.id/",
    summary:
      "Warga Kota Pontianak mengurus KTP-el, KK, dan Akta secara daring lewat layanan Disdukcapil Pontianak serta MPP Kapuas Indah.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Pontianak berada di Gedung Kapuas Indah, Jl. Kapten Marsan.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-manado",
    localPortalName: "Portal Resmi Pemkot Manado",
    localPortalUrl: "https://manadokota.go.id/",
    summary:
      "Warga Kota Manado dapat mengurus KTP-el dan dokumen kependudukan melalui Disdukcapil Kota Manado, loket Kecamatan, atau MPP Kota Manado.",
  },
  {
    serviceSlug: "ktp-elektronik",
    regionCode: "kota-jayapura",
    localPortalName: "Portal Resmi Pemkot Jayapura",
    localPortalUrl: "https://jayapurakota.go.id/",
    summary:
      "Warga Kota Jayapura dapat mengurus KTP-el, KK, dan Akta di Disdukcapil Kota Jayapura serta Mal Pelayanan Publik (MPP) Terminal Tipe A Entrop.",
    mppNote:
      "Mal Pelayanan Publik (MPP) Kota Jayapura berlokasi di Terminal Tipe A Entrop, Jayapura Selatan.",
  },
];
