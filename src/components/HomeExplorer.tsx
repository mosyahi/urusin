"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRightIcon, ChatIcon, SearchIcon } from "@/components/Icons";
import { CATEGORY_LABELS } from "@/lib/rules";
import {
  setUrlSearchQuery,
  useChecklistCounts,
  useUrlSearchQuery,
} from "@/lib/use-urusin-store";
import type {
  BureaucracyService,
  LifeEventBundle,
  ServiceCategory,
} from "@/types/bureaucracy";

interface HomeExplorerProps {
  services: BureaucracyService[];
  lifeEvents: LifeEventBundle[];
}

const CATEGORIES: Array<{ value: "semua" | ServiceCategory; label: string }> = [
  { value: "semua", label: "Semua" },
  { value: "kependudukan", label: "Kependudukan" },
  { value: "kendaraan", label: "Kendaraan" },
  { value: "imigrasi", label: "Imigrasi" },
  { value: "kepolisian", label: "Kepolisian" },
  { value: "kesehatan", label: "Kesehatan" },
  { value: "ketenagakerjaan", label: "Kerja / JHT" },
  { value: "pernikahan", label: "Pernikahan" },
  { value: "pertanahan", label: "Pertanahan" },
  { value: "pajak", label: "Pajak" },
  { value: "usaha", label: "Usaha" },
  { value: "hukum", label: "Hukum & Legalisasi" },
];

const QUICK_SEARCHES = [
  "KTP hilang",
  "Balik Nama Motor",
  "Lapor SPT",
  "Sertifikat Halal",
  "Apostille",
  "SKPWNI",
  "Paspor",
];

