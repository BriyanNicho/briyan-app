import Link from "next/link";
import { SkillBadges } from "@/components/about/SkillBadges";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-neutral-200 dark:border-neutral-800"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="about-heading"
            className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-neutral-100"
          >
            About
          </h2>

          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-blue-400"
          >
            <span>Ingin lebih kenal aku?</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          Saya senang mengubah ide dan desain menjadi antarmuka web yang rapi,
          responsif, dan nyaman digunakan. Fokus utama saya adalah performa
          halaman, struktur komponen yang bersih, serta pengalaman pengguna di
          berbagai ukuran layar.
        </p>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Teknologi Utama
        </h3>
        <SkillBadges />
      </div>
    </section>
  );
}
