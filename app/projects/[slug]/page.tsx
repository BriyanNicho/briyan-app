import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/app/projects/data";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Tidak Ditemukan | Briyan Nicho Saputra",
    };
  }

  return {
    title: `${project.title} | Briyan Nicho Saputra`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const formattedDate = dateFormatter.format(
    new Date(`${project.date}T00:00:00Z`)
  );

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Navigasi project" className="mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-50 px-3.5 py-1.5 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-blue-400/40 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:border-blue-400 dark:hover:bg-blue-500 dark:hover:text-white"
        >
          <span aria-hidden="true">←</span>
          <span>Kembali ke semua project</span>
        </Link>
      </nav>

      <header className="mb-8">
        <time
          dateTime={project.date}
          className="font-mono text-sm text-neutral-500 dark:text-neutral-400"
        >
          {formattedDate}
        </time>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.description}
        </p>

        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label="Teknologi yang digunakan"
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
            >
              {tech}
            </li>
          ))}
        </ul>

        {(project.demoUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
              >
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900"
              >
                Source Code
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <div className="mb-10 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <div
            aria-hidden="true"
            className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3.5 py-2.5 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            {project.demoUrl && (
              <span className="ml-2 truncate font-mono text-xs text-neutral-500 dark:text-neutral-400">
                {project.demoUrl}
              </span>
            )}
          </div>

          <div className="relative aspect-video w-full">
            <Image
              src={project.image}
              alt={`Screenshot tampilan ${project.title}`}
              width={1280}
              height={720}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      )}

      <div className="max-w-3xl space-y-5 text-base leading-8 text-neutral-800 dark:text-neutral-200">
        {project.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
