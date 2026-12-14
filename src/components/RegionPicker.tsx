"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckIcon, CloseIcon, MapPinIcon, SearchIcon } from "@/components/Icons";
import { REGION_LEVEL_LABELS } from "@/lib/rules";
import { saveStoredRegion } from "@/lib/storage";
import { useRegion } from "@/lib/use-urusin-store";
import type { RegionCode, RegionInfo } from "@/types/bureaucracy";

interface RegionPickerProps {
  regions: RegionInfo[];
  compact?: boolean;
}

interface RegionGroup {
  province: RegionInfo;
  items: Array<{ region: RegionInfo; depth: number }>;
}

function buildGroupedRegions(regions: RegionInfo[]): {
  nasional?: RegionInfo;
  groups: RegionGroup[];
} {
  const nasional = regions.find((r) => r.code === "nasional");
  const childrenByParent = new Map<string, RegionInfo[]>();

  for (const r of regions) {
    if (r.code === "nasional") continue;
    const parent = r.parentCode ?? "nasional";
    const list = childrenByParent.get(parent) ?? [];
    list.push(r);
    childrenByParent.set(parent, list);
  }

  const provinces = childrenByParent.get("nasional") ?? [];
  const groups: RegionGroup[] = provinces.map((province) => {
    const items: Array<{ region: RegionInfo; depth: number }> = [
      { region: province, depth: 0 },
    ];
    const cities = childrenByParent.get(province.code) ?? [];
    for (const city of cities) {
      items.push({ region: city, depth: 1 });
      const districts = childrenByParent.get(city.code) ?? [];
      for (const district of districts) {
        items.push({ region: district, depth: 2 });
        const subdistricts = childrenByParent.get(district.code) ?? [];
        for (const sub of subdistricts) {
          items.push({ region: sub, depth: 3 });
        }
      }
    }
    return { province, items };
  });

  return { nasional, groups };
}

export function RegionPicker({ regions, compact = false }: RegionPickerProps) {
  const region = useRegion();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const { nasional, groups } = useMemo(
    () => buildGroupedRegions(regions),
    [regions]
  );

  const activeRegion = useMemo(
    () => regions.find((r) => r.code === region) ?? nasional ?? regions[0],
    [regions, region, nasional]
  );

  const filteredGroups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((group) => {
        const provinceMatches =
          group.province.name.toLowerCase().includes(q) ||
          group.province.shortLabel.toLowerCase().includes(q);
        if (provinceMatches) return group;
        const matchedItems = group.items.filter(
          ({ region: item }) =>
            item.name.toLowerCase().includes(q) ||
            item.shortLabel.toLowerCase().includes(q) ||
            item.note.toLowerCase().includes(q)
        );
        return matchedItems.length > 0
          ? { province: group.province, items: matchedItems }
          : null;
      })
      .filter((g): g is RegionGroup => g !== null);
  }, [groups, filter]);

  const showNasional = useMemo(() => {
    if (!nasional) return false;
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return (
      nasional.name.toLowerCase().includes(q) ||
      nasional.shortLabel.toLowerCase().includes(q)
    );
  }, [nasional, filter]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    requestAnimationFrame(() => searchRef.current?.focus());
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleSelect = (nextRegion: RegionCode) => {
    saveStoredRegion(nextRegion);
    setOpen(false);
    setFilter("");
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Pilih domisili (Nasional, Provinsi, Kota/Kabupaten, Kecamatan)"
        className="inline-flex max-w-[170px] cursor-pointer items-center gap-1.5 rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-900 transition-colors hover:border-stone-400 focus:border-[#b42318] focus:outline-none sm:max-w-[225px] sm:text-sm"
      >
        <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#b42318]" />
        {!compact && (
          <span className="hidden text-stone-500 sm:inline">Domisili:</span>
        )}
        <span className="truncate">
          {compact ? activeRegion?.shortLabel : activeRegion?.name}
        </span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 text-stone-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="M4.5 6.5L8 10l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Pemilih wilayah domisili"
          className="fixed inset-x-3 top-16 z-50 overflow-hidden rounded-xl border border-[#d6d3c9] bg-white shadow-lg sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80"
        >
          <div className="border-b border-[#f0eee8] bg-[#faf9f5] p-2.5">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-stone-900">
                Pilih Domisili ({regions.length} wilayah)
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup pemilih wilayah"
                className="cursor-pointer rounded p-0.5 text-stone-500 hover:bg-[#ebe8df] hover:text-stone-900"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
              <input
                ref={searchRef}
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Cari provinsi, kota, atau kecamatan..."
                aria-label="Cari wilayah"
                className="w-full rounded-md border border-[#d6d3c9] bg-white py-1.5 pr-3 pl-8 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#b42318] focus:outline-none"
              />
            </div>
          </div>

          <div
            role="listbox"
            className="max-h-72 overflow-y-auto p-1.5 text-xs"
          >
            {showNasional && nasional && (
              <button
                type="button"
                role="option"
                aria-selected={region === nasional.code}
                onClick={() => handleSelect(nasional.code)}
                className={`mb-1 flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-left transition-colors ${
                  region === nasional.code
                    ? "bg-[#fef3f2] font-semibold text-[#b42318]"
                    : "text-stone-800 hover:bg-[#f3f1ea]"
                }`}
              >
                <span>{nasional.name}</span>
                {region === nasional.code && (
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#b42318]" />
                )}
              </button>
            )}

            {filteredGroups.length === 0 && !showNasional ? (
              <p className="px-3 py-6 text-center text-stone-500">
                Wilayah &ldquo;{filter}&rdquo; belum ada di daftar. Gunakan{" "}
                <button
                  type="button"
                  onClick={() => handleSelect("nasional")}
                  className="cursor-pointer font-medium text-[#b42318] underline"
                >
                  Standar Nasional
                </button>
                .
              </p>
            ) : (
              filteredGroups.map((group) => (
                <div key={group.province.code} className="mb-1.5 last:mb-0">
                  <div className="px-2.5 py-1 text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                    {group.province.name}
                  </div>
                  {group.items.map(({ region: item, depth }) => {
                    const selected = region === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => handleSelect(item.code)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-md py-1.5 pr-2.5 text-left transition-colors ${
                          depth === 0
                            ? "pl-2.5"
                            : depth === 1
                              ? "pl-5"
                              : "pl-8"
                        } ${
                          selected
                            ? "bg-[#fef3f2] font-semibold text-[#b42318]"
                            : "text-stone-700 hover:bg-[#f3f1ea] hover:text-stone-900"
                        }`}
                      >
                        <span className="truncate">
                          {depth > 0 && (
                            <span className="mr-1 text-stone-400">↳</span>
                          )}
                          {item.name}
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          <span className="text-[10px] text-stone-400">
                            {REGION_LEVEL_LABELS[item.level]}
                          </span>
                          {selected && (
                            <CheckIcon className="h-3.5 w-3.5 text-[#b42318]" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
