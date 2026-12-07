import type {
  BureaucracyService,
  ConditionMap,
  FeeItem,
  ProcessStep,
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

export interface ResolvedServiceView {
  requirements: RequirementItem[];
  steps: ProcessStep[];
  fees: FeeItem[];
  tips: string[];
}

/**
 * Menggabungkan aturan dasar Nasional + Regional Override (jika ada),
 * lalu memfilternya sesuai jawaban decision wizard user.
 */
export function resolveServiceForUser(
  service: BureaucracyService,
  answers: Record<string, string>,
  regionalOverride?: RegionalOverride
): ResolvedServiceView {
  const omittedIds = new Set(regionalOverride?.omitRequirementIds ?? []);

  const baseRequirements = service.requirements.filter(
    (item) => !omittedIds.has(item.id) && matchesCondition(answers, item.when)
  );
  const regionalRequirements = (regionalOverride?.extraRequirements ?? []).filter(
    (item) => matchesCondition(answers, item.when)
  );

  const baseSteps = service.steps.filter((step) =>
    matchesCondition(answers, step.when)
  );
  const regionalSteps = (regionalOverride?.extraSteps ?? []).filter((step) =>
    matchesCondition(answers, step.when)
  );

  const fees = service.fees.filter((fee) => matchesCondition(answers, fee.when));

  const tips = [
    ...(regionalOverride?.extraTips ?? []),
    ...service.fieldTips,
  ];

  return {
    requirements: [...baseRequirements, ...regionalRequirements],
    steps: [...regionalSteps, ...baseSteps],
    fees,
    tips,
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
  pajak: "Perpajakan",
  usaha: "Perizinan Usaha",
};

export const DOCUMENT_KIND_LABELS: Record<RequirementItem["kind"], string> = {
  asli: "Dokumen Asli",
  fotokopi: "Fotokopi",
  digital: "File / Aplikasi Digital",
  materai: "Materai",
  lainnya: "Pendukung Lainnya",
};
