"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/Icons";

const NAV_ITEMS = [
  {
    href: "/#daftar-layanan",
    label: "Layanan Dokumen (24)",
    hint: "e-KTP, KK, SKPWNI, SIM, Balik Nama, Paspor, SPT, Halal, Apostille, dll.",
  },
  {
    href: "/#situasi-hidup",
    label: "Situasi Hidup (10)",
    hint: "Dompet hilang, beli motor bekas, merantau, mulai UMKM, resign/PHK, dll.",
  },
  {
    href: "/layanan/cara-menjadi-wni",
    label: "Cara Menjadi WNI",
    hint: "Panduan resmi & valid UU 12/2006 (bukan cuma Timnas)",
    badge: "Spesial",
  },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#d6d3c9] bg-white p-1.5 text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
      >
        {open ? (
          <CloseIcon className="h-4 w-4" />
        ) : (
          <MenuIcon className="h-4 w-4" />
        )}
      </button>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu navigasi mobile"
          className="absolute right-0 left-0 top-14 border-b border-[#e5e3dc] bg-white px-4 py-3 shadow-md"
        >
          <ul className="divide-y divide-[#f0eee8]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 transition-colors hover:text-[#b42318]"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-stone-900">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="rounded bg-[#fef3f2] px-1.5 py-0.5 text-[10px] font-semibold text-[#b42318]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-stone-500">{item.hint}</p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
