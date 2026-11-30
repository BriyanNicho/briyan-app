import Link from "next/link";

interface UnderDevelopmentProps {
  section: string;
}

export function UnderDevelopment({ section }: UnderDevelopmentProps) {
  return (
    <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50/70 px-6 py-12 text-center dark:border-neutral-700 dark:bg-neutral-900/40">
      <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 font-mono text-xs font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
        Dalam Pengembangan
      </span>
      <h2 className="mt-4 text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        Halaman {section} masih dalam pengembangan
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        Konten untuk bagian ini sedang disiapkan. Sementara itu, kamu bisa
        melihat proyek-proyek yang sedang saya kerjakan.
      </p>
      <div className="mt-6">
        <Link
          href="/projects"
          className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
        >
          Lihat Projects
        </Link>
      </div>
    </div>
  );
}
