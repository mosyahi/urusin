/**
 * Client PostgREST Supabase ultra-ringan berbasis native `fetch` (0 dependensi npm tambahan).
 * Jika env Supabase belum diisi, seluruh pembacaan otomatis fallback ke data statis lokal.
 */

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

function getBaseConfig(): { url: string; anonKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export async function supabaseSelect<T>(
  table: string,
  query: string
): Promise<T[] | null> {
  const config = getBaseConfig();
  if (!config) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(`${config.url}/rest/v1/${table}?${query}`, {
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    if (!res.ok) return null;
    const data: unknown = await res.json();
    return Array.isArray(data) ? (data as T[]) : null;
  } catch {
    // Fallback aman ke data lokal bila jaringan lambat atau Supabase free-tier sedang paused
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function supabaseInsert(
  table: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; status: number }> {
  const config = getBaseConfig();
  if (!config) return { ok: false, status: 503 };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(`${config.url}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false, status: 504 };
  } finally {
    clearTimeout(timeout);
  }
}
