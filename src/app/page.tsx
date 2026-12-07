export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-24 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="w-full max-w-xl space-y-6 text-center">
        <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          Inisialisasi Project
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Urusin
        </h1>
        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          Panduan &amp; checklist birokrasi interaktif untuk membantu masyarakat
          Indonesia mengurus dokumen resmi tanpa bingung dan bolak-balik.
        </p>
      </div>
    </main>
  );
}
