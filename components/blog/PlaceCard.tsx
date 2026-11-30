import Link from "next/link";
import type { PlaceReview } from "@/app/blog/places/types";

interface PlaceCardProps {
  place: PlaceReview;
}

export function PlaceCard({ place }: PlaceCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {place.category} • {place.city}
          </span>
          <h2 className="mt-1.5 text-xl font-semibold text-neutral-900 dark:text-neutral-100">
            <Link
              href={`/blog/places/${place.slug}`}
              className="hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:hover:text-blue-400"
            >
              {place.name}
            </Link>
          </h2>
        </div>

        <span
          aria-label={`Rating ${place.rating.toFixed(1)} dari 5`}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
        >
          <span aria-hidden="true">★</span>
          <span>{place.rating.toFixed(1)}</span>
        </span>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {place.summary}
      </p>

      <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
        Kisaran harga: {place.priceRange}
      </p>

      <ul
        className="mt-4 flex flex-wrap gap-2"
        aria-label={`Keunggulan ${place.name}`}
      >
        {place.highlights.map((item) => (
          <li
            key={item}
            className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-neutral-100 pt-4 text-sm font-medium dark:border-neutral-900">
        <Link
          href={`/blog/places/${place.slug}`}
          className="text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-blue-400"
        >
          Baca ulasan
        </Link>
        <a
          href={place.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 hover:text-neutral-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
