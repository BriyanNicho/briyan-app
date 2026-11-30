import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/app/blog/types";
import { PostMeta } from "@/components/blog/PostMeta";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950">
      <Link
        href={`/blog/${post.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
      >
        {post.cover ? (
          <Image
            src={post.cover}
            alt={post.title}
            width={640}
            height={360}
            className="aspect-video w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex aspect-video w-full items-end bg-gradient-to-br from-neutral-900 via-neutral-800 to-blue-950 p-5"
          >
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
              {post.tags[0] ?? "Article"}
            </span>
          </div>
        )}

        <div className="flex flex-1 flex-col p-5">
          <PostMeta date={post.date} readingTime={post.readingTime} />
          <h2 className="mt-2 text-xl font-semibold text-neutral-900 group-hover:text-blue-600 dark:text-neutral-100 dark:group-hover:text-blue-400">
            {post.title}
          </h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {post.excerpt}
          </p>

          {post.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topik artikel">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </article>
  );
}
