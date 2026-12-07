"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { useChecklistCounts } from "@/lib/use-urusin-store";
import type { BureaucracyService, LifeEventBundle } from "@/types/bureaucracy";

interface LifeEventTrackerProps {
  bundle: LifeEventBundle;
  linkedServices: Record<string, BureaucracyService>;
}

function buildPresetHref(
  slug: string,
  preset?: Record<string, string>
): string {
  if (!preset || Object.keys(preset).length === 0) {
    return `/layanan/${slug}`;
  }
  const params = new URLSearchParams(preset);
  return `/layanan/${slug}#${params.toString()}`;
}

export function LifeEventTracker({
  bundle,
  linkedServices,
}: LifeEventTrackerProps) {
  const stepSlugs = useMemo(
    () => bundle.steps.map((s) => s.serviceSlug),
    [bundle.steps]
  );
  const checkedCounts = useChecklistCounts(stepSlugs);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-5">
        <Link
          href="/#situasi-hidup"
          className="inline-flex items-center gap-1.5 text-sm text-stone-600 transition-colors hover:text-stone-900"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Kembali ke Situasi Hidup</span>
        </Link>
      </div>

      <header className="border-b border-[#e5e3dc] pb-6">
        <span className="inline-block rounded bg-[#f3f1ea] px-2 py-0.5 font-mono text-xs font-medium text-stone-700">
          Panduan Berurutan · {bundle.steps.length} Tahap
        </span>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          {bundle.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
          {bundle.summary}
        </p>
        <p className="mt-3 text-xs text-stone-500">
          Perkiraan total waktu: <strong>{bundle.estimatedTotalTime}</strong>
        </p>
      </header>

      {/* Catatan Urgen */}
      <div className="mt-6 rounded-lg border border-[#fde68a] bg-[#fffbeb] p-4 text-sm leading-relaxed text-[#92400e]">
        <p className="font-semibold">Sebelum mulai langkah pertama:</p>
        <p className="mt-1">{bundle.urgencyNote}</p>
      </div>

      {/* Urutan Langkah Lintas Dokumen */}
      <section className="mt-8">
        <h2 className="mb-4 text-base font-semibold text-stone-900">
          Urutan Dokumen yang Disarankan
        </h2>

        <ol className="space-y-4">
          {bundle.steps.map((step) => {
            const service = linkedServices[step.serviceSlug];
            const checked = checkedCounts[step.serviceSlug] ?? 0;

            return (
              <li
                key={step.order}
                className="rounded-lg border border-[#e5e3dc] bg-white p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#b42318] font-mono text-xs font-semibold text-white">
                      {step.order}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-stone-900">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                        {step.reason}
                      </p>

                      {service && (
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-stone-500">
                          <span>{service.agency}</span>
                          <span>·</span>
                          <span className="font-mono tabular-nums">
                            {service.priceSummary}
                          </span>
                          {checked > 0 && (
                            <>
                              <span>·</span>
                              <span className="rounded bg-[#f0fdf4] px-2 py-0.5 font-medium text-[#15803d]">
                                {checked} berkas sudah dicentang
                              </span>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {service && (
                    <Link
                      href={buildPresetHref(
                        step.serviceSlug,
                        step.suggestedPreset
                      )}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#b42318] bg-[#b42318] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#912018]"
                    >
                      <span>Buka checklist</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
