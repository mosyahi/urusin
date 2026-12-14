"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PrinterIcon,
} from "@/components/Icons";
import { ReportUpdateForm } from "@/components/ReportUpdateForm";
import {
  CATEGORY_LABELS,
  DOCUMENT_KIND_LABELS,
  REGION_LEVEL_LABELS,
  formatRupiah,
  getDefaultAnswers,
  getRegionChain,
  matchesCondition,
  resolveOverridesForChain,
  resolveServiceForUser,
} from "@/lib/rules";
import {
  saveAnswers,
  saveChecklistIds,
  saveStoredRegion,
} from "@/lib/storage";
import {
  useChecklistIds,
  useRegion,
  useSavedAnswers,
  useUrlHashPreset,
} from "@/lib/use-urusin-store";
import type {
  BureaucracyService,
  DocumentKind,
  ProcessChannel,
  RegionCode,
  RegionInfo,
  RegionalOverride,
} from "@/types/bureaucracy";

interface ServiceWorkspaceProps {
  service: BureaucracyService;
  regions: RegionInfo[];
  overrides: RegionalOverride[];
}

const KIND_ORDER: DocumentKind[] = [
  "asli",
  "fotokopi",
  "digital",
  "materai",
  "lainnya",
];

export function ServiceWorkspace({
  service,
  regions,
  overrides,
}: ServiceWorkspaceProps) {
  const region = useRegion();
  const checkedIds = useChecklistIds(service.slug);
  const savedAnswers = useSavedAnswers(service.slug);
  const hashPreset = useUrlHashPreset();
  const [channelFilter, setChannelFilter] = useState<"semua" | ProcessChannel>(
    "semua"
  );
  const [optionalFeeToggle, setOptionalFeeToggle] = useState<
    Record<string, boolean>
  >(() => {
    const initial: Record<string, boolean> = {};
    for (const fee of service.fees) {
      if (fee.toggleable) {
        initial[fee.id] = fee.defaultSelected ?? false;
      }
    }
    return initial;
  });
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const answers = useMemo(
    () =>
      getDefaultAnswers(service, {
        ...(savedAnswers ?? {}),
        ...(hashPreset ?? {}),
      }),
    [service, savedAnswers, hashPreset]
  );

  const regionChain = useMemo(
    () => getRegionChain(regions, region),
    [regions, region]
  );

  const activeOverrides = useMemo(
    () => resolveOverridesForChain(overrides, regionChain),
    [overrides, regionChain]
  );

  const activeRegionInfo = useMemo(
    () => regionChain[regionChain.length - 1] ?? regions[0],
    [regionChain, regions]
  );

  const provinces = useMemo(
    () => regions.filter((r) => r.level === "provinsi"),
    [regions]
  );

  const selectedProvince = useMemo(
    () => regionChain.find((r) => r.level === "provinsi"),
    [regionChain]
  );

  const citiesForProvince = useMemo(
    () =>
      selectedProvince
        ? regions.filter(
            (r) =>
              r.parentCode === selectedProvince.code &&
              (r.level === "kota" || r.level === "kabupaten")
          )
        : [],
    [regions, selectedProvince]
  );

  const selectedCity = useMemo(
    () =>
      regionChain.find((r) => r.level === "kota" || r.level === "kabupaten"),
    [regionChain]
  );

  const districtsForCity = useMemo(
    () =>
      selectedCity
        ? regions.filter(
            (r) =>
              r.parentCode === selectedCity.code &&
              (r.level === "kecamatan" || r.level === "kelurahan")
          )
        : [],
    [regions, selectedCity]
  );

  const selectedDistrict = useMemo(
    () =>
      regionChain.find(
        (r) => r.level === "kecamatan" || r.level === "kelurahan"
      ),
    [regionChain]
  );

  const resolved = useMemo(
    () => resolveServiceForUser(service, answers, activeOverrides),
    [service, answers, activeOverrides]
  );

  const visibleQuestions = useMemo(
    () =>
      service.questions.filter((q) => matchesCondition(answers, q.showWhen)),
    [service.questions, answers]
  );

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);

  const requiredDocs = useMemo(
    () => resolved.requirements.filter((r) => !r.optional),
    [resolved.requirements]
  );

  const completedRequiredCount = useMemo(
    () => requiredDocs.filter((r) => checkedSet.has(r.id)).length,
    [requiredDocs, checkedSet]
  );

  const progressPercent =
    requiredDocs.length > 0
      ? Math.round((completedRequiredCount / requiredDocs.length) * 100)
      : 0;

  const groupedRequirements = useMemo(() => {
    const groups: Array<{
      kind: DocumentKind;
      label: string;
      items: typeof resolved.requirements;
    }> = [];
    for (const kind of KIND_ORDER) {
      const items = resolved.requirements.filter((r) => r.kind === kind);
      if (items.length > 0) {
        groups.push({
          kind,
          label: DOCUMENT_KIND_LABELS[kind],
          items,
        });
      }
    }
    return groups;
  }, [resolved]);

  const filteredSteps = useMemo(() => {
    if (channelFilter === "semua") return resolved.steps;
    return resolved.steps.filter((s) => s.channel === channelFilter);
  }, [resolved.steps, channelFilter]);

  const hasOnlineSteps = resolved.steps.some((s) => s.channel === "online");
  const hasOfflineSteps = resolved.steps.some((s) => s.channel === "offline");

  const feeSummary = useMemo(() => {
    let officialTotal = 0;
    let supportingTotal = 0;
    for (const fee of resolved.fees) {
      const isIncluded = fee.toggleable
        ? Boolean(optionalFeeToggle[fee.id])
        : true;
      if (!isIncluded) continue;
      if (fee.isOfficialPnbp) {
        officialTotal += fee.amount;
      } else {
        supportingTotal += fee.amount;
      }
    }
    return {
      officialTotal,
      supportingTotal,
      grandTotal: officialTotal + supportingTotal,
    };
  }, [resolved.fees, optionalFeeToggle]);

  const handleSelectAnswer = (questionId: string, value: string) => {
    const next = { ...answers, [questionId]: value };
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
    saveAnswers(service.slug, next);
  };

  const handleToggleChecklist = (itemId: string) => {
    const next = checkedSet.has(itemId)
      ? checkedIds.filter((id) => id !== itemId)
      : [...checkedIds, itemId];
    saveChecklistIds(service.slug, next);
  };

  const handleResetChecklist = () => {
    const visibleIds = new Set(resolved.requirements.map((r) => r.id));
    const next = checkedIds.filter((id) => !visibleIds.has(id));
    saveChecklistIds(service.slug, next);
  };

  const handleCopyChecklist = async () => {
    const kondisiSummary = visibleQuestions
      .map((q) => {
        const opt = q.options.find((o) => o.value === answers[q.id]);
        return opt ? opt.label : "";
      })
      .filter(Boolean)
      .join(" · ");

    const lines: string[] = [
      `CHECKLIST ${service.name.toUpperCase()} (${activeRegionInfo.shortLabel})`,
      kondisiSummary ? `Kondisi: ${kondisiSummary}` : "",
      "",
      "Berkas yang perlu disiapkan:",
      ...resolved.requirements.map((req) => {
        const mark = checkedSet.has(req.id) ? "[x]" : "[ ]";
        const optTag = req.optional ? " (opsional)" : "";
        return `${mark} ${req.title}${optTag}`;
      }),
      "",
      `Estimasi biaya: ${formatRupiah(feeSummary.grandTotal)}`,
      "Sumber panduan: Urusin",
    ].filter((line) => line !== undefined);

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback tidak mengganggu UI bila izin clipboard ditolak
    }
  };

  const handleCopyShareLink = async () => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    for (const q of visibleQuestions) {
      if (answers[q.id]) params.set(q.id, answers[q.id]);
    }
    const shareUrl = `${window.location.origin}/layanan/${service.slug}${
      params.toString() ? `#${params.toString()}` : ""
    }`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      // Abaikan jika izin clipboard dibatasi
    }
  };

  const handleSelectRegion = (nextRegion: RegionCode) => {
    saveStoredRegion(nextRegion);
  };

  return (
    <div>
      {/* Header Layanan */}
      <header className="border-b border-[#e5e3dc] pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span className="rounded bg-[#f3f1ea] px-2 py-0.5 font-medium text-stone-700">
            {CATEGORY_LABELS[service.category]}
          </span>
          <span>·</span>
          <span>{service.agency}</span>
          <span>·</span>
          <span>Diverifikasi {service.lastVerified}</span>
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          {service.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
          {service.summary}
        </p>

        <dl className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-[#e5e3dc] bg-white px-3.5 py-2.5">
            <dt className="text-xs text-stone-500">Estimasi Waktu</dt>
            <dd className="mt-0.5 text-sm font-medium text-stone-900">
              {service.estimatedTime}
            </dd>
          </div>
          <div className="rounded-md border border-[#e5e3dc] bg-white px-3.5 py-2.5">
            <dt className="text-xs text-stone-500">Patokan Biaya Resmi</dt>
            <dd
              className={`mt-0.5 font-mono text-sm font-medium tabular-nums ${
                service.isFreeBase ? "text-[#15803d]" : "text-stone-900"
              }`}
            >
              {formatRupiah(feeSummary.officialTotal)}
            </dd>
          </div>
          <div className="rounded-md border border-[#e5e3dc] bg-white px-3.5 py-2.5">
            <dt className="text-xs text-stone-500">Cakupan Aturan</dt>
            <dd className="mt-0.5 text-sm font-medium text-stone-900">
              {activeRegionInfo.shortLabel}
              {activeOverrides.length > 0
                ? ` (${activeOverrides.length} lapis lokal)`
                : " (Standar nasional)"}
            </dd>
          </div>
        </dl>
      </header>

      {/* Bar Lompat Cepat & Kesiapan Ringkas */}
      <nav
        aria-label="Lompat ke bagian panduan"
        className="no-print sticky top-14 z-20 -mx-4 mt-4 border-y border-[#e5e3dc] bg-[#faf9f5]/95 px-4 py-2 backdrop-blur-xs sm:mx-0 sm:rounded-lg sm:border sm:px-3"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto text-xs font-medium text-stone-600">
            <a
              href="#bagian-kondisi"
              className="shrink-0 rounded px-2 py-1 transition-colors hover:bg-[#ebe8df] hover:text-stone-900"
            >
              01 Kondisi
            </a>
            <a
              href="#bagian-berkas"
              className="shrink-0 rounded px-2 py-1 transition-colors hover:bg-[#ebe8df] hover:text-stone-900"
            >
              02 Berkas
            </a>
            <a
              href="#bagian-alur"
              className="shrink-0 rounded px-2 py-1 transition-colors hover:bg-[#ebe8df] hover:text-stone-900"
            >
              03 Alur
            </a>
            <a
              href="#bagian-biaya"
              className="shrink-0 rounded px-2 py-1 transition-colors hover:bg-[#ebe8df] hover:text-stone-900"
            >
              04 Biaya
            </a>
          </div>
          <a
            href="#bagian-berkas"
            className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
              progressPercent === 100
                ? "bg-[#f0fdf4] text-[#15803d]"
                : "bg-white text-stone-700 ring-1 ring-[#e5e3dc]"
            }`}
          >
            {completedRequiredCount}/{requiredDocs.length} siap
          </a>
        </div>
      </nav>

      {/* Panel Hierarki Wilayah (Nasional -> Provinsi -> Kota/Kab -> Kecamatan) */}
      <section className="mt-6 rounded-lg border border-[#e5e3dc] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 shrink-0 text-[#b42318]" />
              <p className="text-sm font-medium text-stone-900">
                Lapisan Aturan Wilayah
              </p>
            </div>

            {/* Jejak rantai wilayah aktif */}
            <div className="flex flex-wrap items-center gap-1 text-[11px]">
              {regionChain.map((item, idx) => {
                const hasOverride =
                  item.code === "nasional" ||
                  activeOverrides.some((ov) => ov.region.code === item.code);
                return (
                  <span key={item.code} className="inline-flex items-center gap-1">
                    {idx > 0 && <span className="text-stone-400">›</span>}
                    <span
                      className={`rounded px-1.5 py-0.5 font-medium ${
                        hasOverride
                          ? "bg-[#fef3f2] text-[#b42318]"
                          : "bg-[#f3f1ea] text-stone-600"
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Pemilih bertingkat Provinsi -> Kota/Kab -> Kecamatan */}
          <div className="no-print grid gap-2 sm:grid-cols-3">
            <label className="block text-[11px] text-stone-500">
              <span>Provinsi</span>
              <select
                aria-label="Pilih provinsi"
                value={selectedProvince?.code ?? "nasional"}
                onChange={(e) => handleSelectRegion(e.target.value as RegionCode)}
                className="mt-1 w-full cursor-pointer rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1.5 text-xs font-medium text-stone-800 focus:border-[#b42318] focus:bg-white focus:outline-none"
              >
                <option value="nasional">Nasional (Semua Provinsi)</option>
                {provinces.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-[11px] text-stone-500">
              <span>Kota / Kabupaten</span>
              <select
                aria-label="Pilih kota atau kabupaten"
                disabled={!selectedProvince || citiesForProvince.length === 0}
                value={selectedCity?.code ?? ""}
                onChange={(e) =>
                  handleSelectRegion(
                    (e.target.value || selectedProvince?.code || "nasional") as RegionCode
                  )
                }
                className="mt-1 w-full cursor-pointer rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1.5 text-xs font-medium text-stone-800 focus:border-[#b42318] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">
                  {selectedProvince ? "Semua Kota/Kab" : "Pilih provinsi dulu"}
                </option>
                {citiesForProvince.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-[11px] text-stone-500">
              <span>Kecamatan</span>
              <select
                aria-label="Pilih kecamatan"
                disabled={!selectedCity || districtsForCity.length === 0}
                value={selectedDistrict?.code ?? ""}
                onChange={(e) =>
                  handleSelectRegion(
                    (e.target.value || selectedCity?.code || "nasional") as RegionCode
                  )
                }
                className="mt-1 w-full cursor-pointer rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1.5 text-xs font-medium text-stone-800 focus:border-[#b42318] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">
                  {selectedCity
                    ? districtsForCity.length > 0
                      ? "Semua Kecamatan"
                      : "Ikuti aturan kota/kab"
                    : "Pilih kota/kab dulu"}
                </option>
                {districtsForCity.map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {activeOverrides.length > 0 ? (
            <div className="space-y-2.5 border-t border-[#f0eee8] pt-3">
              {activeOverrides.map(({ region: reg, override: ov }) => (
                <div
                  key={reg.code}
                  className="rounded-md border border-[#f0eee8] bg-[#faf9f5] px-3.5 py-2.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-stone-900">
                      {REGION_LEVEL_LABELS[reg.level]} · {reg.name}
                    </span>
                    {ov.localPortalUrl && ov.localPortalName && (
                      <a
                        href={ov.localPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#b42318] hover:underline"
                      >
                        <span>{ov.localPortalName}</span>
                        <ExternalLinkIcon className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 leading-relaxed text-stone-600">
                    {ov.summary}
                  </p>
                  {ov.mppNote && (
                    <p className="mt-1 text-[11px] text-stone-500">
                      {ov.mppNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs leading-relaxed text-stone-600">
              {region === "nasional"
                ? "Menampilkan aturan pusat yang berlaku umum. Pilih provinsi, kota/kabupaten, hingga kecamatan untuk melihat kanal lokal, Bapenda, dan info MPP."
                : `Aturan khusus ${activeRegionInfo.name} untuk ${service.shortName} mengikuti standar nasional yang berlaku seragam di seluruh Indonesia.`}
            </p>
          )}
        </div>
      </section>

      {/* 1. Interactive Decision Wizard */}
      <section id="bagian-kondisi" className="mt-8 scroll-mt-28">
        <div className="mb-3 flex items-baseline gap-2">
          <span className="font-mono text-xs font-semibold text-[#b42318]">
            01
          </span>
          <h2 className="text-lg font-semibold text-stone-900">
            Sesuaikan Kondisi Pengurusan
          </h2>
        </div>

        <div className="space-y-5 rounded-lg border border-[#e5e3dc] bg-white p-5">
          {visibleQuestions.map((question) => (
            <fieldset key={question.id}>
              <legend className="text-sm font-medium text-stone-900">
                {question.label}
              </legend>
              {question.helper && (
                <p className="mt-0.5 text-xs text-stone-500">
                  {question.helper}
                </p>
              )}

              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {question.options.map((option) => {
                  const selected = answers[question.id] === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        handleSelectAnswer(question.id, option.value)
                      }
                      aria-pressed={selected}
                      className={`cursor-pointer rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-[#b42318] bg-[#fef3f2] text-stone-900"
                          : "border-[#e5e3dc] bg-[#faf9f5] text-stone-700 hover:border-stone-400 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium">
                          {option.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#b42318] bg-[#b42318] text-white"
                              : "border-stone-300 bg-white"
                          }`}
                        >
                          {selected && <CheckIcon className="h-2.5 w-2.5" />}
                        </span>
                      </div>
                      {option.hint && (
                        <p className="mt-1 text-xs text-stone-500">
                          {option.hint}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </section>

      {/* 2. Smart Checklist Berkas */}
      <section id="bagian-berkas" className="mt-9 scroll-mt-28 print-break-avoid">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xs font-semibold text-[#b42318]">
              02
            </span>
            <h2 className="text-lg font-semibold text-stone-900">
              Checklist Berkas yang Harus Disiapkan
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyChecklist}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
            >
              <CopyIcon className="h-3.5 w-3.5" />
              <span>{copied ? "Daftar tersalin!" : "Salin daftar"}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
            >
              <span>{linkCopied ? "Link tersalin!" : "Salin link"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
            >
              <PrinterIcon className="h-3.5 w-3.5" />
              <span>Cetak</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-[#e5e3dc] bg-white p-5">
          {/* Progress Bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-stone-700">
                Kesiapan berkas wajib:{" "}
                <strong className="font-mono tabular-nums text-stone-900">
                  {completedRequiredCount}/{requiredDocs.length}
                </strong>
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono font-medium tabular-nums text-stone-600">
                  {progressPercent}%
                </span>
                {completedRequiredCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetChecklist}
                    className="no-print cursor-pointer text-xs text-stone-500 underline hover:text-stone-800"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#f0eee8]">
              <div
                className={`h-full transition-all duration-200 ${
                  progressPercent === 100 ? "bg-[#15803d]" : "bg-[#b42318]"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="no-print mt-1.5 text-[11px] text-stone-500">
              Centangan tersimpan otomatis di perangkat ini.
            </p>
          </div>

          <div className="space-y-6">
            {groupedRequirements.map((group) => (
              <div key={group.kind}>
                <h3 className="mb-2 text-xs font-semibold tracking-wide text-stone-500 uppercase">
                  {group.label}
                </h3>
                <ul className="divide-y divide-[#f0eee8] rounded-md border border-[#e5e3dc]">
                  {group.items.map((item) => {
                    const checked = checkedSet.has(item.id);
                    return (
                      <li key={item.id} className="p-3.5">
                        <label className="flex cursor-pointer items-start gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleChecklist(item.id)}
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#b42318]"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`text-sm font-medium ${
                                  checked
                                    ? "text-stone-400 line-through"
                                    : "text-stone-900"
                                }`}
                              >
                                {item.title}
                              </span>
                              {item.optional && (
                                <span className="rounded bg-[#f3f1ea] px-1.5 py-0.5 text-[11px] font-medium text-stone-600">
                                  Opsional
                                </span>
                              )}
                            </div>
                            {item.detail && (
                              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                                {item.detail}
                              </p>
                            )}
                            {item.sourceServiceSlug &&
                              item.sourceServiceSlug !== service.slug && (
                                <Link
                                  href={`/layanan/${item.sourceServiceSlug}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="no-print mt-1.5 inline-block text-xs font-medium text-[#b42318] hover:underline"
                                >
                                  Belum punya? Lihat panduan pengurusannya →
                                </Link>
                              )}
                          </div>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Alur Online & Offline */}
      <section id="bagian-alur" className="mt-9 scroll-mt-28">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xs font-semibold text-[#b42318]">
              03
            </span>
            <h2 className="text-lg font-semibold text-stone-900">
              Alur Pengurusan (Online &amp; Datang Langsung)
            </h2>
          </div>

          {hasOnlineSteps && hasOfflineSteps && (
            <div
              role="tablist"
              aria-label="Filter jalur pengurusan"
              className="no-print flex gap-1 rounded-md bg-[#f3f1ea] p-0.5 text-xs"
            >
              {(
                [
                  { id: "semua", label: "Semua" },
                  { id: "online", label: "Online" },
                  { id: "offline", label: "Datang Langsung" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={channelFilter === tab.id}
                  onClick={() => setChannelFilter(tab.id)}
                  className={`cursor-pointer rounded px-2.5 py-1 font-medium transition-colors ${
                    channelFilter === tab.id
                      ? "bg-white text-stone-900 shadow-2xs"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <ol className="space-y-3">
          {filteredSteps.map((step, index) => (
            <li
              key={step.id}
              className="print-break-avoid rounded-lg border border-[#e5e3dc] bg-white p-5"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e5e3dc] bg-[#faf9f5] font-mono text-xs font-semibold text-stone-800">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-stone-900 sm:text-base">
                      {step.title}
                    </h3>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase ${
                        step.channel === "online"
                          ? "bg-[#f0fdf4] text-[#15803d]"
                          : "bg-[#f3f1ea] text-stone-700"
                      }`}
                    >
                      {step.channel === "online" ? "Online" : "Datang Langsung"}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                    {step.description}
                  </p>

                  {step.linkUrl && step.linkLabel && (
                    <a
                      href={step.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#b42318] hover:underline"
                    >
                      <span>{step.linkLabel}</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {step.tip && (
                    <div className="mt-3 rounded-md border border-[#fde68a] bg-[#fffbeb] px-3 py-2 text-xs leading-relaxed text-[#92400e]">
                      <strong className="font-semibold">Tips lapangan: </strong>
                      {step.tip}
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Estimasi Biaya Resmi (PNBP) & Kalkulator */}
      <section id="bagian-biaya" className="mt-9 scroll-mt-28 print-break-avoid">
        <div className="mb-3 flex items-baseline gap-2">
          <span className="font-mono text-xs font-semibold text-[#b42318]">
            04
          </span>
          <h2 className="text-lg font-semibold text-stone-900">
            Estimasi Biaya Resmi (PNBP)
          </h2>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#e5e3dc] bg-white">
          <ul className="divide-y divide-[#f0eee8]">
            {resolved.fees.map((fee) => {
              const checked = fee.toggleable
                ? Boolean(optionalFeeToggle[fee.id])
                : true;
              return (
                <li
                  key={fee.id}
                  className="flex items-start justify-between gap-4 px-5 py-3.5"
                >
                  <div className="flex items-start gap-2.5">
                    {fee.toggleable && (
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setOptionalFeeToggle((prev) => ({
                            ...prev,
                            [fee.id]: !prev[fee.id],
                          }))
                        }
                        aria-label={`Sertakan ${fee.label}`}
                        className="no-print mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#b42318]"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-medium ${
                            checked ? "text-stone-900" : "text-stone-400"
                          }`}
                        >
                          {fee.label}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${
                            fee.isOfficialPnbp
                              ? "bg-[#f3f1ea] text-stone-700"
                              : "bg-stone-100 text-stone-500"
                          }`}
                        >
                          {fee.isOfficialPnbp ? "Resmi" : "Estimasi Opsional"}
                        </span>
                      </div>
                      {fee.note && (
                        <p className="mt-0.5 text-xs leading-relaxed text-stone-500">
                          {fee.note}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`shrink-0 font-mono text-sm font-medium tabular-nums ${
                      !checked
                        ? "text-stone-300 line-through"
                        : fee.amount === 0
                          ? "text-[#15803d]"
                          : "text-stone-900"
                    }`}
                  >
                    {formatRupiah(fee.amount)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[#e5e3dc] bg-[#faf9f5] px-5 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-stone-900">
                  Total Estimasi
                </p>
                {feeSummary.supportingTotal > 0 && (
                  <p className="text-xs text-stone-500">
                    Termasuk PNBP resmi{" "}
                    <span className="font-mono tabular-nums">
                      {formatRupiah(feeSummary.officialTotal)}
                    </span>{" "}
                    + pendukung{" "}
                    <span className="font-mono tabular-nums">
                      {formatRupiah(feeSummary.supportingTotal)}
                    </span>
                  </p>
                )}
              </div>
              <p
                className={`font-mono text-lg font-semibold tabular-nums ${
                  feeSummary.grandTotal === 0
                    ? "text-[#15803d]"
                    : "text-stone-900"
                }`}
              >
                {formatRupiah(feeSummary.grandTotal)}
              </p>
            </div>

            {resolved.feeNotes.map((item) => (
              <p
                key={item.regionLabel + item.note}
                className="mt-2.5 border-t border-[#e5e3dc] pt-2.5 text-xs leading-relaxed text-stone-600"
              >
                <strong>Catatan wilayah ({item.regionLabel}): </strong>
                {item.note}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Catatan Lapangan & Sumber Regulasi */}
      <section className="mt-9 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-[#e5e3dc] bg-white p-5">
          <h2 className="text-sm font-semibold text-stone-900">
            Catatan Penting di Lapangan
          </h2>
          <ul className="mt-2.5 list-disc space-y-2 pl-4 text-xs leading-relaxed text-stone-600">
            {resolved.tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-[#e5e3dc] bg-white p-5">
          <h2 className="text-sm font-semibold text-stone-900">
            Dasar Hukum &amp; Rujukan Resmi
          </h2>
          <ul className="mt-2.5 space-y-2 text-xs">
            {service.officialSources.map((src) => (
              <li key={src.url + src.label}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#b42318] hover:underline"
                >
                  <span>{src.label}</span>
                  <ExternalLinkIcon className="h-3 w-3 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-relaxed text-stone-500">
            Terakhir diverifikasi: {service.lastVerified}. Selalu konfirmasi
            kebijakan terbaru pada kanal resmi instansi terkait sebelum
            berangkat.
          </p>
        </div>
      </section>

      <ReportUpdateForm
        serviceSlug={service.slug}
        serviceName={service.shortName}
        regionCode={activeRegionInfo.code}
        regionLabel={activeRegionInfo.shortLabel}
      />
    </div>
  );
}
