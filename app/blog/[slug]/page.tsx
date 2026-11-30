import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPostBySlug } from "@/app/blog/data";
import { PostMeta } from "@/components/blog/PostMeta";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artikel Tidak Ditemukan | Briyan Nicho Saputra",
    };
  }

  return {
    title: `${post.title} | Briyan Nicho Saputra`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

async function BlogPostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Navigasi artikel" className="mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <span aria-hidden="true">←</span>
          <span>Kembali ke semua artikel</span>
        </Link>
      </nav>

      <header className="mb-8">
        <PostMeta date={post.date} readingTime={post.readingTime} />
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          {post.excerpt}
        </p>

        {post.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topik artikel">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      {post.cover && (
        <Image
          src={post.cover}
          alt={post.title}
          width={1200}
          height={630}
          priority
          className="mb-8 aspect-video w-full rounded-xl object-cover"
        />
      )}

      <div className="space-y-5 text-base leading-8 text-neutral-800 dark:text-neutral-200">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-3xl px-4 py-12 text-sm text-neutral-500 sm:px-6 lg:px-8">
          Memuat artikel...
        </div>
      }
    >
      <BlogPostContent params={params} />
    </Suspense>
  );
}
