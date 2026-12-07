import type { RegionCode } from "@/types/bureaucracy";

const REGION_KEY = "urusin:v1:region";
const CHECKLIST_PREFIX = "urusin:v1:checklist:";
const ANSWERS_PREFIX = "urusin:v1:answers:";

export const REGION_CHANGE_EVENT = "urusin:region-change";
export const CHECKLIST_CHANGE_EVENT = "urusin:checklist-change";
export const ANSWERS_CHANGE_EVENT = "urusin:answers-change";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function readStoredRegion(): RegionCode {
  if (!isBrowser()) return "nasional";
  try {
    const raw = window.localStorage.getItem(REGION_KEY)?.trim();
    if (raw && /^[a-z0-9-]+$/.test(raw)) {
      return raw;
    }
  } catch {
    // Abaikan jika storage dibatasi
  }
  return "nasional";
}

export function saveStoredRegion(region: RegionCode): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(REGION_KEY, region);
    window.dispatchEvent(new CustomEvent(REGION_CHANGE_EVENT, { detail: region }));
  } catch {
    // Abaikan error kuota/privasi
  }
}

export function readChecklistRaw(serviceSlug: string): string {
  if (!isBrowser()) return "[]";
  try {
    return window.localStorage.getItem(`${CHECKLIST_PREFIX}${serviceSlug}`) ?? "[]";
  } catch {
    return "[]";
  }
}

export function parseChecklistRaw(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((v): v is string => typeof v === "string");
    }
  } catch {
    return [];
  }
  return [];
}

export function saveChecklistIds(serviceSlug: string, ids: string[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(
      `${CHECKLIST_PREFIX}${serviceSlug}`,
      JSON.stringify(ids)
    );
    window.dispatchEvent(
      new CustomEvent(CHECKLIST_CHANGE_EVENT, { detail: { serviceSlug } })
    );
  } catch {
    // Abaikan error kuota/privasi
  }
}

export function readAnswersRaw(serviceSlug: string): string {
  if (!isBrowser()) return "";
  try {
    return window.localStorage.getItem(`${ANSWERS_PREFIX}${serviceSlug}`) ?? "";
  } catch {
    return "";
  }
}

export function parseAnswersRaw(raw: string): Record<string, string> | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const result: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "string") result[k] = v;
      }
      return result;
    }
  } catch {
    return null;
  }
  return null;
}

export function saveAnswers(
  serviceSlug: string,
  answers: Record<string, string>
): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(
      `${ANSWERS_PREFIX}${serviceSlug}`,
      JSON.stringify(answers)
    );
    window.dispatchEvent(
      new CustomEvent(ANSWERS_CHANGE_EVENT, { detail: { serviceSlug } })
    );
  } catch {
    // Abaikan error kuota/privasi
  }
}
