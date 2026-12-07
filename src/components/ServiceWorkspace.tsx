"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeftIcon,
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
  formatRupiah,
  getDefaultAnswers,
  matchesCondition,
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

  const answers = useMemo(
    () =>
      getDefaultAnswers(service, {
        ...(savedAnswers ?? {}),
        ...(hashPreset ?? {}),
      }),
    [service, savedAnswers, hashPreset]
  );

  const activeOverride = useMemo(
    () =>
      region === "nasional"
        ? undefined
        : overrides.find((item) => item.regionCode === region),
    [overrides, region]
  );

  const activeRegionInfo = useMemo(
    () => regions.find((r) => r.code === region) ?? regions[0],
    [regions, region]
  );

  const resolved = useMemo(
    () => resolveServiceForUser(service, answers, activeOverride),
    [service, answers, activeOverride]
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

  const handleSelectRegion = (nextRegion: RegionCode) => {
    saveStoredRegion(nextRegion);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb */}
      <div className="no-print mb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-stone-600 transition-colors hover:text-stone-900"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Semua layanan</span>
        </Link>
      </div>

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
              {activeOverride ? " (Ada kanal lokal)" : " (Standar nasional)"}
            </dd>
          </div>
        </dl>
      </header>

      {/* Panel Domisili & Regional Override */}
      <section className="mt-6 rounded-lg border border-[#e5e3dc] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#b42318]" />
            <div>
              <p className="text-sm font-medium text-stone-900">
                Aturan Wilayah: {activeRegionInfo.name}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-stone-600">
                {activeOverride
                  ? activeOverride.summary
                  : region === "nasional"
                    ? "Menampilkan aturan pusat yang berlaku umum. Pilih kota/provinsi jika ingin melihat kanal online & info MPP daerah."
                    : `Belum ada aturan khusus daerah ${activeRegionInfo.shortLabel} untuk ${service.shortName} — panduan di bawah mengikuti standar nasional yang berlaku.`}
              </p>
            </div>
          </div>

          <select
            aria-label="Ubah domisili untuk layanan ini"
            value={region}
            onChange={(e) => handleSelectRegion(e.target.value as RegionCode)}
            className="no-print shrink-0 cursor-pointer rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1.5 text-xs font-medium text-stone-800 focus:border-[#b42318] focus:outline-none"
          >
            {regions.map((r) => (
              <option key={r.code} value={r.code}>
                {r.shortLabel}
              </option>
            ))}
          </select>
        </div>

        {activeOverride && (activeOverride.localPortalUrl || activeOverride.mppNote) && (
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0eee8] pt-3 text-xs">
            {activeOverride.mppNote && (
              <p className="text-stone-600">{activeOverride.mppNote}</p>
            )}
            {activeOverride.localPortalUrl && activeOverride.localPortalName && (
              <a
                href={activeOverride.localPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#b42318] hover:underline"
              >
                <span>{activeOverride.localPortalName}</span>
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </section>

      {/* 1. Interactive Decision Wizard */}
      <section className="mt-8">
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
      <section className="mt-9 print-break-avoid">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xs font-semibold text-[#b42318]">
              02
            </span>
            <h2 className="text-lg font-semibold text-stone-900">
              Checklist Berkas yang Harus Disiapkan
            </h2>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyChecklist}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
            >
              <CopyIcon className="h-3.5 w-3.5" />
              <span>{copied ? "Tersalin!" : "Salin daftar"}</span>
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
      <section className="mt-9">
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
      <section className="mt-9 print-break-avoid">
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

            {activeOverride?.extraFeeNote && (
              <p className="mt-2.5 border-t border-[#e5e3dc] pt-2.5 text-xs leading-relaxed text-stone-600">
                <strong>Catatan wilayah ({activeRegionInfo.shortLabel}): </strong>
                {activeOverride.extraFeeNote}
              </p>
            )}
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
    </main>
  );
}
