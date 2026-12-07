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

const REGION_ALIASES: Array<{ pattern: RegExp; code: RegionCode }> = [
  { pattern: /\btebet\b/, code: "kec-tebet-jaksel" },
  { pattern: /\b(jakarta selatan|jaksel)\b/, code: "kota-jakarta-selatan" },
  { pattern: /\b(dki|jakarta|jkt)\b/, code: "dki-jakarta" },
  { pattern: /\bcoblong\b|\bdago\b/, code: "kec-coblong-bandung" },
  { pattern: /\bbandung\b|\bbdg\b/, code: "kota-bandung" },
  { pattern: /\bbekasi\b/, code: "kota-bekasi" },
  { pattern: /\b(jawa barat|jabar)\b/, code: "prov-jawa-barat" },
  { pattern: /\bserpong\b/, code: "kec-serpong-tangsel" },
  { pattern: /\b(tangerang selatan|tangsel)\b/, code: "kota-tangerang-selatan" },
  { pattern: /\bbanten\b/, code: "prov-banten" },
  { pattern: /\bsemarang tengah\b/, code: "kec-semarang-tengah" },
  { pattern: /\bsemarang\b|\bsmg\b/, code: "kota-semarang" },
  { pattern: /\b(jawa tengah|jateng)\b/, code: "prov-jawa-tengah" },
  { pattern: /\bkota (jogja|yogya|yogyakarta)\b/, code: "kota-yogyakarta" },
  { pattern: /\b(jogja|yogya|yogyakarta|diy)\b/, code: "di-yogyakarta" },
  { pattern: /\bgenteng\b|\bsiola\b/, code: "kec-genteng-surabaya" },
  { pattern: /\bsurabaya\b|\bsby\b/, code: "kota-surabaya" },
  { pattern: /\b(jawa timur|jatim)\b/, code: "prov-jawa-timur" },
  { pattern: /\bmedan\b/, code: "kota-medan" },
  { pattern: /\b(sumatera utara|sumut)\b/, code: "prov-sumatera-utara" },
  { pattern: /\bdenpasar\b/, code: "kota-denpasar" },
  { pattern: /\bbali\b/, code: "prov-bali" },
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
  // Coba cocokkan langsung dengan nama wilayah di Supabase (untuk daerah baru)
  const sorted = [...regions]
    .filter((r) => r.code !== "nasional")
    .sort((a, b) => b.name.length - a.name.length);
  for (const reg of sorted) {
    const label = normalize(reg.shortLabel.replace(/^kec\.\s*/i, ""));
    if (label.length >= 4 && normQuery.includes(label)) {
      return reg.code;
    }
  }
  return fallbackRegion;
}

function detectLifeEvent(
  normQuery: string,
  lifeEvents: LifeEventBundle[]
): LifeEventBundle | undefined {
  if (/\bdompet\b.*\b(hilang|ilang|kecopetan)\b|\b(hilang|ilang)\b.*\bdompet\b/.test(normQuery)) {
    return lifeEvents.find((e) => e.slug === "dompet-hilang");
  }
  if (/\b(baru|abis|habis|setelah)\s+(nikah|menikah)\b/.test(normQuery)) {
    return lifeEvents.find((e) => e.slug === "baru-menikah");
  }
  if (/\b(baru|abis|habis)\s+(punya anak|melahirkan|lahiran)\b/.test(normQuery)) {
    return lifeEvents.find((e) => e.slug === "baru-punya-anak");
  }
  if (/\b(baru|mulai)\s+kerja\b|\bfresh graduate\b|\bkerja pertama\b/.test(normQuery)) {
    return lifeEvents.find((e) => e.slug === "mulai-kerja-pertama");
  }
  return undefined;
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
      if (/\b(luar kua|rumah|gedung|hotel|sabtu|minggu|akhir pekan)\b/.test(normQuery))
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
  }

  return preset;
}

function scoreService(service: BureaucracyService, normQuery: string): number {
  let score = 0;
  const tokens = normQuery.split(" ").filter((t) => t.length >= 2);
  const shortNorm = normalize(service.shortName);
  const nameNorm = normalize(service.name);

  if (normQuery.includes(shortNorm)) score += 12;
  if (normQuery.includes(nameNorm)) score += 15;

  for (const kw of service.keywords) {
    const kwNorm = normalize(kw);
    if (!kwNorm) continue;
    if (normQuery.includes(kwNorm)) {
      score += kwNorm.includes(" ") ? 9 : 6;
    } else if (tokens.includes(kwNorm)) {
      score += 5;
    }
  }

  // Disambiguasi khusus BPJS Kesehatan vs BPJS Ketenagakerjaan (JHT)
  if (
    service.slug === "bpjs-ketenagakerjaan-jht" &&
    /\b(jht|jmo|lapak asik|ketenagakerjaan|bpjstk|paklaring|cair)\b/.test(normQuery)
  ) {
    score += 14;
  }
  if (
    service.slug === "bpjs-kesehatan" &&
    /\b(faskes|jkn|pandawa|kesehatan|berobat|kelas [123])\b/.test(normQuery)
  ) {
    score += 10;
  }

  return score;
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
      text: "Halo! Tulis saja dokumen atau situasi yang ingin Anda urus — misalnya \"KTP hilang di Bandung\", \"biaya perpanjang SIM C\", atau \"dompet hilang\".",
    };
  }

  // Sapaan singkat
  if (/^(halo|hai|hi|hello|pagi|siang|sore|malam|assalamualaikum|permisi)$/.test(normQuery)) {
    return {
      text: "Halo! Ada dokumen yang sedang ingin diurus? Anda bisa tanya syarat, alur online/datang langsung, estimasi tarif PNBP, atau aturan khusus di daerah Anda.",
      actions: [
        { label: "Lihat semua layanan", href: "/#daftar-layanan" },
        { label: "Paket Situasi Hidup", href: "/#situasi-hidup" },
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

  // 1. Cek kecocokan Life Event (situasi lintas dokumen)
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

  // 2. Cari layanan dokumen paling relevan
  const scored = catalog.services
    .map((service) => ({ service, score: scoreService(service, normQuery) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      text: "Saya belum menemukan layanan yang cocok dengan pertanyaan itu. Saat ini Urusin mencakup 13 panduan utama: e-KTP, KK, Akta Kelahiran, SIM, STNK/Pajak, Paspor, SKCK, BPJS Kesehatan, Klaim JHT, Nikah KUA, Balik Nama SHM, NPWP/Coretax, dan NIB UMKM.",
      actions: [
        { label: "Telusuri daftar layanan", href: "/#daftar-layanan" },
        { label: "Lihat Situasi Hidup", href: "/#situasi-hidup" },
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
    // Ringkasan seimbang: biaya + 3 syarat utama + kanal lokal (bila ada)
    bullets.push(`Tarif resmi: ${formatRupiah(officialTotal)} · Estimasi waktu: ${best.estimatedTime}`);
    const mandatory = resolved.requirements.filter((r) => !r.optional).slice(0, 3);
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

  // Tambahkan info lapisan wilayah bila ada override lokal yang cocok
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
  if (topLocalPortal?.override.localPortalUrl && topLocalPortal.override.localPortalName) {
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
