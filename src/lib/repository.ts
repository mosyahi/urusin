import { cacheLife, cacheTag } from "next/cache";
import { LIFE_EVENTS } from "@/data/life-events";
import { REGIONAL_OVERRIDES } from "@/data/regional-overrides";
import { REGIONS } from "@/data/regions";
import { SERVICES } from "@/data/services";
import { supabaseSelect } from "@/lib/supabase-rest";
import type {
  BureaucracyService,
  FeeItem,
  LifeEventBundle,
  LifeEventStep,
  OfficialSource,
  ProcessStep,
  RegionCode,
  RegionInfo,
  RegionalOverride,
  RequirementItem,
  WizardQuestion,
} from "@/types/bureaucracy";

export const CACHE_TAGS = {
  catalog: "urusin-catalog",
  services: "urusin-services",
  regions: "urusin-regions",
  overrides: "urusin-overrides",
  lifeEvents: "urusin-life-events",
} as const;

interface RegionRow {
  code: string;
  name: string;
  level: RegionInfo["level"];
  short_label: string;
  parent_code: string | null;
  note: string;
}

interface ServiceRow {
  slug: string;
  name: string;
  short_name: string;
  category: BureaucracyService["category"];
  agency: string;
  summary: string;
  keywords: string[];
  estimated_time: string;
  price_summary: string;
  is_free_base: boolean;
  last_verified: string;
  official_sources: OfficialSource[];
  questions: WizardQuestion[];
  requirements: RequirementItem[];
  steps: ProcessStep[];
  fees: FeeItem[];
  field_tips: string[];
}

interface OverrideRow {
  service_slug: string;
  region_code: string;
  local_portal_name: string | null;
  local_portal_url: string | null;
  summary: string;
  mpp_note: string | null;
  extra_requirements: RequirementItem[] | null;
  omit_requirement_ids: string[] | null;
  extra_steps: ProcessStep[] | null;
  extra_tips: string[] | null;
  extra_fee_note: string | null;
}

interface LifeEventRow {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  urgency_note: string;
  estimated_total_time: string;
  steps: LifeEventStep[];
}

function mapRegionRow(row: RegionRow): RegionInfo {
  return {
    code: row.code,
    name: row.name,
    level: row.level,
    shortLabel: row.short_label,
    parentCode: row.parent_code ?? null,
    note: row.note,
  };
}

const LEGACY_URL_UPGRADES: Record<string, string> = {
  "https://sake.ahu.go.id/": "https://kewarganegaraan.ahu.go.id/",
  "https://digitalkorlantas.id/": "https://digitalkorlantas.polri.go.id/",
  "https://skck.polri.go.id/": "https://polri.go.id/",
  "https://www.pajak.go.id/": "https://www.pajak.go.id/id",
  "https://oss.go.id/": "https://oss.go.id/id",
  "https://alpukat-dukcapil.jakarta.go.id/":
    "https://kependudukancapil.jakarta.go.id/",
  "https://klampid-dispendukcapil.surabaya.go.id/":
    "https://klampid-disdukcapil.surabaya.go.id/",
  "https://info.dipendajatim.go.id/": "https://bapenda.jatimprov.go.id/info/",
  "https://website.bapenda.jatengprov.go.id/":
    "https://bapenda.jatengprov.go.id/",
  "https://sibisa.pemkomedan.go.id/": "https://disdukcapil.medan.go.id/",
  "https://taringdukcapil.denpasarkota.go.id/": "https://denpasarkota.go.id/",
};

function upgradeUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  return LEGACY_URL_UPGRADES[url] ?? url;
}

function mapServiceRow(row: ServiceRow): BureaucracyService {
  return {
    slug: row.slug,
    name: row.name,
    shortName: row.short_name,
    category: row.category,
    agency: row.agency,
    summary: row.summary,
    keywords: row.keywords ?? [],
    estimatedTime: row.estimated_time,
    priceSummary: row.price_summary,
    isFreeBase: row.is_free_base,
    lastVerified: row.last_verified,
    officialSources: (row.official_sources ?? []).map((src) => ({
      ...src,
      url: upgradeUrl(src.url) ?? src.url,
    })),
    questions: row.questions ?? [],
    requirements: row.requirements ?? [],
    steps: (row.steps ?? []).map((step) => ({
      ...step,
      linkUrl: upgradeUrl(step.linkUrl),
    })),
    fees: row.fees ?? [],
    fieldTips: row.field_tips ?? [],
  };
}

