import {
  formatRupiah,
  getDefaultAnswers,
  getRegionChain,
  resolveOverridesForChain,
  resolveServiceForUser,
} from "@/lib/rules";
import type {
  BureaucracyService,
  LifeEventBundle,
  RegionCode,
  RegionInfo,
  RegionalOverride,
} from "@/types/bureaucracy";

export interface AssistantAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface AssistantReply {
  text: string;
  bullets?: string[];
  actions?: AssistantAction[];
  detectedRegion?: {
    code: RegionCode;
    label: string;
  };
}

interface CatalogContext {
  services: BureaucracyService[];
  regions: RegionInfo[];
  overrides: RegionalOverride[];
  lifeEvents: LifeEventBundle[];
}

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Kata sifat/kondisi umum yang TIDAK BOLEH memicu kecocokan layanan sendirian
 * (mencegah false positive seperti "atm hilang" -> e-KTP).
 */
const GENERIC_MODIFIERS = new Set([
  "hilang",
  "ilang",
  "rusak",
  "baru",
  "perpanjang",
  "pindah",
  "domisili",
  "bayi",
  "lahir",
  "bayi lahir",
  "bayi baru lahir",
  "menikah",
  "kerja",
  "fresh graduate",
  "resign",
  "phk",
  "waris",
  "online",
  "dukcapil",
  "polisi",
  "percepatan",
  "same day",
  "cetak mandiri",
  "mandiri",
  "kuliner",
  "toko online",
  "lamar kerja",
  "cpns",
  "bumn",
  "visa",
  "luar negeri",
  "umkm",
  "bekas",
  "anak",
  "beasiswa",
  "melamar kerja",
]);

const REGION_ALIASES: Array<{ pattern: RegExp; code: RegionCode }> = [
  { pattern: /\btebet\b/, code: "kec-tebet-jaksel" },
  { pattern: /\b(jakarta selatan|jaksel)\b/, code: "kota-jakarta-selatan" },
  { pattern: /\bkemayoran\b/, code: "kec-kemayoran-jakpus" },
  { pattern: /\b(jakarta pusat|jakpus)\b/, code: "kota-jakarta-pusat" },
  { pattern: /\b(dki|jakarta|jkt)\b/, code: "dki-jakarta" },
  { pattern: /\bcoblong\b|\bdago\b/, code: "kec-coblong-bandung" },
  { pattern: /\bbandung\b|\bbdg\b/, code: "kota-bandung" },
  { pattern: /\b(kabupaten bekasi|kab bekasi|cikarang)\b/, code: "kab-bekasi" },
  { pattern: /\bbekasi\b/, code: "kota-bekasi" },
  { pattern: /\bbeji\b|\bkukusan\b|\bpondok cina\b/, code: "kec-beji-depok" },
  { pattern: /\bdepok\b/, code: "kota-depok" },
  { pattern: /\bbogor\b/, code: "kota-bogor" },
  { pattern: /\b(jawa barat|jabar)\b/, code: "prov-jawa-barat" },
  { pattern: /\bserpong\b/, code: "kec-serpong-tangsel" },
  { pattern: /\b(tangerang selatan|tangsel)\b/, code: "kota-tangerang-selatan" },
  { pattern: /\btangerang\b/, code: "kota-tangerang" },
  { pattern: /\bbanten\b/, code: "prov-banten" },
  { pattern: /\bsemarang tengah\b/, code: "kec-semarang-tengah" },
  { pattern: /\bsemarang\b|\bsmg\b/, code: "kota-semarang" },
  { pattern: /\b(solo|surakarta)\b/, code: "kota-surakarta" },
  { pattern: /\b(jawa tengah|jateng)\b/, code: "prov-jawa-tengah" },
  { pattern: /\bkota (jogja|yogya|yogyakarta)\b/, code: "kota-yogyakarta" },
  { pattern: /\b(jogja|yogya|yogyakarta|diy)\b/, code: "di-yogyakarta" },
  { pattern: /\bgenteng\b|\bsiola\b/, code: "kec-genteng-surabaya" },
  { pattern: /\bsurabaya\b|\bsby\b/, code: "kota-surabaya" },
  { pattern: /\bmalang\b/, code: "kota-malang" },
  { pattern: /\b(jawa timur|jatim)\b/, code: "prov-jawa-timur" },
  { pattern: /\bmedan\b/, code: "kota-medan" },
  { pattern: /\b(sumatera utara|sumut)\b/, code: "prov-sumatera-utara" },
  { pattern: /\bpalembang\b/, code: "kota-palembang" },
  { pattern: /\b(sumatera selatan|sumsel)\b/, code: "prov-sumatera-selatan" },
  { pattern: /\bpekanbaru\b/, code: "kota-pekanbaru" },
  { pattern: /\briau\b/, code: "prov-riau" },
  { pattern: /\bpadang\b/, code: "kota-padang" },
  { pattern: /\b(sumatera barat|sumbar)\b/, code: "prov-sumatera-barat" },
  { pattern: /\bbandar lampung\b/, code: "kota-bandar-lampung" },
  { pattern: /\blampung\b/, code: "prov-lampung" },
  { pattern: /\bdenpasar\b/, code: "kota-denpasar" },
  { pattern: /\bbali\b/, code: "prov-bali" },
  { pattern: /\b(mataram|lombok)\b/, code: "kota-mataram" },
  { pattern: /\b(ntb|nusa tenggara barat)\b/, code: "prov-ntb" },
  { pattern: /\bbalikpapan\b/, code: "kota-balikpapan" },
  { pattern: /\b(kalimantan timur|kaltim)\b/, code: "prov-kalimantan-timur" },
  { pattern: /\bbanjarmasin\b/, code: "kota-banjarmasin" },
  { pattern: /\b(kalimantan selatan|kalsel)\b/, code: "prov-kalimantan-selatan" },
  { pattern: /\bpontianak\b/, code: "kota-pontianak" },
  { pattern: /\b(kalimantan barat|kalbar)\b/, code: "prov-kalimantan-barat" },
  { pattern: /\bmakassar\b/, code: "kota-makassar" },
  { pattern: /\b(sulawesi selatan|sulsel)\b/, code: "prov-sulawesi-selatan" },
  { pattern: /\bmanado\b/, code: "kota-manado" },
  { pattern: /\b(sulawesi utara|sulut)\b/, code: "prov-sulawesi-utara" },
  { pattern: /\bjayapura\b/, code: "kota-jayapura" },
  { pattern: /\bpapua\b/, code: "prov-papua" },
];

