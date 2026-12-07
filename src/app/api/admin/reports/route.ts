import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CACHE_TAGS } from "@/lib/repository";
import {
  isSupabaseAdminConfigured,
  supabaseAdminPatch,
  supabaseAdminSelect,
} from "@/lib/supabase-rest";

const VALID_STATUSES = new Set(["pending", "reviewed", "applied", "rejected"]);
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface CommunityReportRow {
  id: string;
  service_slug: string;
  region_code: string;
  report_type: "aturan_berubah" | "tarif_berubah" | "tips_lapangan" | "tautan_rusak";
  message: string;
  source_url: string | null;
  status: "pending" | "reviewed" | "applied" | "rejected";
  created_at: string;
}

function isAuthorized(request: Request): { ok: boolean; reason?: string; status?: number } {
  const expected = process.env.ADMIN_TOKEN?.trim();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      reason:
        "ADMIN_TOKEN belum diatur di environment variable server (.env.local / Vercel).",
    };
  }

  const authHeader = request.headers.get("authorization");
  const provided = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  if (!provided) {
    return { ok: false, status: 401, reason: "Token admin diperlukan." };
  }

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, status: 401, reason: "Token admin tidak cocok." };
  }

  return { ok: true };
}

export async function GET(request: Request) {
  const auth = isAuthorized(request);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.reason },
      { status: auth.status }
    );
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "SUPABASE_SERVICE_ROLE_KEY dan NEXT_PUBLIC_SUPABASE_URL belum dikonfigurasi.",
      },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status")?.trim() ?? "pending";

  const filter =
    status !== "all" && VALID_STATUSES.has(status)
      ? `&status=eq.${encodeURIComponent(status)}`
      : "";

  const result = await supabaseAdminSelect<CommunityReportRow>(
    "community_reports",
    `select=id,service_slug,region_code,report_type,message,source_url,status,created_at&order=created_at.desc&limit=100${filter}`
  );

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "Gagal mengambil daftar laporan dari Supabase." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    reports: result.data,
  });
}

export async function PATCH(request: Request) {
  const auth = isAuthorized(request);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.reason },
      { status: auth.status }
    );
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "SUPABASE_SERVICE_ROLE_KEY dan NEXT_PUBLIC_SUPABASE_URL belum dikonfigurasi.",
      },
      { status: 503 }
    );
  }

  let body: { id?: string; status?: string };
  try {
    body = (await request.json()) as { id?: string; status?: string };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format payload tidak valid." },
      { status: 400 }
    );
  }

  const id = body.id?.trim() ?? "";
  const status = body.status?.trim() ?? "";

  if (!UUID_PATTERN.test(id)) {
    return NextResponse.json(
      { ok: false, error: "ID laporan tidak valid." },
      { status: 400 }
    );
  }

  if (!VALID_STATUSES.has(status)) {
    return NextResponse.json(
      { ok: false, error: "Status moderasi tidak valid." },
      { status: 400 }
    );
  }

  const result = await supabaseAdminPatch(
    "community_reports",
    `id=eq.${encodeURIComponent(id)}`,
    { status }
  );

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "Gagal memperbarui status laporan." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, id, status });
}

export async function POST(request: Request) {
  const auth = isAuthorized(request);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.reason },
      { status: auth.status }
    );
  }

  revalidateTag(CACHE_TAGS.catalog, "max");
  return NextResponse.json({
    ok: true,
    message: "Cache katalog Urusin berhasil ditandai untuk penyegaran.",
  });
}