function mapOverrideRow(row: OverrideRow): RegionalOverride {
  return {
    serviceSlug: row.service_slug,
    regionCode: row.region_code,
    localPortalName: row.local_portal_name ?? undefined,
    localPortalUrl: upgradeUrl(row.local_portal_url),
    summary: row.summary,
    mppNote: row.mpp_note ?? undefined,
    extraRequirements: row.extra_requirements?.length
      ? row.extra_requirements
      : undefined,
    omitRequirementIds: row.omit_requirement_ids?.length
      ? row.omit_requirement_ids
      : undefined,
    extraSteps: row.extra_steps?.length
      ? row.extra_steps.map((step) => ({
          ...step,
          linkUrl: upgradeUrl(step.linkUrl),
        }))
      : undefined,
    extraTips: row.extra_tips?.length ? row.extra_tips : undefined,
    extraFeeNote: row.extra_fee_note ?? undefined,
  };
}

function mapLifeEventRow(row: LifeEventRow): LifeEventBundle {
  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    summary: row.summary,
    urgencyNote: row.urgency_note,
    estimatedTotalTime: row.estimated_total_time,
    steps: row.steps ?? [],
  };
}

function mergeByKey<T>(
  baseItems: T[],
  remoteItems: T[] | null,
  getKey: (item: T) => string
): T[] {
  if (!remoteItems || remoteItems.length === 0) return baseItems;
  const byKey = new Map<string, T>();
  for (const item of baseItems) {
    byKey.set(getKey(item), item);
  }
  // Data dari Supabase selalu menjadi prioritas utama jika key sudah ada
  for (const item of remoteItems) {
    byKey.set(getKey(item), item);
  }
  return Array.from(byKey.values());
}

/**
 * Data Access Layer (Repository) berbasis Next.js 16 `"use cache"`.
 * - Jika env Supabase aktif: membaca dari PostgREST Supabase, di-cache berjam-jam,
 *   dan menggabungkan item statis baru yang belum di-seed tanpa menghilangkan update DB.
 * - Jika env Supabase belum diisi / paused: langsung menyajikan data statis lokal (0 latensi).
 */

export async function getAllServices(): Promise<BureaucracyService[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.catalog, CACHE_TAGS.services);

  const rows = await supabaseSelect<ServiceRow>(
    "services",
    "select=*&is_published=eq.true&order=sort_order.asc,slug.asc"
  );
  return mergeByKey(
    SERVICES,
    rows ? rows.map(mapServiceRow) : null,
    (item) => item.slug
  );
}

export async function getServiceBySlug(
  slug: string
): Promise<BureaucracyService | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.catalog, CACHE_TAGS.services, `service:${slug}`);

  const services = await getAllServices();
  return services.find((service) => service.slug === slug);
}

export async function getAllRegions(): Promise<RegionInfo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.catalog, CACHE_TAGS.regions);

  const rows = await supabaseSelect<RegionRow>(
    "regions",
    "select=code,name,level,short_label,parent_code,note&is_active=eq.true&order=sort_order.asc,name.asc"
  );
  return mergeByKey(
    REGIONS,
    rows ? rows.map(mapRegionRow) : null,
    (item) => item.code
  );
}

export async function getRegionByCode(code: RegionCode): Promise<RegionInfo> {
  const regions = await getAllRegions();
  return regions.find((region) => region.code === code) ?? regions[0];
}

export async function getAllRegionalOverrides(): Promise<RegionalOverride[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.catalog, CACHE_TAGS.overrides);

  const rows = await supabaseSelect<OverrideRow>(
    "service_regional_overrides",
    "select=*&is_published=eq.true"
  );
  return mergeByKey(
    REGIONAL_OVERRIDES,
    rows ? rows.map(mapOverrideRow) : null,
    (item) => `${item.serviceSlug}:${item.regionCode}`
  );
}

export async function getOverridesForService(
  serviceSlug: string
): Promise<RegionalOverride[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(
    CACHE_TAGS.catalog,
    CACHE_TAGS.overrides,
    `overrides:${serviceSlug}`
  );

  const allOverrides = await getAllRegionalOverrides();
  return allOverrides.filter((item) => item.serviceSlug === serviceSlug);
}

export async function getAllLifeEvents(): Promise<LifeEventBundle[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.catalog, CACHE_TAGS.lifeEvents);

  const rows = await supabaseSelect<LifeEventRow>(
    "life_events",
    "select=*&is_published=eq.true&order=sort_order.asc,slug.asc"
  );
  return mergeByKey(
    LIFE_EVENTS,
    rows ? rows.map(mapLifeEventRow) : null,
    (item) => item.slug
  );
}

export async function getLifeEventBySlug(
  slug: string
): Promise<LifeEventBundle | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.catalog, CACHE_TAGS.lifeEvents, `life-event:${slug}`);

  const bundles = await getAllLifeEvents();
  return bundles.find((bundle) => bundle.slug === slug);
}
