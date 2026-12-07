import Link from "next/link";
import { UrusinLogo } from "@/components/Icons";
import { MobileNav } from "@/components/MobileNav";
import { RegionPicker } from "@/components/RegionPicker";
import { getAllRegions } from "@/lib/repository";

export async function SiteHeader() {
  const regions = await getAllRegions();

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#e5e3dc] bg-[#faf9f5]/95 backdrop-blur-xs">
      <div className="relative mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold tracking-tight text-stone-900"
          >
            <UrusinLogo className="h-7 w-7 shrink-0" />
            <span className="text-base">Urusin</span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-5 text-sm text-stone-600 md:flex"
          >
            <Link
              href="/#daftar-layanan"
              className="transition-colors hover:text-stone-900"
            >
              Layanan Dokumen
            </Link>
            <Link
              href="/#situasi-hidup"
              className="transition-colors hover:text-stone-900"
            >
              Situasi Hidup
            </Link>
            <Link
              href="/layanan/cara-menjadi-wni"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#b42318]"
            >
              <span>Cara Jadi WNI</span>
              <span className="rounded bg-[#fef3f2] px-1.5 py-0.5 text-[10px] font-semibold text-[#b42318]">
                Spesial
              </span>
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <RegionPicker regions={regions} compact />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