function detectRegion(
  normQuery: string,
  regions: RegionInfo[],
  fallbackRegion: RegionCode
): RegionCode {
  const validCodes = new Set(regions.map((r) => r.code));
  for (const { pattern, code } of REGION_ALIASES) {
    if (pattern.test(normQuery) && validCodes.has(code)) {
      return code;
    }
  }
  const sorted = [...regions]
    .filter((r) => r.code !== "nasional")
    .sort((a, b) => b.name.length - a.name.length);
  for (const reg of sorted) {
    const label = normalize(reg.shortLabel.replace(/^kec\.\s*/i, ""));
    if (label.length >= 4 && hasWholePhrase(normQuery, label)) {
      return reg.code;
    }
  }
  return fallbackRegion;
}

function detectLifeEvent(
  normQuery: string,
  lifeEvents: LifeEventBundle[]
): LifeEventBundle | undefined {
  if (
    /\bdompet\b.*\b(hilang|ilang|kecopetan|jatuh)\b|\b(hilang|ilang|kecopetan)\b.*\bdompet\b/.test(
      normQuery
    )
  ) {
    return lifeEvents.find((e) => e.slug === "dompet-hilang");
  }
  if (/\b(baru|abis|habis|setelah)\s+(nikah|menikah)\b/.test(normQuery)) {
    return lifeEvents.find((e) => e.slug === "baru-menikah");
  }
  if (
    /\b(baru|abis|habis)\s+(punya anak|melahirkan|lahiran)\b/.test(normQuery)
  ) {
    return lifeEvents.find((e) => e.slug === "baru-punya-anak");
  }
  if (
    /\b(baru|mulai)\s+kerja\b|\bfresh graduate\b|\bkerja pertama\b/.test(
      normQuery
    )
  ) {
    return lifeEvents.find((e) => e.slug === "mulai-kerja-pertama");
  }
  if (
    /\b(beli|abis beli|baru beli)\s+(motor|mobil|kendaraan)\s+(bekas|seken|second)\b/.test(
      normQuery
    )
  ) {
    return lifeEvents.find((e) => e.slug === "beli-kendaraan-bekas");
  }
  if (
    /\b(pindah kota|merantau|pindah provinsi)\b/.test(normQuery) &&
    !/\bskpwni\b/.test(normQuery)
  ) {
    return lifeEvents.find((e) => e.slug === "pindah-kota-merantau");
  }
  if (
    /\b(keluarga|orang tua|ayah|ibu|suami|istri)\s+meninggal\b/.test(
      normQuery
    ) &&
    !/\bakta kematian\b/.test(normQuery)
  ) {
    return lifeEvents.find((e) => e.slug === "keluarga-meninggal");
  }
  if (
    /\b(mulai|buka|mau buka|rintis)\s+(usaha|bisnis|umkm|warung|jualan|kuliner)\b/.test(
      normQuery
    )
  ) {
    return lifeEvents.find((e) => e.slug === "mulai-usaha-umkm");
  }
  if (
    /\b(persiapan|mau|berangkat)\s+(kuliah|kerja|studi)\s+(ke\s+)?luar negeri\b/.test(
      normQuery
    )
  ) {
    return lifeEvents.find((e) => e.slug === "persiapan-luar-negeri");
  }
  if (
    /\b(abis|habis|baru|kena)\s+(resign|phk|berhenti kerja)\b/.test(
      normQuery
    ) &&
    !/\b(jht|jmo|lapak asik)\b/.test(normQuery)
  ) {
    return lifeEvents.find((e) => e.slug === "resign-atau-phk");
  }
  return undefined;
}

