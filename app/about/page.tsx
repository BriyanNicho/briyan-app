import type { Metadata } from "next";
import Link from "next/link";
import { SkillBadges } from "@/components/about/SkillBadges";

export const metadata: Metadata = {
  title: "About | Briyan Nicho Saputra",
  description:
    "Kenali lebih dekat Briyan Nicho Saputra — Frontend Developer dari Indonesia, teknologi yang dikuasai, dan fokus pengembangan web.",
};

const focusAreas = [
  {
    title: "Frontend Engineering",
    description:
      "Membangun antarmuka web modern yang cepat, responsif, dan terstruktur menggunakan React, Next.js, TypeScript, serta CSS native maupun Tailwind.",
  },
  {
    title: "Full-Stack Fundamentals",
    description:
      "Terbiasa membangun API dengan Express.js, merancang basis data relasional di PostgreSQL, dan bekerja nyaman lewat workflow Terminal.",
  },
  {
    title: "Clean Code & Accessibility",
    description:
      "Menjaga struktur komponen tetap modular, semantik HTML rapi, dan antarmuka mudah digunakan di berbagai perangkat.",
  },
];

export default function AboutPage() {
  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-neutral-200 pb-10 dark:border-neutral-800">
        <p className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400">
          Tentang Saya
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100">
          Briyan Nicho Saputra
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          Saya adalah Frontend Developer dari Indonesia yang menikmati proses
          mengubah ide menjadi aplikasi web yang cepat, bersih, dan nyaman
          dipakai sehari-hari.
        </p>
      </header>

      <section
        aria-labelledby="story-heading"
        className="border-b border-neutral-200 py-10 dark:border-neutral-800"
      >
        <h2
          id="story-heading"
          className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100"
        >
          Sedikit Cerita
        </h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            Ketertarikan saya di pengembangan web dimulai dari rasa penasaran
            bagaimana sebuah halaman HTML dan CSS bisa berkembang menjadi
            aplikasi interaktif yang berguna bagi banyak orang.
          </p>
          <p>
            Saat ini saya banyak berfokus pada ekosistem JavaScript &amp;
            TypeScript modern—khususnya React dan Next.js—sambil terus
            memperdalam sisi backend dengan Express.js dan PostgreSQL agar bisa
            memahami alur aplikasi dari ujung ke ujung.
          </p>
          <p>
            Di luar ngoding, saya juga senang mencatat tips teknis, mengulas
            tempat nyaman untuk bekerja, dan berbagi perlengkapan yang membantu
            produktivitas di halaman{" "}
            <Link
              href="/blog"
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 dark:text-blue-400"
            >
              Blog
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        aria-labelledby="focus-heading"
        className="border-b border-neutral-200 py-10 dark:border-neutral-800"
      >
        <h2
          id="focus-heading"
          className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100"
        >
          Fokus &amp; Pendekatan Kerja
        </h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-3">
          {focusAreas.map((area) => (
            <li
              key={area.title}
              className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950"
            >
              <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {area.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills-heading" className="py-10">
        <h2
          id="skills-heading"
          className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100"
        >
          Teknologi yang Dikuasai
        </h2>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          Beberapa bahasa, framework, dan tool yang rutin saya gunakan:
        </p>
        <SkillBadges />

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            Lihat Projects
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900"
          >
            Jelajahi Blog
          </Link>
        </div>
      </section>
    </article>
  );
}
