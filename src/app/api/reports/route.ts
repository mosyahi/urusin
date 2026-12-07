import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isSupabaseConfigured, supabaseInsert } from "@/lib/supabase-rest";

const ALLOWED_TYPES = new Set([
  "aturan_berubah",
  "tarif_berubah",
  "tips_lapangan",
  "tautan_rusak",
]);

interface ReportPayload {
  serviceSlug?: string;
  regionCode?: string;
  reportType?: string;
  message?: string;
  sourceUrl?: string;
  website?: string; // honeypot anti-bot
}

export async function POST(request: Request) {
  const limit = checkRateLimit("reports", getClientIp(request), 10, 600_000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Batas pengiriman laporan sementara tercapai. Silakan coba beberapa menit lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  let body: ReportPayload;
  try {
    body = (await request.json()) as ReportPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam: jika terisi bot, pura-pura sukses tanpa menyimpan
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "ignored" });
  }

  const serviceSlug = body.serviceSlug?.trim() ?? "";
  const regionCode = body.regionCode?.trim() || "nasional";
  const reportType = body.reportType?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const sourceUrl = body.sourceUrl?.trim() || null;

  if (!/^[a-z0-9-]+$/.test(serviceSlug) || !/^[a-z0-9-]+$/.test(regionCode)) {
    return NextResponse.json(
      { ok: false, error: "Kode layanan atau wilayah tidak valid." },
      { status: 400 }
    );
  }

  if (!ALLOWED_TYPES.has(reportType)) {
    return NextResponse.json(
      { ok: false, error: "Jenis laporan tidak dikenali." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 1500) {
    return NextResponse.json(
      { ok: false, error: "Isi laporan minimal 10 karakter dan maksimal 1500 karakter." },
      { status: 400 }
    );
  }

  if (sourceUrl && !/^https?:\/\/\S+$/i.test(sourceUrl)) {
    return NextResponse.json(
      { ok: false, error: "Tautan rujukan harus diawali http:// atau https://." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: true,
        mode: "static_preview",
        message:
          "Aplikasi berjalan dalam mode statis (belum tersambung Supabase). Laporan Anda sudah tervalidasi tetapi belum tersimpan ke database.",
      },
      { status: 202 }
    );
  }

  const result = await supabaseInsert("community_reports", {
    service_slug: serviceSlug,
    region_code: regionCode,
    report_type: reportType,
    message,
    source_url: sourceUrl,
    status: "pending",
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Gagal menyimpan laporan saat ini. Silakan coba beberapa saat lagi.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: "saved",
    message:
      "Terima kasih! Laporan pembaruan Anda sudah masuk antrean verifikasi.",
  });
}
