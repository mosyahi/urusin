"use client";

import { useMemo } from "react";
import { MapPinIcon } from "@/components/Icons";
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

  const { nasional, groups } = useMemo(
    () => buildGroupedRegions(regions),
    [regions]
  );

  const handleSelect = (nextRegion: RegionCode) => {
    saveStoredRegion(nextRegion);
  };

  return (
    <label className="inline-flex items-center gap-1.5 text-sm text-stone-700">
      <MapPinIcon className="h-4 w-4 shrink-0 text-[#b42318]" />
      {!compact && (
        <span className="hidden text-stone-500 sm:inline">Domisili:</span>
      )}
      <select
        aria-label="Pilih domisili (Nasional, Provinsi, Kota/Kabupaten, Kecamatan)"
        value={region}
        onChange={(e) => handleSelect(e.target.value as RegionCode)}
        className="max-w-[165px] cursor-pointer truncate rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-900 transition-colors hover:border-stone-400 focus:border-[#b42318] focus:outline-none sm:max-w-[210px] sm:text-sm"
      >
        {nasional && (
          <option value={nasional.code}>
            {compact ? "Nasional" : nasional.name}
          </option>
        )}
        {groups.map((group) => (
          <optgroup key={group.province.code} label={group.province.name}>
            {group.items.map(({ region: item, depth }) => {
              const prefix =
                depth === 0 ? "" : depth === 1 ? "↳ " : depth === 2 ? "↳↳ " : "↳↳↳ ";
              return (
                <option key={item.code} value={item.code}>
                  {prefix}
                  {compact ? item.shortLabel : item.name}
                </option>
              );
            })}
          </optgroup>
        ))}
      </select>
    </label>
  );
}