/**
 * Penanganan cerdas untuk topik non-layanan inti yang sering ditanyakan warga
 * (ATM/bank, ijazah hilang, surat kehilangan barang/HP, atau pertanyaan BPJS ambigu).
 */
function handleSpecialCases(normQuery: string): AssistantReply | null {
  // 1. ATM / Kartu Debit / Kredit / Buku Tabungan / Rekening
  if (
    /\b(atm|kartu debit|kartu kredit|buku tabungan|rekening|mbanking|m banking|bca|bri|bni|mandiri)\b/.test(
      normQuery
    ) &&
    !/\b(bpjs|jht|autodebet)\b/.test(normQuery)
  ) {
    return {
      text: "Kartu ATM / rekening adalah layanan perbankan (bukan dokumen pemerintah), tetapi berikut langkah cepat dan dokumen negara yang biasanya diminta bank:",
      bullets: [
        "1. Segera blokir kartu lewat aplikasi mobile banking atau call center resmi bank Anda.",
        "2. Buat Surat Keterangan Kehilangan (SKTLK) di SPKT Polsek/Polres terdekat — proses gratis (Rp0), cukup bawa e-KTP atau KK.",
        "3. Datang ke cabang bank (atau mesin CS Digital bank) membawa e-KTP asli, Surat Kehilangan Polisi, dan buku tabungan (jika ada).",
        "Jika e-KTP atau SIM ikut hilang bersama dompet, urus e-KTP dulu karena bank wajib memverifikasi KTP aktif.",
      ],
      actions: [
        { label: "Dompet ikut hilang? Lihat urutan wajib", href: "/situasi/dompet-hilang" },
        { label: "Panduan e-KTP Hilang", href: "/layanan/ktp-elektronik#kondisi=hilang" },
      ],
    };
  }

  // 2. Ijazah Hilang / Rusak (bukan Apostille/legalisasi luar negeri)
  if (
    /\b(ijazah|ijasah)\b/.test(normQuery) &&
    !/\b(paspor|skck|ktp|kk|apostille|legalisasi|luar negeri|beasiswa)\b/.test(
      normQuery
    )
  ) {
    return {
      text: "Ijazah yang hilang atau rusak tidak dapat dicetak ulang sebagai ijazah asli, tetapi Anda bisa mengurus Surat Keterangan Pengganti Ijazah (SKPI) resmi sesuai Permendikbud No. 29/2014:",
      bullets: [
        "1. Buat Surat Keterangan Kehilangan di Polsek/Polres terdekat (gratis).",
        "2. Datang ke sekolah/kampus penerbit (atau Dinas Pendidikan setempat jika sekolah sudah tutup) membawa Surat Kehilangan, fotokopi ijazah/transkrip (bila ada), pasfoto 3x4, materai Rp10.000, serta surat pernyataan tanggung jawab mutlak.",
        "3. Umumnya diperlukan tanda tangan 2 saksi teman seangkatan (dilampiri fotokopi ijazah & KTP saksi) jika tidak ada arsip fotokopi.",
      ],
      actions: [
        { label: "Lihat semua layanan di Urusin", href: "/#daftar-layanan" },
      ],
    };
  }

  // 3. Surat Kehilangan Polisi umum / HP / barang hilang (tanpa sebut dokumen negara tertentu)
  if (
    /\b(surat kehilangan|sktlk|hp hilang|handphone hilang|motor hilang|barang hilang)\b/.test(
      normQuery
    ) &&
    !/\b(ktp|sim|stnk|paspor|kk|akta)\b/.test(normQuery)
  ) {
    return {
      text: "Cara membuat Surat Keterangan Tanda Lapor Kehilangan (SKTLK) di Kepolisian:",
      bullets: [
        "Datang langsung ke ruang SPKT Polsek atau Polres terdekat (tidak harus sesuai domisili KTP).",
        "Bawa e-KTP asli (atau fotokopi KK jika KTP ikut hilang) serta bukti kepemilikan barang (mis. dus/IMEI untuk HP, nomor rekening untuk kartu ATM).",
        "Biaya resmi: Gratis (Rp0). Proses di loket sekitar 10–15 menit.",
        "Tips: Sebutkan semua dokumen yang ikut hilang dalam 1 surat sekaligus agar tidak bolak-balik.",
      ],
      actions: [
        { label: "Panduan Dompet Hilang", href: "/situasi/dompet-hilang" },
      ],
    };
  }

  // 4. Pertanyaan "BPJS" yang masih ambigu (belum jelas Kesehatan atau Ketenagakerjaan/JHT)
  if (
    /\bbpjs\b/.test(normQuery) &&
    !/\b(kesehatan|jkn|faskes|pandawa|berobat|kelas|bayi|ketenagakerjaan|jht|jmo|lapak asik|bpjstk|paklaring|cair|resign|phk)\b/.test(
      normQuery
    )
  ) {
    return {
      text: "Anda ingin mengurus BPJS yang mana? Pilih salah satu di bawah ini:",
      bullets: [
        "BPJS Kesehatan (JKN): daftar mandiri, tambah bayi, pindah faskes, atau pindah segmen.",
        "BPJS Ketenagakerjaan (Klaim JHT): pencairan saldo JHT lewat JMO atau Lapak Asik.",
      ],
      actions: [
        { label: "BPJS Kesehatan (JKN)", href: "/layanan/bpjs-kesehatan" },
        { label: "Klaim JHT BPJS Ketenagakerjaan", href: "/layanan/bpjs-ketenagakerjaan-jht" },
      ],
    };
  }

  return null;
}

