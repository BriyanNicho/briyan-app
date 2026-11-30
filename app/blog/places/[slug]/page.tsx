import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPlaceBySlug } from "@/app/blog/places/data";

interface PlaceDetailPageProps {
  params: Promise<{ slug: string }>;
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export async function generateMetadata({
  params,
}: PlaceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    return {
      title: "Tempat Tidak Ditemukan | Briyan Nicho Saputra",
    };
  }

  return {
    title: `${place.name} (${place.rating.toFixed(1)}/5) | Briyan Nicho Saputra`,
    description: place.summary,
  };
}

async function PlaceDetailContent({ params }: PlaceDetailPageProps) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    notFound();
  }

  const visitedDate = dateFormatter.format(
    new Date(`${place.visitedAt}T00:00:00Z`)
  );

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Navigasi tempat" className="mb-8">
        <Link
          href="/blog/places"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <span aria-hidden="true">←</span>
          <span>Kembali ke semua tempat</span>
        </Link>
      </nav>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
          <span>{place.category}</span>
          <span aria-hidden="true">•</span>
          <span>{place.city}</span>
          <span aria-hidden="true">•</span>
          <time dateTime={place.visitedAt}>{visitedDate}</time>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100">
            {place.name}
          </h1>
          <span
            aria-label={`Rating ${place.rating.toFixed(1)} dari 5`}
            className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
          >
            <span aria-hidden="true">★</span>
            <span>{place.rating.toFixed(1)} / 5</span>
          </span>
        </div>

        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          {place.summary}
        </p>

        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
          Kisaran harga: <strong>{place.priceRange}</strong>
        </p>

        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label={`Keunggulan ${place.name}`}
        >
          {place.highlights.map((item) => (
            <li
              key={item}
              className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <a
            href={place.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            Buka di Google Maps{" "}
            <span aria-hidden="true" className="ml-1.5">
              ↗
            </span>
          </a>
        </div>
      </header>

      <div className="space-y-5 text-base leading-8 text-neutral-800 dark:text-neutral-200">
        {place.review.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

export default function PlaceDetailPage({ params }: PlaceDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-3xl px-4 py-12 text-sm text-neutral-500 sm:px-6 lg:px-8">
          Memuat ulasan tempat...
        </div>
      }
    >
      <PlaceDetailContent params={params} />
    </Suspense>
  );
}
