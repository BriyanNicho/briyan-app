import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/app/projects/types";

interface ProjectCardProps {
  project: ProjectItem;
  headingLevel?: "h2" | "h3";
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function getDisplayHost(url?: string): string {
  if (!url) return "preview";
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function ProjectCard({
  project,
  headingLevel = "h3",
}: ProjectCardProps) {
  const Heading = headingLevel;
  const formattedDate = dateFormatter.format(
    new Date(`${project.date}T00:00:00Z`)
  );
  const displayHost = getDisplayHost(project.demoUrl);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 hover:shadow-[8px_8px_20px_-2px_rgba(37,99,235,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-blue-400/60 dark:hover:shadow-[8px_8px_24px_-2px_rgba(59,130,246,0.4)]">
      <Link
        href={`/projects/${project.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
      >
        {/* Visual web preview (Cara 1: screenshot statis + bingkai browser) */}
        <div className="border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
          <div
            aria-hidden="true"
            className="flex items-center gap-1.5 border-b border-neutral-200/80 px-3 py-2 dark:border-neutral-800"
          >
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="ml-2 truncate font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
              {displayHost}
            </span>
          </div>

          <div className="relative aspect-video w-full overflow-hidden">
            {project.image ? (
              <Image
                src={project.image}
                alt={`Preview tampilan ${project.title}`}
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-neutral-900 via-neutral-800 to-blue-950 p-4 text-white"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
                  {project.stack[0] ?? "Web App"}
                </span>
                <div>
                  <p className="line-clamp-1 text-sm font-semibold text-neutral-100">
                    {project.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-neutral-400">
                    Screenshot belum tersedia
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <time
            dateTime={project.date}
            className="font-mono text-xs text-neutral-500 dark:text-neutral-400"
          >
            {formattedDate}
          </time>

          <Heading className="mt-2 text-lg font-semibold text-neutral-900 group-hover:text-blue-600 dark:text-neutral-100 dark:group-hover:text-blue-400">
            {project.title}
          </Heading>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {project.description}
          </p>

          <ul
            className="mt-4 flex flex-wrap gap-2"
            aria-label={`Teknologi pada ${project.title}`}
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}