function inferPresetForService(
  service: BureaucracyService,
  normQuery: string
): Record<string, string> {
  const preset: Record<string, string> = {};

  switch (service.slug) {
    case "ktp-elektronik":
      if (/\b(hilang|ilang)\b/.test(normQuery)) preset.kondisi = "hilang";
      else if (/\b(rusak|patah|buram|mengelupas)\b/.test(normQuery))
        preset.kondisi = "rusak";
      else if (/\b(pindah|domisili)\b/.test(normQuery))
        preset.kondisi = "pindah";
      else if (/\b(ubah|ganti|status|kawin|menikah)\b/.test(normQuery))
        preset.kondisi = "ubah_data";
      else if (/\b(baru|17|rekam)\b/.test(normQuery)) preset.kondisi = "baru";
      break;

    case "kartu-keluarga":
      if (/\b(bayi|lahir|anak)\b/.test(normQuery))
        preset.kondisi = "tambah_bayi";
      else if (/\b(pisah|menikah|nikah)\b/.test(normQuery))
        preset.kondisi = "pisah_menikah";
      else if (/\b(hilang|ilang|rusak)\b/.test(normQuery))
        preset.kondisi = "hilang_rusak";
      else if (/\b(ubah|ganti|meninggal)\b/.test(normQuery))
        preset.kondisi = "ubah_data";
      break;

    case "sim":
      if (/\b(hilang|ilang|rusak)\b/.test(normQuery))
        preset.kondisi = "hilang_rusak";
      else if (/\b(baru|bikin|buat|telat|mati)\b/.test(normQuery))
        preset.kondisi = "baru";
      else if (/\bperpanjang\b/.test(normQuery)) preset.kondisi = "perpanjang";
      if (/\b(sim a|mobil)\b/.test(normQuery)) preset.golongan = "sim_a";
      else if (/\b(sim c|motor)\b/.test(normQuery)) preset.golongan = "sim_c";
      break;

    case "stnk-pajak":
      if (/\b(hilang|ilang)\b/.test(normQuery)) preset.kondisi = "hilang";
      else if (/\b(5 tahun|lima tahun|ganti plat|kaleng)\b/.test(normQuery))
        preset.kondisi = "lima_tahunan";
      else preset.kondisi = "tahunan";
      if (/\bmobil\b/.test(normQuery)) preset.kendaraan = "mobil";
      else if (/\bmotor\b/.test(normQuery)) preset.kendaraan = "motor";
      break;

    case "paspor":
      if (/\b(hilang|ilang)\b/.test(normQuery)) preset.kondisi = "hilang";
      else if (/\brusak\b/.test(normQuery)) preset.kondisi = "rusak";
      else if (/\b(perpanjang|ganti|habis|penuh)\b/.test(normQuery))
        preset.kondisi = "penggantian";
      else if (/\b(baru|bikin|buat)\b/.test(normQuery)) preset.kondisi = "baru";
      if (/\b(biasa|non elektronik)\b/.test(normQuery)) {
        preset.jenis = /\b5\s*tahun\b/.test(normQuery) ? "biasa_5" : "biasa_10";
      } else if (/\b5\s*tahun\b/.test(normQuery)) {
        preset.jenis = "epaspor_5";
      }
      break;

    case "skck":
      if (/\bperpanjang\b/.test(normQuery)) preset.kondisi = "perpanjang";
      if (/\b(cpns|pppk|bumn)\b/.test(normQuery)) preset.keperluan = "cpns_bumn";
      else if (/\b(luar negeri|visa|beasiswa)\b/.test(normQuery))
        preset.keperluan = "luar_negeri";
      break;

    case "bpjs-kesehatan":
      if (/\b(bayi|lahir|anak)\b/.test(normQuery)) preset.kondisi = "tambah_bayi";
      else if (/\b(faskes|puskesmas|klinik)\b/.test(normQuery))
        preset.kondisi = "pindah_faskes";
      else if (/\b(resign|phk|segmen|kantor)\b/.test(normQuery))
        preset.kondisi = "pindah_segmen";
      if (/\bkelas 1\b/.test(normQuery)) preset.kelas = "kelas_1";
      else if (/\bkelas 2\b/.test(normQuery)) preset.kelas = "kelas_2";
      else if (/\bkelas 3\b/.test(normQuery)) preset.kelas = "kelas_3";
      break;

    case "akta-kelahiran":
      if (/\b(hilang|ilang|rusak)\b/.test(normQuery))
        preset.kondisi = "hilang_rusak";
      else if (/\b(terlambat|telat|dewasa|60)\b/.test(normQuery))
        preset.kondisi = "terlambat";
      break;

    case "npwp-coretax":
      if (/\b(non efektif|ne|tidak kerja)\b/.test(normQuery))
        preset.kondisi = "non_efektif";
      else if (/\b(lama|aktivasi|lupa|coretax)\b/.test(normQuery))
        preset.kondisi = "aktivasi_coretax";
      break;

    case "nib-oss":
      if (/\b(cv|pt|badan usaha)\b/.test(normQuery))
        preset.skala = "badan_usaha";
      break;

    case "nikah-kua":
      if (
        /\b(luar kua|rumah|gedung|hotel|sabtu|minggu|akhir pekan)\b/.test(
          normQuery
        )
      )
        preset.lokasi = "luar_kua";
      if (/\b(numpang|beda kecamatan|beda domisili)\b/.test(normQuery))
        preset.domisili = "numpang";
      break;

    case "bpjs-ketenagakerjaan-jht":
      if (/\b(di atas 10|lebih dari 10|lapak asik)\b/.test(normQuery))
        preset.saldo = "atas_10jt";
      if (/\b(10%|sebagian|masih kerja)\b/.test(normQuery))
        preset.jenis_klaim = "sebagian_10";
      break;

    case "balik-nama-sertifikat-tanah":
      if (/\bwaris\b/.test(normQuery)) preset.alasan = "waris";
      break;

    case "cara-menjadi-wni":
      if (/\b(timnas|atlet|berjasa|pasal 20)\b/.test(normQuery))
        preset.jalur = "berjasa_timnas";
      else if (/\b(nikah|menikah|kawin|pasangan|pasal 19)\b/.test(normQuery))
        preset.jalur = "perkawinan";
      else if (/\b(anak|ganda|affidavit|pasal 6)\b/.test(normQuery))
        preset.jalur = "anak_ganda";
      break;

    case "surat-pindah-skpwni":
      if (/\b(dalam kota|satu kota|antar kecamatan)\b/.test(normQuery))
        preset.cakupan = "dalam_kota";
      if (/\b(semua|seluruh|sekeluarga)\b/.test(normQuery))
        preset.anggota = "semua";
      break;

    case "kartu-identitas-anak-kia":
      if (/\b(hilang|ilang|rusak)\b/.test(normQuery))
        preset.usia = "hilang_rusak";
      else if (/\b(sd|smp|sma|foto|5 tahun|6 tahun|7 tahun|sekolah)\b/.test(normQuery))
        preset.usia = "sekolah";
      break;

    case "akta-kematian":
      if (/\b(hilang|ilang|rusak)\b/.test(normQuery))
        preset.kondisi = "hilang_rusak";
      break;

    case "akta-perkawinan-perceraian":
      if (/\b(cerai|perceraian)\b/.test(normQuery)) preset.jenis = "perceraian";
      break;

    case "balik-nama-kendaraan":
      if (/\bmobil\b/.test(normQuery)) preset.jenis = "mobil";
      else if (/\bmotor\b/.test(normQuery)) preset.jenis = "motor";
      if (/\b(mutasi|cabut berkas|beda kota|beda provinsi|luar daerah)\b/.test(normQuery))
        preset.wilayah = "mutasi";
      break;

    case "kartu-kuning-ak1":
      if (/\b(perpanjang|lapor|6 bulan)\b/.test(normQuery))
        preset.kondisi = "lapor";
      break;

    case "lapor-spt-tahunan":
      if (/\b(umkm|usaha|pedagang|freelance|omzet)\b/.test(normQuery))
        preset.profesi = "umkm";
      else if (/\b(nihil|belum kerja|tidak kerja|pengangguran)\b/.test(normQuery))
        preset.profesi = "nihil";
      break;

    case "sertifikat-halal-sehati":
      if (/\b(reguler|daging|bakso|rendang|lph|menengah)\b/.test(normQuery))
        preset.jalur = "reguler";
      break;

    case "apostille-dokumen":
      if (/\b(akta|nikah|skck|lahir)\b/.test(normQuery)) preset.dokumen = "sipil";
      else if (/\b(notaris|perusahaan|kuasa)\b/.test(normQuery))
        preset.dokumen = "notaris";
      if (/\b(terjemah|terjemahan|sworn|tersumpah)\b/.test(normQuery))
        preset.terjemahan = "plus_terjemahan";
      break;

    case "pecah-sertifikat-tanah":
      if (/\bwaris\b/.test(normQuery)) preset.alasan = "waris";
      break;
  }

  return preset;
}

