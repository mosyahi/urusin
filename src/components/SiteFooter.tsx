import Link from "next/link";
import { GitHubIcon, UrusinLogo } from "@/components/Icons";

export function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t border-[#e5e3dc] bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="space-y-2.5 sm:col-span-2">
            <div className="flex items-center gap-2 font-semibold text-stone-900">
              <UrusinLogo className="h-6 w-6 shrink-0" />
              <span>Urusin</span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-stone-600">
              Panduan dan checklist birokrasi independen untuk membantu warga
              Indonesia menyiapkan berkas dokumen resmi dengan lebih jelas dan
              transparan. Urusin bukan situs resmi pemerintah dan tidak memungut
              biaya apa pun.
            </p>
            <p className="text-xs text-stone-500">
              Checklist Anda disimpan langsung di browser perangkat ini
              (localStorage) tanpa perlu login.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-medium text-stone-900">Panduan Populer</p>
            <ul className="space-y-1.5 text-stone-600">
              <li>
                <Link
                  href="/layanan/ktp-elektronik"
                  className="hover:text-[#b42318] hover:underline"
                >
                  e-KTP (Baru / Hilang / Rusak)
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan/sim"
                  className="hover:text-[#b42318] hover:underline"
                >
                  SIM A &amp; SIM C
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan/paspor"
                  className="hover:text-[#b42318] hover:underline"
                >
                  Paspor RI (M-Paspor)
                </Link>
              </li>
              <li>
                <Link
                  href="/situasi/dompet-hilang"
                  className="hover:text-[#b42318] hover:underline"
                >
                  Panduan Dompet Hilang
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan/cara-menjadi-wni"
                  className="hover:text-[#b42318] hover:underline"
                >
                  Cara Menjadi WNI (UU 12/2006)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#f0eee8] pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 Urusin. Dibuat oleh{" "}
            <a
              href="https://github.com/mosyahi"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-stone-800 underline decoration-[#d6d3c9] underline-offset-2 transition-colors hover:text-[#b42318] hover:decoration-[#b42318]"
            >
              Moch Syarif Hidayat
            </a>
            .
          </p>

          <a
            href="https://github.com/mosyahi/urusin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-3 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-950"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Open Source Repository</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
