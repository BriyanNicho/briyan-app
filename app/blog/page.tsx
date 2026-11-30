import type { Metadata } from "next";
import { getAllPosts } from "@/app/blog/data";
import { BlogCard } from "@/components/blog/BlogCard";
import { UnderDevelopment } from "@/components/blog/UnderDevelopment";

export const metadata: Metadata = {
  title: "Tips | Blog | Briyan Nicho Saputra",
  description:
    "Tips dan tulisan seputar pengembangan frontend, Next.js, TypeScript, dan ekosistem web modern.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <section
      aria-labelledby="blog-heading"
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <header className="mb-10 max-w-2xl">
        <h1
          id="blog-heading"
          className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100"
        >
          Tips &amp; Notes
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          Tulisan singkat dan tips praktis tentang frontend development,
          arsitektur Next.js, dan pengalaman membangun antarmuka web modern.
        </p>
      </header>

      {posts.length === 0 ? (
        <UnderDevelopment section="Tips & Notes" />
      ) : (
        <ul className="grid gap-8 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