function hasWholePhrase(haystack: string, needle: string): boolean {
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`).test(haystack);
}

function scoreService(service: BureaucracyService, normQuery: string): number {
  let subjectScore = 0;
  let modifierBonus = 0;

  const shortNorm = normalize(service.shortName);
  const nameNorm = normalize(service.name);

  if (hasWholePhrase(normQuery, shortNorm)) subjectScore += 14;
  if (hasWholePhrase(normQuery, nameNorm)) subjectScore += 18;

  for (const kw of service.keywords) {
    const kwNorm = normalize(kw);
    if (!kwNorm) continue;
    const matched = hasWholePhrase(normQuery, kwNorm);
    if (!matched) continue;

    if (GENERIC_MODIFIERS.has(kwNorm)) {
      modifierBonus += 2;
    } else {
      subjectScore += kwNorm.includes(" ") ? 12 : 8;
    }
  }

  // Disambiguasi khusus BPJS Kesehatan vs Ketenagakerjaan
  if (
    service.slug === "bpjs-ketenagakerjaan-jht" &&
    /\b(jht|jmo|lapak asik|ketenagakerjaan|bpjstk|paklaring|cair)\b/.test(
      normQuery
    )
  ) {
    subjectScore += 16;
  }
  if (
    service.slug === "bpjs-kesehatan" &&
    /\b(faskes|jkn|pandawa|kesehatan|berobat|kelas [123])\b/.test(normQuery)
  ) {
    subjectScore += 12;
  }

  // Disambiguasi Balik Nama Kendaraan vs Balik Nama Tanah vs Pecah Sertifikat
  if (
    service.slug === "balik-nama-kendaraan" &&
    /\b(motor|mobil|kendaraan|stnk|bpkb|bbnkb|samsat|mutasi)\b/.test(normQuery) &&
    /\b(balik nama|mutasi|cabut berkas|bbnkb)\b/.test(normQuery)
  ) {
    subjectScore += 20;
  }
  if (
    service.slug === "balik-nama-sertifikat-tanah" &&
    /\b(tanah|rumah|shm|shgb|bpn|ppat|ajb|sertifikat)\b/.test(normQuery) &&
    !/\b(pecah|pemecahan|pemisahan)\b/.test(normQuery)
  ) {
    subjectScore += 16;
  }
  if (
    service.slug === "pecah-sertifikat-tanah" &&
    /\b(pecah|pemecahan|pemisahan|kavling)\b/.test(normQuery) &&
    /\b(sertifikat|tanah|shm|bpn)\b/.test(normQuery)
  ) {
    subjectScore += 22;
  }

  // Disambiguasi Lapor SPT vs NPWP
  if (
    service.slug === "lapor-spt-tahunan" &&
    /\b(spt|1721|efiling|lapor pajak|lapor tahunan)\b/.test(normQuery)
  ) {
    subjectScore += 18;
  }

  // Disambiguasi Surat Pindah SKPWNI vs e-KTP
  if (
    service.slug === "surat-pindah-skpwni" &&
    /\b(skpwni|surat pindah|pindah domisili|pindah alamat|cabut berkas)\b/.test(
      normQuery
    ) &&
    !/\b(stnk|bpkb|motor|mobil|kendaraan)\b/.test(normQuery)
  ) {
    subjectScore += 16;
  }

  // Disambiguasi Sertifikat Halal & Apostille
  if (
    service.slug === "sertifikat-halal-sehati" &&
    /\b(halal|sihalal|sehati|bpjph|pirt|spp-irt)\b/.test(normQuery)
  ) {
    subjectScore += 18;
  }
  if (
    service.slug === "apostille-dokumen" &&
    /\b(apostille|legalisasi)\b/.test(normQuery)
  ) {
    subjectScore += 20;
  }

  // Wajib ada minimal 1 kecocokan subjek dokumen/layanan agar kata umum seperti "hilang" tidak false-positive!
  if (subjectScore === 0) return 0;
  return subjectScore + modifierBonus;
}

function buildPresetHref(
  slug: string,
  preset: Record<string, string>
): string {
  const entries = Object.entries(preset);
  if (entries.length === 0) return `/layanan/${slug}`;
  return `/layanan/${slug}#${new URLSearchParams(preset).toString()}`;
}

