"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  ANSWERS_CHANGE_EVENT,
  CHECKLIST_CHANGE_EVENT,
  REGION_CHANGE_EVENT,
  parseAnswersRaw,
  parseChecklistRaw,
  readAnswersRaw,
  readChecklistRaw,
  readStoredRegion,
} from "@/lib/storage";
import type { RegionCode } from "@/types/bureaucracy";

function subscribeRegion(callback: () => void) {
  window.addEventListener(REGION_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(REGION_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useRegion(): RegionCode {
  return useSyncExternalStore(
    subscribeRegion,
    readStoredRegion,
    () => "nasional" as RegionCode
  );
}

function subscribeChecklist(callback: () => void) {
  window.addEventListener(CHECKLIST_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHECKLIST_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useChecklistIds(serviceSlug: string): string[] {
  const raw = useSyncExternalStore(
    subscribeChecklist,
    () => readChecklistRaw(serviceSlug),
    () => "[]"
  );
  return useMemo(() => parseChecklistRaw(raw), [raw]);
}

export function useChecklistCounts(slugs: string[]): Record<string, number> {
  const keySignature = slugs.join("|");
  const snapshot = useSyncExternalStore(
    subscribeChecklist,
    () =>
      slugs
        .map((slug) => `${slug}:${parseChecklistRaw(readChecklistRaw(slug)).length}`)
        .join(","),
    () => ""
  );

  return useMemo(() => {
    const counts: Record<string, number> = {};
    if (!snapshot) return counts;
    for (const pair of snapshot.split(",")) {
      const [slug, numStr] = pair.split(":");
      const count = Number(numStr);
      if (slug && count > 0) counts[slug] = count;
    }
    return counts;
    // keySignature ensures stability when slugs list changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snapshot, keySignature]);
}

function subscribeAnswers(callback: () => void) {
  window.addEventListener(ANSWERS_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ANSWERS_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useSavedAnswers(
  serviceSlug: string
): Record<string, string> | null {
  const raw = useSyncExternalStore(
    subscribeAnswers,
    () => readAnswersRaw(serviceSlug),
    () => ""
  );
  return useMemo(() => parseAnswersRaw(raw), [raw]);
}

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

export function useUrlHashPreset(): Record<string, string> | undefined {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => (typeof window !== "undefined" ? window.location.hash : ""),
    () => ""
  );

  return useMemo(() => {
    const cleaned = hash.replace(/^#/, "").trim();
    if (!cleaned) return undefined;
    const params = new URLSearchParams(cleaned);
    const preset: Record<string, string> = {};
    params.forEach((value, key) => {
      preset[key] = value;
    });
    return Object.keys(preset).length > 0 ? preset : undefined;
  }, [hash]);
}

const QUERY_CHANGE_EVENT = "urusin:query-change";

function subscribeSearch(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(QUERY_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(QUERY_CHANGE_EVENT, callback);
  };
}

export function useUrlSearchQuery(): string {
  const search = useSyncExternalStore(
    subscribeSearch,
    () => (typeof window !== "undefined" ? window.location.search : ""),
    () => ""
  );

  return useMemo(() => {
    if (!search) return "";
    const params = new URLSearchParams(search);
    return params.get("q") ?? "";
  }, [search]);
}

export function setUrlSearchQuery(nextQuery: string): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  const trimmed = nextQuery.trim();
  if (trimmed) {
    url.searchParams.set("q", trimmed);
  } else {
    url.searchParams.delete("q");
  }
  const nextHref = `${url.pathname}${url.search}${url.hash}`;
  if (nextHref !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
    window.history.replaceState(null, "", nextHref);
    window.dispatchEvent(new Event(QUERY_CHANGE_EVENT));
  }
}
