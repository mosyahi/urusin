import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t border-[#e5e3dc] bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="sm:col-span-2 space-y-2.5">
            <div className="flex items-center gap-2 font-semibold text-stone-900">
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#b42318] text-[11px] font-bold text-white"
              >
                U
              </span>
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
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
