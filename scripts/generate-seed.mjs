import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { LIFE_EVENTS } from "../src/data/life-events.ts";
import { REGIONAL_OVERRIDES } from "../src/data/regional-overrides.ts";
import { REGIONS } from "../src/data/regions.ts";
import { SERVICES } from "../src/data/services.ts";

function sqlStr(value) {
  if (value === null || value === undefined) return "null";
  return `'${String(value).replace(/'/g, "''")}'`;
}

function sqlTextArray(arr) {
  if (!arr || arr.length === 0) return "'{}'::text[]";
  return `array[${arr.map((item) => sqlStr(item)).join(", ")}]::text[]`;
}

function sqlJsonb(value) {
  return `${sqlStr(JSON.stringify(value ?? []))}::jsonb`;
}

const lines = [
  "-- Urusin — Seed Awal Supabase",
  "-- Dihasilkan otomatis dari src/data/ lewat: node scripts/generate-seed.mjs",
  "-- Aman dijalankan berulang (menggunakan ON CONFLICT DO UPDATE).",
  "",
  "begin;",
  "",
  "-- 1. Regions",
];

REGIONS.forEach((region, index) => {
  lines.push(
    `insert into public.regions (code, name, level, short_label, parent_code, note, sort_order, is_active)` +
      `\nvalues (${sqlStr(region.code)}, ${sqlStr(region.name)}, ${sqlStr(region.level)}, ${sqlStr(region.shortLabel)}, ${sqlStr(region.parentCode ?? null)}, ${sqlStr(region.note)}, ${(index + 1) * 10}, true)` +
      `\non conflict (code) do update set name = excluded.name, level = excluded.level, short_label = excluded.short_label, parent_code = excluded.parent_code, note = excluded.note, sort_order = excluded.sort_order, is_active = true;`
  );
});

lines.push("", "-- 2. Services (Standar Nasional)");

SERVICES.forEach((svc, index) => {
  lines.push(
    `insert into public.services (` +
      `slug, name, short_name, category, agency, summary, keywords, estimated_time, price_summary, is_free_base, last_verified, official_sources, questions, requirements, steps, fees, field_tips, sort_order, is_published` +
      `)\nvalues (` +
      [
        sqlStr(svc.slug),
        sqlStr(svc.name),
        sqlStr(svc.shortName),
        sqlStr(svc.category),
        sqlStr(svc.agency),
        sqlStr(svc.summary),
        sqlTextArray(svc.keywords),
        sqlStr(svc.estimatedTime),
        sqlStr(svc.priceSummary),
        svc.isFreeBase ? "true" : "false",
        sqlStr(svc.lastVerified),
        sqlJsonb(svc.officialSources),
        sqlJsonb(svc.questions),
        sqlJsonb(svc.requirements),
        sqlJsonb(svc.steps),
        sqlJsonb(svc.fees),
        sqlTextArray(svc.fieldTips),
        String((index + 1) * 10),
        "true",
      ].join(", ") +
      `)\non conflict (slug) do update set ` +
      `name = excluded.name, short_name = excluded.short_name, category = excluded.category, agency = excluded.agency, summary = excluded.summary, keywords = excluded.keywords, estimated_time = excluded.estimated_time, price_summary = excluded.price_summary, is_free_base = excluded.is_free_base, last_verified = excluded.last_verified, official_sources = excluded.official_sources, questions = excluded.questions, requirements = excluded.requirements, steps = excluded.steps, fees = excluded.fees, field_tips = excluded.field_tips, sort_order = excluded.sort_order, is_published = true;`
  );
});

lines.push("", "-- 3. Service Regional Overrides");

REGIONAL_OVERRIDES.forEach((ov) => {
  lines.push(
    `insert into public.service_regional_overrides (` +
      `service_slug, region_code, local_portal_name, local_portal_url, summary, mpp_note, extra_requirements, omit_requirement_ids, extra_steps, extra_tips, extra_fee_note, is_published` +
      `)\nvalues (` +
      [
        sqlStr(ov.serviceSlug),
        sqlStr(ov.regionCode),
        sqlStr(ov.localPortalName ?? null),
        sqlStr(ov.localPortalUrl ?? null),
        sqlStr(ov.summary),
        sqlStr(ov.mppNote ?? null),
        sqlJsonb(ov.extraRequirements ?? []),
        sqlTextArray(ov.omitRequirementIds ?? []),
        sqlJsonb(ov.extraSteps ?? []),
        sqlTextArray(ov.extraTips ?? []),
        sqlStr(ov.extraFeeNote ?? null),
        "true",
      ].join(", ") +
      `)\non conflict (service_slug, region_code) do update set ` +
      `local_portal_name = excluded.local_portal_name, local_portal_url = excluded.local_portal_url, summary = excluded.summary, mpp_note = excluded.mpp_note, extra_requirements = excluded.extra_requirements, omit_requirement_ids = excluded.omit_requirement_ids, extra_steps = excluded.extra_steps, extra_tips = excluded.extra_tips, extra_fee_note = excluded.extra_fee_note, is_published = true;`
  );
});

lines.push("", "-- 4. Life Events");

LIFE_EVENTS.forEach((bundle, index) => {
  lines.push(
    `insert into public.life_events (` +
      `slug, title, subtitle, summary, urgency_note, estimated_total_time, steps, sort_order, is_published` +
      `)\nvalues (` +
      [
        sqlStr(bundle.slug),
        sqlStr(bundle.title),
        sqlStr(bundle.subtitle),
        sqlStr(bundle.summary),
        sqlStr(bundle.urgencyNote),
        sqlStr(bundle.estimatedTotalTime),
        sqlJsonb(bundle.steps),
        String((index + 1) * 10),
        "true",
      ].join(", ") +
      `)\non conflict (slug) do update set ` +
      `title = excluded.title, subtitle = excluded.subtitle, summary = excluded.summary, urgency_note = excluded.urgency_note, estimated_total_time = excluded.estimated_total_time, steps = excluded.steps, sort_order = excluded.sort_order, is_published = true;`
  );
});

lines.push("", "commit;", "");

const outputPath = resolve(process.cwd(), "supabase/seed.sql");
writeFileSync(outputPath, lines.join("\n"), "utf8");
console.log(
  `Generated supabase/seed.sql (${REGIONS.length} regions, ${SERVICES.length} services, ${REGIONAL_OVERRIDES.length} overrides, ${LIFE_EVENTS.length} life events).`
);
