"use client";

import { useState, type FormEvent } from "react";
import type { RegionCode } from "@/types/bureaucracy";

interface ReportUpdateFormProps {
  serviceSlug: string;
  serviceName: string;
  regionCode: RegionCode;
  regionLabel: string;
}

const REPORT_TYPES = [
  { value: "aturan_berubah", label: "Syarat / aturan berubah" },
  { value: "tarif_berubah", label: "Tarif PNBP / biaya berbeda" },
  { value: "tips_lapangan", label: "Tips lapangan / kanal daerah" },
  { value: "tautan_rusak", label: "Tautan portal resmi bermasalah" },
] as const;

export function ReportUpdateForm({
  serviceSlug,
  serviceName,
  regionCode,
  regionLabel,
}: ReportUpdateFormProps) {
  const [open, setOpen] = useState(false);
  const [reportType, setReportType] = useState<string>("aturan_berubah");
  const [message, setMessage] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: "success" | "info" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceSlug,
          regionCode,
          reportType,
          message,
          sourceUrl: sourceUrl || undefined,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setFeedback({
          kind: "error",
          text: data.error ?? "Gagal mengirim laporan.",
        });
        return;
      }

      setFeedback({
        kind: data.mode === "saved" ? "success" : "info",
        text: data.message ?? "Laporan diterima.",
      });
      setMessage("");
      setSourceUrl("");
    } catch {
      setFeedback({
        kind: "error",
        text: "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="no-print mt-8 rounded-lg border border-[#e5e3dc] bg-white p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-stone-900">
            Ada syarat atau alur yang berubah di daerah Anda?
          </h2>
          <p className="mt-0.5 text-xs text-stone-600">
            Bantu warga lain dengan melaporkan pembaruan lapangan untuk{" "}
            <strong>{serviceName}</strong> ({regionLabel}).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setOpen((prev) => !prev);
            setFeedback(null);
          }}
          className="shrink-0 cursor-pointer rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-3 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-white"
        >
          {open ? "Tutup form" : "Laporkan pembaruan"}
        </button>
      </div>

      {open && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-3.5 border-t border-[#f0eee8] pt-4"
        >
          {/* Honeypot tersembunyi untuk anti-spam */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs">
              <span className="font-medium text-stone-700">Jenis laporan</span>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#d6d3c9] bg-white px-2.5 py-2 text-xs text-stone-900 focus:border-[#b42318] focus:outline-none"
              >
                {REPORT_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs">
              <span className="font-medium text-stone-700">
                Tautan rujukan resmi (opsional)
              </span>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded-md border border-[#d6d3c9] bg-white px-2.5 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#b42318] focus:outline-none"
              />
            </label>
          </div>

          <label className="block text-xs">
            <span className="font-medium text-stone-700">
              Detail perubahan / pengalaman lapangan
            </span>
            <textarea
              required
              minLength={10}
              maxLength={1500}
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Contoh: Di MPP ${regionLabel}, sekarang antrean cetak KTP-el hanya dibuka lewat aplikasi jam 07.00...`}
              className="mt-1 w-full rounded-md border border-[#d6d3c9] bg-white px-3 py-2 text-xs leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#b42318] focus:outline-none"
            />
          </label>

          {feedback && (
            <p
              className={`rounded-md px-3 py-2 text-xs ${
                feedback.kind === "success"
                  ? "border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]"
                  : feedback.kind === "error"
                    ? "border border-[#fecdca] bg-[#fef3f2] text-[#b42318]"
                    : "border border-[#fde68a] bg-[#fffbeb] text-[#92400e]"
              }`}
            >
              {feedback.text}
            </p>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] text-stone-500">
              Wilayah tercatat: <strong>{regionLabel}</strong> · Tanpa perlu
              login
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="cursor-pointer rounded-md bg-[#b42318] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#912018] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Mengirim..." : "Kirim laporan"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
