import Link from "next/link";
import { getLatestProjects } from "@/app/projects/data";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectsSection() {
  const latestProjects = getLatestProjects(3);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-neutral-100"
            >
              Latest Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-neutral-600 dark:text-neutral-400">
              Tiga proyek terbaru yang baru saja saya kerjakan.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-blue-400"
          >
            <span>Lihat semua project</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestProjects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
