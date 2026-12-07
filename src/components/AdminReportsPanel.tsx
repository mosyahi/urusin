"use client";

import Link from "next/link";
import { useCallback, useState, type FormEvent } from "react";
import { ExternalLinkIcon } from "@/components/Icons";

interface AdminReport {
  id: string;
  service_slug: string;
  region_code: string;
  report_type: string;
  message: string;
  source_url: string | null;
  status: "pending" | "reviewed" | "applied" | "rejected";
  created_at: string;
}

const TOKEN_STORAGE_KEY = "urusin:admin:token";

const STATUS_TABS = [
  { value: "pending", label: "Pending" },
  { value: "reviewed", label: "Ditinjau" },
  { value: "applied", label: "Diterapkan" },
  { value: "rejected", label: "Ditolak" },
  { value: "all", label: "Semua" },
] as const;

const REPORT_TYPE_LABELS: Record<string, string> = {
  aturan_berubah: "Aturan berubah",
  tarif_berubah: "Tarif berbeda",
  tips_lapangan: "Tips lapangan",
  tautan_rusak: "Tautan rusak",
};

function readSessionToken(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function AdminReportsPanel() {
  const [tokenInput, setTokenInput] = useState<string>(() => readSessionToken());
  const [activeToken, setActiveToken] = useState<string>(() =>
    readSessionToken()
  );
  const [statusFilter, setStatusFilter] = useState<string>("pending");
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [revalidating, setRevalidating] = useState(false);
  const [notice, setNotice] = useState<{
    kind: "error" | "success";
    text: string;
  } | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  const loadReports = useCallback(
    async (token: string, status: string) => {
      setLoading(true);
      setNotice(null);
      try {
        const res = await fetch(
          `/api/admin/reports?status=${encodeURIComponent(status)}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = (await res.json()) as {
          ok?: boolean;
          reports?: AdminReport[];
          error?: string;
        };

        if (!res.ok || !data.ok) {
          setNotice({
            kind: "error",
            text: data.error ?? "Gagal memuat daftar laporan.",
          });
          if (res.status === 401) {
            setActiveToken("");
            try {
              window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
            } catch {
              // ignore
            }
          }
          return;
        }

        setReports(data.reports ?? []);
        setActiveToken(token);
        setHasLoaded(true);
        try {
          window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
        } catch {
          // ignore
        }
      } catch {
        setNotice({
          kind: "error",
          text: "Tidak dapat menghubungi API moderasi.",
        });
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) return;
    await loadReports(trimmed, statusFilter);
  };

  const handleChangeTab = async (nextStatus: string) => {
    setStatusFilter(nextStatus);
    if (activeToken) {
      await loadReports(activeToken, nextStatus);
    }
  };

  const handleUpdateStatus = async (
    id: string,
    nextStatus: AdminReport["status"]
  ) => {
    if (!activeToken) return;
    setNotice(null);

    try {
      const res = await fetch("/api/admin/reports", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${activeToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setNotice({
          kind: "error",
          text: data.error ?? "Gagal mengubah status laporan.",
        });
        return;
      }

      setReports((prev) =>
        statusFilter === "all"
          ? prev.map((row) =>
              row.id === id ? { ...row, status: nextStatus } : row
            )
          : prev.filter((row) => row.id !== id)
      );
      setNotice({
        kind: "success",
        text: `Status laporan diperbarui menjadi "${nextStatus}".`,
      });
    } catch {
      setNotice({
        kind: "error",
        text: "Terjadi kesalahan jaringan saat memperbarui status.",
      });
    }
  };

  const handleRevalidateCache = async () => {
    if (!activeToken) return;
    setRevalidating(true);
    setNotice(null);

    try {
      const res = await fetch("/api/admin/reports", {
        method: "POST",
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setNotice({
          kind: "error",
          text: data.error ?? "Gagal menyegarkan cache.",
        });
        return;
      }
      setNotice({
        kind: "success",
        text: data.message ?? "Cache katalog disegarkan.",
      });
    } catch {
      setNotice({
        kind: "error",
        text: "Gagal terhubung ke server saat menyegarkan cache.",
      });
    } finally {
      setRevalidating(false);
    }
  };

  const handleLogout = () => {
    setActiveToken("");
    setTokenInput("");
    setReports([]);
    setHasLoaded(false);
    setNotice(null);
    try {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e5e3dc] pb-5">
        <div>
          <p className="font-mono text-xs font-semibold text-[#b42318]">
            INTERNAL · MODERASI
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-stone-900">
            Moderasi Laporan Lapangan
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Tinjau masukan perubahan aturan, tarif, atau kanal daerah dari
            pengguna sebelum diperbarui di Supabase.
          </p>
        </div>

        {activeToken && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={revalidating}
              onClick={handleRevalidateCache}
              className="cursor-pointer rounded-md border border-[#d6d3c9] bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-stone-400 disabled:opacity-60"
            >
              {revalidating ? "Menyegarkan..." : "Segarkan cache katalog"}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="cursor-pointer rounded-md border border-transparent px-2.5 py-1.5 text-xs text-stone-500 hover:text-stone-900"
            >
              Keluar
            </button>
          </div>
        )}
      </header>

      {!activeToken || !hasLoaded ? (
        <form
          onSubmit={handleLogin}
          className="mt-6 max-w-md space-y-4 rounded-lg border border-[#e5e3dc] bg-white p-5"
        >
          <div>
            <label className="block text-sm font-medium text-stone-900">
              Token Admin{" "}
              <code className="font-mono text-xs font-normal text-stone-500">
                (ADMIN_TOKEN)
              </code>
            </label>
            <p className="mt-0.5 text-xs text-stone-500">
              Disimpan sementara hanya pada sesi tab browser ini (sessionStorage).
            </p>
            <input
              type="password"
              required
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Masukkan token admin..."
              className="mt-2 w-full rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-3 py-2 text-sm text-stone-900 focus:border-[#b42318] focus:bg-white focus:outline-none"
            />
          </div>

          {notice && (
            <p
              className={`rounded-md px-3 py-2 text-xs ${
                notice.kind === "error"
                  ? "border border-[#fecdca] bg-[#fef3f2] text-[#b42318]"
                  : "border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]"
              }`}
            >
              {notice.text}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer rounded-md bg-[#b42318] px-4 py-2 text-xs font-medium text-white hover:bg-[#912018] disabled:opacity-60"
          >
            {loading ? "Memeriksa..." : "Buka daftar laporan"}
          </button>
        </form>
      ) : (
        <section className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => handleChangeTab(tab.value)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    statusFilter === tab.value
                      ? "bg-stone-900 text-white"
                      : "bg-[#f3f1ea] text-stone-700 hover:bg-[#e7e4da]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => loadReports(activeToken, statusFilter)}
              disabled={loading}
              className="cursor-pointer text-xs font-medium text-[#b42318] hover:underline"
            >
              {loading ? "Memuat..." : "Muat ulang"}
            </button>
          </div>

          {notice && (
            <p
              className={`mt-4 rounded-md px-3 py-2 text-xs ${
                notice.kind === "error"
                  ? "border border-[#fecdca] bg-[#fef3f2] text-[#b42318]"
                  : "border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]"
              }`}
            >
              {notice.text}
            </p>
          )}

          {reports.length === 0 ? (
            <div className="mt-5 rounded-lg border border-dashed border-[#d6d3c9] bg-white p-8 text-center text-sm text-stone-500">
              Tidak ada laporan dengan status &ldquo;{statusFilter}&rdquo;.
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {reports.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-[#e5e3dc] bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/layanan/${item.service_slug}`}
                        className="font-mono font-semibold text-stone-900 hover:text-[#b42318] hover:underline"
                      >
                        {item.service_slug}
                      </Link>
                      <span>·</span>
                      <span className="rounded bg-[#f3f1ea] px-1.5 py-0.5 font-mono text-stone-700">
                        {item.region_code}
                      </span>
                      <span>·</span>
                      <span>
                        {REPORT_TYPE_LABELS[item.report_type] ??
                          item.report_type}
                      </span>
                    </div>
                    <time dateTime={item.created_at} className="font-mono">
                      {new Date(item.created_at).toLocaleString("id-ID")}
                    </time>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-stone-800">
                    {item.message}
                  </p>

                  {item.source_url && (
                    <a
                      href={item.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#b42318] hover:underline"
                    >
                      <span>{item.source_url}</span>
                      <ExternalLinkIcon className="h-3 w-3" />
                    </a>
                  )}

                  <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#f0eee8] pt-3 text-xs">
                    {(
                      [
                        { value: "reviewed", label: "Tandai Ditinjau" },
                        { value: "applied", label: "Sudah Diterapkan" },
                        { value: "rejected", label: "Tolak" },
                      ] as const
                    ).map((action) => (
                      <button
                        key={action.value}
                        type="button"
                        disabled={item.status === action.value}
                        onClick={() =>
                          handleUpdateStatus(item.id, action.value)
                        }
                        className="cursor-pointer rounded border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1 font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-white disabled:cursor-default disabled:opacity-40"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