export function HomeExplorer({ services, lifeEvents }: HomeExplorerProps) {
  const urlQuery = useUrlSearchQuery();
  const [localQuery, setLocalQuery] = useState<string | null>(null);
  const query = localQuery ?? urlQuery;

  const [category, setCategory] = useState<"semua" | ServiceCategory>("semua");
  const serviceSlugs = useMemo(() => services.map((s) => s.slug), [services]);
  const savedCounts = useChecklistCounts(serviceSlugs);

  const handleQueryChange = (next: string) => {
    setLocalQuery(next);
    setUrlSearchQuery(next);
  };

  const activeSavedServices = useMemo(
    () =>
      services
        .filter((s) => (savedCounts[s.slug] ?? 0) > 0)
        .slice(0, 4),
    [services, savedCounts]
  );

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((service) => {
      if (category !== "semua" && service.category !== category) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        service.name,
        service.shortName,
        service.agency,
        service.summary,
        CATEGORY_LABELS[service.category],
        ...service.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [services, query, category]);

  const matchingBundles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return lifeEvents.filter((bundle) => {
      const haystack = [
        bundle.title,
        bundle.subtitle,
        bundle.summary,
        ...bundle.steps.map((s) => s.title),
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [lifeEvents, query]);

  const handleAskUdin = (prompt: string) => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("urusin:open-udin", { detail: { prompt } })
    );
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header pencarian langsung ke inti */}
      <section className="max-w-2xl space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          Panduan urus dokumen resmi, tanpa bingung dan bolak-balik.
        </h1>
        <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
          Pilih kondisi pengurusan, centang berkas yang sudah siap, lihat alur
          online atau datang langsung, serta cek patokan tarif resmi pemerintah
          (PNBP).
        </p>

        <div className="pt-1">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Cari dokumen atau masalah (mis. KTP hilang, balik nama, SPT, halal...)"
              aria-label="Cari layanan dokumen"
              className="w-full rounded-lg border border-[#d6d3c9] bg-white py-3 pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b42318] focus:outline-none sm:text-base"
            />
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
            <span>Sering dicari:</span>
            {QUICK_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setCategory("semua");
                  handleQueryChange(term);
                }}
                className="cursor-pointer rounded border border-[#e5e3dc] bg-white px-2 py-0.5 text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Strip lanjutkan pengurusan jika pengguna sudah pernah mencentang berkas */}
      {activeSavedServices.length > 0 && !query.trim() && (
        <section
          aria-label="Lanjutkan checklist yang sedang diurus"
          className="mt-7 rounded-lg border border-[#e5e3dc] bg-white p-3.5 sm:p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-stone-800">
              Sedang Anda urus di perangkat ini:
            </span>
            <div className="flex flex-wrap gap-2">
              {activeSavedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/layanan/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1 text-xs font-medium text-stone-800 transition-colors hover:border-[#b42318] hover:text-[#b42318]"
                >
                  <span>{svc.shortName}</span>
                  <span className="rounded bg-[#f0fdf4] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#15803d]">
                    {savedCounts[svc.slug]} siap
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hasil Bundling Situasi Hidup yang cocok saat mencari */}
      {matchingBundles.length > 0 && (
        <section className="mt-7">
          <p className="mb-2 text-xs font-semibold tracking-wide text-stone-500 uppercase">
            Situasi Hidup yang Cocok ({matchingBundles.length})
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {matchingBundles.map((bundle) => (
              <Link
                key={bundle.slug}
                href={`/situasi/${bundle.slug}`}
                className="group flex items-center justify-between gap-3 rounded-lg border border-[#e5e3dc] bg-white px-4 py-3 transition-colors hover:border-[#b42318]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-stone-900 group-hover:text-[#b42318]">
                    {bundle.title}
                  </p>
                  <p className="truncate text-xs text-stone-500">
                    {bundle.steps.length} tahap · {bundle.subtitle}
                  </p>
                </div>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#b42318]" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Daftar Layanan Dokumen */}
      <section id="daftar-layanan" className="mt-9 scroll-mt-20">
        <div className="flex flex-col gap-3 border-b border-[#e5e3dc] pb-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold text-stone-900">
              Layanan Dokumen
            </h2>
            <p className="text-xs text-stone-500 sm:text-sm">
              Menampilkan {filteredServices.length} dari {services.length}{" "}
              panduan
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="no-scrollbar -mx-4 flex flex-nowrap gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.value;
              return (
                <button
                  key={cat.value}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(cat.value)}
                  className={`shrink-0 cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors sm:py-1 sm:text-sm ${
                    active
                      ? "bg-stone-900 text-white"
                      : "bg-[#f3f1ea] text-stone-700 hover:bg-[#e7e4da]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-[#d6d3c9] bg-white p-8 text-center">
            <p className="text-sm font-medium text-stone-800">
              Panduan untuk &ldquo;{query}&rdquo; belum ditemukan di kategori
              ini.
            </p>
            <p className="mt-1 text-xs text-stone-500">
              Coba kata kunci lebih umum atau tanyakan langsung ke Udin AI untuk
              diarahkan ke panduan yang tepat.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => handleAskUdin(query.trim())}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#b42318] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#912018]"
                >
                  <ChatIcon className="h-3.5 w-3.5" />
                  <span>Tanya Udin AI</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  handleQueryChange("");
                  setCategory("semua");
                }}
                className="cursor-pointer rounded-md border border-[#d6d3c9] bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
              >
                Tampilkan semua layanan
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const checkedCount = savedCounts[service.slug] ?? 0;
              return (
                <Link
                  key={service.slug}
                  href={`/layanan/${service.slug}`}
                  className="group flex flex-col justify-between rounded-lg border border-[#e5e3dc] bg-white p-5 transition-colors hover:border-stone-400"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-stone-500">
                        {CATEGORY_LABELS[service.category]}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-medium tabular-nums ${
                          service.isFreeBase
                            ? "text-[#15803d]"
                            : "text-stone-700"
                        }`}
                      >
                        {service.priceSummary}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-semibold text-stone-900 group-hover:text-[#b42318]">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#f0eee8] pt-3 text-xs text-stone-500">
                    <span className="truncate pr-2">{service.agency}</span>
                    {checkedCount > 0 ? (
                      <span className="shrink-0 rounded bg-[#f0fdf4] px-2 py-0.5 font-medium text-[#15803d]">
                        {checkedCount} berkas siap
                      </span>
                    ) : (
                      <ArrowRightIcon className="h-4 w-4 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#b42318]" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Bundling Situasi Hidup */}
      <section id="situasi-hidup" className="mt-14 scroll-mt-20">
        <div className="flex flex-col gap-1 border-b border-[#e5e3dc] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              Bundling Situasi Hidup
            </h2>
            <p className="mt-0.5 text-sm text-stone-600">
              Kalau harus mengurus beberapa dokumen sekaligus, mulai dari urutan
              yang benar agar tidak mentok syarat di loket berikutnya.
            </p>
          </div>
          <span className="shrink-0 font-mono text-xs text-stone-500">
            {lifeEvents.length} skenario
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {lifeEvents.map((bundle) => (
            <Link
              key={bundle.slug}
              href={`/situasi/${bundle.slug}`}
              className="group flex flex-col justify-between rounded-lg border border-[#e5e3dc] bg-white p-5 transition-colors hover:border-stone-400"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span className="font-mono font-medium">
                    {bundle.steps.length} tahap berurutan
                  </span>
                  <span>{bundle.estimatedTotalTime}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-stone-900 group-hover:text-[#b42318]">
                  {bundle.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  {bundle.subtitle}
                </p>

                <ol className="mt-4 space-y-1.5 border-t border-[#f0eee8] pt-3 text-xs text-stone-700">
                  {bundle.steps.map((step) => (
                    <li key={step.order} className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#b42318]">
                        {step.order}.
                      </span>
                      <span className="truncate">{step.title}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#b42318]">
                <span>Lihat urutan lengkap</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
