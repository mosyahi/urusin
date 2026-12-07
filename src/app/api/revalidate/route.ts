import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CACHE_TAGS } from "@/lib/repository";

const ALLOWED_TAGS = new Set<string>(Object.values(CACHE_TAGS));

/**
 * Endpoint opsional untuk menyegarkan cache Next.js secara instan setelah
 * admin memperbarui data layanan/daerah di Supabase (bisa dipanggil lewat Database Webhook).
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "REVALIDATE_SECRET belum dikonfigurasi." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : request.headers.get("x-revalidate-secret")?.trim();

  if (!token || token !== secret) {
    return NextResponse.json(
      { ok: false, error: "Tidak memiliki izin." },
      { status: 401 }
    );
  }

  let requestedTag: string = CACHE_TAGS.catalog;
  try {
    const body = (await request.json()) as { tag?: string };
    if (body?.tag && ALLOWED_TAGS.has(body.tag)) {
      requestedTag = body.tag;
    }
  } catch {
    // Jika body kosong, revalidate seluruh katalog
  }

  revalidateTag(requestedTag, "max");

  return NextResponse.json({
    ok: true,
    revalidated: requestedTag,
  });
}
