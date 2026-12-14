import type {
  BureaucracyService,
  ConditionMap,
  FeeItem,
  ProcessStep,
  RegionCode,
  RegionInfo,
  RegionLevel,
  RegionalOverride,
  RequirementItem,
} from "@/types/bureaucracy";

export function matchesCondition(
  answers: Record<string, string>,
  condition?: ConditionMap
): boolean {
  if (!condition) return true;
  for (const [questionId, expected] of Object.entries(condition)) {
    const actual = answers[questionId];
    if (Array.isArray(expected)) {
      if (!expected.includes(actual)) return false;
    } else if (actual !== expected) {
      return false;
    }
  }
  return true;
}

export function getDefaultAnswers(
  service: BureaucracyService,
  preset?: Record<string, string>
): Record<string, string> {
  const answers: Record<string, string> = {};
  for (const question of service.questions) {
    const presetVal = preset?.[question.id];
    const isValidPreset =
      presetVal !== undefined &&
      question.options.some((opt) => opt.value === presetVal);
    answers[question.id] = isValidPreset ? presetVal : question.defaultValue;
  }
  return answers;
}

/**
 * Membangun rantai pewarisan wilayah dari paling umum ke paling spesifik.
 * Contoh: [Nasional, Jawa Barat, Kota Bandung, Kec. Coblong]
 */
export function getRegionChain(
  regions: RegionInfo[],
  selectedCode: RegionCode
): RegionInfo[] {
  const byCode = new Map(regions.map((r) => [r.code, r]));
  const nasional = byCode.get("nasional") ?? regions[0];
  const selected = byCode.get(selectedCode);

  if (!selected || selected.code === "nasional") {
    return nasional ? [nasional] : [];
  }

  const chain: RegionInfo[] = [];
  const visited = new Set<string>();
  let cursor: RegionInfo | undefined = selected;

  while (cursor && !visited.has(cursor.code)) {
    visited.add(cursor.code);
    chain.unshift(cursor);
    if (!cursor.parentCode) break;
    cursor = byCode.get(cursor.parentCode);
  }

  if (nasional && chain[0]?.code !== "nasional") {
    chain.unshift(nasional);
  }

  return chain;
}

/**
 * Mengambil seluruh override yang berlaku sepanjang rantai wilayah aktif
 * (diurutkan dari Provinsi -> Kota/Kab -> Kecamatan).
 */
export function resolveOverridesForChain(
  overrides: RegionalOverride[],
  regionChain: RegionInfo[]
): Array<{ region: RegionInfo; override: RegionalOverride }> {
  const byRegionCode = new Map(overrides.map((ov) => [ov.regionCode, ov]));
  const matched: Array<{ region: RegionInfo; override: RegionalOverride }> = [];

  for (const region of regionChain) {
    if (region.code === "nasional") continue;
    const ov = byRegionCode.get(region.code);
    if (ov) {
      matched.push({ region, override: ov });
    }
  }

  return matched;
}

export interface ResolvedServiceView {
  requirements: RequirementItem[];
  steps: ProcessStep[];
  fees: FeeItem[];
  tips: string[];
  feeNotes: Array<{ regionLabel: string; note: string }>;
}

/**
 * Menggabungkan aturan dasar Nasional + seluruh lapisan Regional Override
 * (Provinsi -> Kota/Kab -> Kecamatan), lalu memfilternya sesuai jawaban wizard.
 */
export function resolveServiceForUser(
  service: BureaucracyService,
  answers: Record<string, string>,
  activeOverrides: Array<{ region: RegionInfo; override: RegionalOverride }> = []
): ResolvedServiceView {
  const omittedIds = new Set<string>();
  const extraRequirements: RequirementItem[] = [];
  const extraSteps: ProcessStep[] = [];
  const extraTips: string[] = [];
  const feeNotes: Array<{ regionLabel: string; note: string }> = [];

  for (const { region, override } of activeOverrides) {
    for (const id of override.omitRequirementIds ?? []) {
      omittedIds.add(id);
    }
    for (const req of override.extraRequirements ?? []) {
      if (matchesCondition(answers, req.when)) {
        extraRequirements.push(req);
      }
    }
    for (const step of override.extraSteps ?? []) {
      if (matchesCondition(answers, step.when)) {
        extraSteps.push(step);
      }
    }
    for (const tip of override.extraTips ?? []) {
      extraTips.push(tip);
    }
    if (override.extraFeeNote) {
      feeNotes.push({
        regionLabel: region.shortLabel,
        note: override.extraFeeNote,
      });
    }
  }

  const baseRequirements = service.requirements.filter(
    (item) => !omittedIds.has(item.id) && matchesCondition(answers, item.when)
  );
  const baseSteps = service.steps.filter((step) =>
    matchesCondition(answers, step.when)
  );
  const fees = service.fees.filter((fee) => matchesCondition(answers, fee.when));

  return {
    requirements: [...baseRequirements, ...extraRequirements],
    steps: [...extraSteps, ...baseSteps],
    fees,
    tips: [...extraTips, ...service.fieldTips],
    feeNotes,
  };
}

export function formatRupiah(amount: number): string {
  if (amount === 0) return "Rp0 (Gratis)";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const CATEGORY_LABELS: Record<BureaucracyService["category"], string> = {
  kependudukan: "Kependudukan",
  kendaraan: "Kendaraan & Lalu Lintas",
  imigrasi: "Imigrasi",
  kepolisian: "Kepolisian",
  kesehatan: "Jaminan Kesehatan",
  ketenagakerjaan: "Ketenagakerjaan",
  pernikahan: "Pernikahan",
  pertanahan: "Pertanahan",
  pajak: "Perpajakan",
  usaha: "Perizinan Usaha",
  hukum: "Hukum & Legalisasi",
};

export const DOCUMENT_KIND_LABELS: Record<RequirementItem["kind"], string> = {
  asli: "Dokumen Asli",
  fotokopi: "Fotokopi",
  digital: "File / Aplikasi Digital",
  materai: "Materai",
  lainnya: "Pendukung Lainnya",
};

export const REGION_LEVEL_LABELS: Record<RegionLevel, string> = {
  nasional: "Nasional",
  provinsi: "Provinsi",
  kota: "Kota",
  kabupaten: "Kabupaten",
  kecamatan: "Kecamatan",
  kelurahan: "Kelurahan / Desa",
};
