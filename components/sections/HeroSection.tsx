import Link from "next/link";
import { CyberGridBackground } from "@/components/sections/CyberGridBackground";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-neutral-200 dark:border-neutral-800"
    >
      <CyberGridBackground />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <p className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400">
          Halo, saya
        </p>
        <h1
          id="hero-heading"
          className="mt-3 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-neutral-100"
        >
          Briyan Nicho Saputra
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          Frontend Developer dari Indonesia yang fokus membangun aplikasi web
          modern, cepat, dan mudah diakses menggunakan React, Next.js, dan
          TypeScript.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            Lihat Projects
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white/80 px-5 py-2.5 text-sm font-medium text-neutral-900 backdrop-blur-xs transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-700 dark:bg-neutral-950/80 dark:text-neutral-100 dark:hover:bg-neutral-900"
          >
            Baca Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
