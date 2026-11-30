import type { Metadata } from "next";
import { getAllProjects } from "@/app/projects/data";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Projects | Briyan Nicho Saputra",
  description:
    "Kumpulan proyek web dan eksplorasi antarmuka yang pernah dibangun oleh Briyan Nicho Saputra.",
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  return (
    <section
      aria-labelledby="projects-page-heading"
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <header className="mb-10 max-w-2xl">
        <h1
          id="projects-page-heading"
          className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100"
        >
          Projects
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          Daftar lengkap proyek yang sedang dan pernah saya kerjakan, diurutkan
          dari yang terbaru.
        </p>
      </header>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allProjects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </section>
  );
}
