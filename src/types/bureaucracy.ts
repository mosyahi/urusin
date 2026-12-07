export type ServiceCategory =
  | "kependudukan"
  | "kendaraan"
  | "imigrasi"
  | "kepolisian"
  | "kesehatan"
  | "pajak"
  | "usaha";

export type DocumentKind =
  | "asli"
  | "fotokopi"
  | "digital"
  | "materai"
  | "lainnya";

export type ProcessChannel = "online" | "offline";

/**
 * Kode wilayah terbuka (string) agar penambahan provinsi/kota/kabupaten baru
 * di Supabase langsung tampil tanpa perlu deploy ulang kode.
 */
export type RegionCode = string;

export interface RegionInfo {
  code: RegionCode;
  name: string;
  level: "nasional" | "provinsi" | "kota" | "kabupaten";
  shortLabel: string;
  note: string;
}

/**
 * Kondisi kecocokan terhadap jawaban decision wizard.
 * Contoh: { kondisi: ["hilang", "rusak"] } berarti aktif jika jawaban pertanyaan "kondisi"
 * bernilai "hilang" atau "rusak".
 */
export type ConditionMap = Record<string, string | string[]>;

export interface WizardOption {
  value: string;
  label: string;
  hint?: string;
}

export interface WizardQuestion {
  id: string;
  label: string;
  helper?: string;
  defaultValue: string;
  options: WizardOption[];
  showWhen?: ConditionMap;
}

export interface RequirementItem {
  id: string;
  title: string;
  detail?: string;
  kind: DocumentKind;
  optional?: boolean;
  /** Tautan ke layanan lain di Urusin jika berkas ini perlu diurus terlebih dahulu */
  sourceServiceSlug?: string;
  when?: ConditionMap;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  channel: ProcessChannel;
  linkLabel?: string;
  linkUrl?: string;
  tip?: string;
  when?: ConditionMap;
}

export interface FeeItem {
  id: string;
  label: string;
  amount: number;
  note?: string;
  /** true = PNBP / tarif resmi pemerintah, false = estimasi biaya pendukung (mis. tes kesehatan/materai) */
  isOfficialPnbp: boolean;
  /** Jika true, user bisa centang/hapus centang di kalkulator biaya */
  toggleable?: boolean;
  defaultSelected?: boolean;
  when?: ConditionMap;
}

export interface OfficialSource {
  label: string;
  url: string;
}

export interface BureaucracyService {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  agency: string;
  summary: string;
  keywords: string[];
  estimatedTime: string;
  /** Ringkasan cepat biaya dasar untuk kartu beranda (mis. "Gratis (Rp0)" atau "Mulai Rp75.000") */
  priceSummary: string;
  isFreeBase: boolean;
  lastVerified: string;
  officialSources: OfficialSource[];
  questions: WizardQuestion[];
  requirements: RequirementItem[];
  steps: ProcessStep[];
  fees: FeeItem[];
  fieldTips: string[];
}

/**
 * Model override daerah (siap dipetakan ke tabel `service_regional_overrides` di Supabase).
 * Hanya menyimpan perbedaan daerah terhadap standar nasional agar tidak terjadi duplikasi data.
 */
export interface RegionalOverride {
  serviceSlug: string;
  regionCode: RegionCode;
  localPortalName?: string;
  localPortalUrl?: string;
  summary: string;
  mppNote?: string;
  extraRequirements?: RequirementItem[];
  omitRequirementIds?: string[];
  extraSteps?: ProcessStep[];
  extraTips?: string[];
  extraFeeNote?: string;
}

export interface LifeEventStep {
  order: number;
  serviceSlug: string;
  title: string;
  reason: string;
  /** Saran jawaban awal saat membuka layanan terkait */
  suggestedPreset?: Record<string, string>;
  externalNote?: string;
}

export interface LifeEventBundle {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  urgencyNote: string;
  estimatedTotalTime: string;
  steps: LifeEventStep[];
}