export function answerBureaucracyQuestion(
  rawQuery: string,
  currentRegion: RegionCode,
  catalog: CatalogContext
): AssistantReply {
  const normQuery = normalize(rawQuery);

  if (!normQuery || normQuery.length < 2) {
    return {
      text: 'Halo! Saya Udin AI. Tulis dokumen atau situasi yang ingin Anda urus — misalnya "biaya balik nama motor bekas", "SKPWNI di Depok", "sertifikat halal gratis", atau "dompet hilang".',
    };
  }

  if (
    /^(halo|hai|hi|hello|pagi|siang|sore|malam|assalamualaikum|permisi|tes|test|udin|hai udin|halo udin)$/.test(
      normQuery
    )
  ) {
    return {
      text: "Halo! Saya Udin AI, asisten birokrasi Urusin. Ada dokumen yang sedang ingin diurus? Anda bisa tanya syarat, alur online/datang langsung, estimasi tarif PNBP, atau aturan khusus di daerah Anda.",
      actions: [
        {
          label: `Lihat ${catalog.services.length} layanan`,
          href: "/#daftar-layanan",
        },
        {
          label: `${catalog.lifeEvents.length} Paket Situasi Hidup`,
          href: "/#situasi-hidup",
        },
      ],
    };
  }

  const targetRegionCode = detectRegion(
    normQuery,
    catalog.regions,
    currentRegion
  );
  const regionChain = getRegionChain(catalog.regions, targetRegionCode);
  const activeRegion = regionChain[regionChain.length - 1];
  const detectedRegion =
    targetRegionCode !== "nasional" && activeRegion
      ? { code: activeRegion.code, label: activeRegion.shortLabel }
      : undefined;

  // 1. Cek kecocokan Life Event
  const matchedEvent = detectLifeEvent(normQuery, catalog.lifeEvents);
  if (matchedEvent) {
    return {
      text: `Untuk situasi "${matchedEvent.title}", sebaiknya urus secara berurutan agar tidak ditolak karena syarat belum siap (${matchedEvent.estimatedTotalTime}):`,
      bullets: [
        ...matchedEvent.steps.map(
          (s) => `Tahap ${s.order}: ${s.title} — ${s.reason}`
        ),
        `Catatan penting: ${matchedEvent.urgencyNote}`,
      ],
      actions: [
        {
          label: `Buka panduan ${matchedEvent.title}`,
          href: `/situasi/${matchedEvent.slug}`,
        },
      ],
      detectedRegion,
    };
  }

  // 2. Cek kasus spesial (ATM hilang, ijazah hilang, surat kehilangan umum, BPJS ambigu)
  const specialReply = handleSpecialCases(normQuery);
  if (specialReply) {
    return { ...specialReply, detectedRegion };
  }

  // 3. Cari layanan dokumen yang benar-benar cocok secara subjek
  const scored = catalog.services
    .map((service) => ({ service, score: scoreService(service, normQuery) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      text: `Udin AI belum menemukan topik itu di ${catalog.services.length} panduan Urusin (atau kata kuncinya belum spesifik). Coba sebutkan dokumen seperti e-KTP, KK, SKPWNI, KIA, Akta Kelahiran/Kematian, SIM, STNK, Balik Nama Kendaraan, Paspor, SKCK, BPJS, Klaim JHT, Kartu Kuning AK1, NPWP, Lapor SPT, NIB, Sertifikat Halal, Apostille, atau Pecah/Balik Nama SHM.`,
      actions: [
        {
          label: `Telusuri ${catalog.services.length} panduan`,
          href: "/#daftar-layanan",
        },
        {
          label: `Lihat ${catalog.lifeEvents.length} Situasi Hidup`,
          href: "/#situasi-hidup",
        },
      ],
    };
  }

  const best = scored[0].service;
  const preset = inferPresetForService(best, normQuery);
  const answers = getDefaultAnswers(best, preset);
  const serviceOverrides = catalog.overrides.filter(
    (ov) => ov.serviceSlug === best.slug
  );
  const matchedOverrides = resolveOverridesForChain(
    serviceOverrides,
    regionChain
  );
  const resolved = resolveServiceForUser(best, answers, matchedOverrides);

  const askFee = /\b(biaya|tarif|harga|berapa|bayar|gratis|pnbp|denda)\b/.test(
    normQuery
  );
  const askDocs = /\b(syarat|berkas|dokumen|bawa|persyaratan|checklist)\b/.test(
    normQuery
  );
  const askSteps = /\b(cara|alur|langkah|online|dimana|di mana|aplikasi|portal)\b/.test(
    normQuery
  );

  const officialTotal = resolved.fees
    .filter((f) => f.isOfficialPnbp && (!f.toggleable || f.defaultSelected))
    .reduce((sum, f) => sum + f.amount, 0);

  const bullets: string[] = [];

  if (askFee) {
    for (const fee of resolved.fees) {
      bullets.push(
        `${fee.label}: ${formatRupiah(fee.amount)}${fee.isOfficialPnbp ? " (Resmi)" : " (Estimasi opsional)"}`
      );
    }
    for (const note of resolved.feeNotes) {
      bullets.push(`Catatan ${note.regionLabel}: ${note.note}`);
    }
  } else if (askDocs) {
    for (const req of resolved.requirements.slice(0, 6)) {
      bullets.push(`${req.title}${req.optional ? " (opsional)" : ""}`);
    }
  } else if (askSteps) {
    for (const [idx, step] of resolved.steps.slice(0, 4).entries()) {
      bullets.push(
        `${idx + 1}. [${step.channel === "online" ? "Online" : "Offline"}] ${step.title}`
      );
    }
  } else {
    bullets.push(
      `Tarif resmi: ${formatRupiah(officialTotal)} · Estimasi waktu: ${best.estimatedTime}`
    );
    const mandatory = resolved.requirements
      .filter((r) => !r.optional)
      .slice(0, 3);
    if (mandatory.length > 0) {
      bullets.push(
        `Berkas utama: ${mandatory.map((m) => m.title).join("; ")}`
      );
    }
    if (resolved.steps[0]) {
      bullets.push(
        `Langkah awal (${resolved.steps[0].channel === "online" ? "Online" : "Datang langsung"}): ${resolved.steps[0].title}`
      );
    }
  }

  for (const { region, override } of matchedOverrides) {
    if (override.localPortalName) {
      bullets.push(
        `Kanal ${region.shortLabel}: ${override.localPortalName} — ${override.summary}`
      );
    } else {
      bullets.push(`Info ${region.shortLabel}: ${override.summary}`);
    }
  }

  const actions: AssistantAction[] = [
    {
      label: `Buka checklist ${best.shortName}`,
      href: buildPresetHref(best.slug, preset),
    },
  ];

  const topLocalPortal = [...matchedOverrides]
    .reverse()
    .find((m) => m.override.localPortalUrl && m.override.localPortalName);
  if (
    topLocalPortal?.override.localPortalUrl &&
    topLocalPortal.override.localPortalName
  ) {
    actions.push({
      label: topLocalPortal.override.localPortalName,
      href: topLocalPortal.override.localPortalUrl,
      external: true,
    });
  }

  const regionText =
    regionChain.length > 1
      ? ` (${regionChain.map((r) => r.shortLabel).join(" › ")})`
      : "";

  const heading = askFee
    ? `Estimasi biaya resmi untuk ${best.name}${regionText}:`
    : askDocs
      ? `Syarat berkas untuk ${best.name}${regionText}:`
      : askSteps
        ? `Alur pengurusan ${best.name}${regionText}:`
        : `Ringkasan panduan ${best.name}${regionText}:`;

  return {
    text: heading,
    bullets: bullets.slice(0, 6),
    actions,
    detectedRegion,
  };
}
