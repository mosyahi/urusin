"use client";

import { MapPinIcon } from "@/components/Icons";
import { saveStoredRegion } from "@/lib/storage";
import { useRegion } from "@/lib/use-urusin-store";
import type { RegionCode, RegionInfo } from "@/types/bureaucracy";

interface RegionPickerProps {
  regions: RegionInfo[];
  compact?: boolean;
}

export function RegionPicker({ regions, compact = false }: RegionPickerProps) {
  const region = useRegion();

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
        aria-label="Pilih domisili daerah"
        value={region}
        onChange={(e) => handleSelect(e.target.value as RegionCode)}
        className="cursor-pointer rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-900 transition-colors hover:border-stone-400 focus:border-[#b42318] focus:outline-none sm:text-sm"
      >
        {regions.map((item) => (
          <option key={item.code} value={item.code}>
            {compact ? item.shortLabel : item.name}
          </option>
        ))}
      </select>
    </label>
  );
}
