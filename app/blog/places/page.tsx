import type { Metadata } from "next";
import { getAllPlaces } from "@/app/blog/places/data";
import { PlaceCard } from "@/components/blog/PlaceCard";
import { UnderDevelopment } from "@/components/blog/UnderDevelopment";

export const metadata: Metadata = {
  title: "Places | Blog | Briyan Nicho Saputra",
  description:
    "Catatan rating dan ulasan tempat favorit untuk bekerja, ngopi, dan kuliner.",
};

export default function PlacesPage() {
  const places = getAllPlaces();

  return (
    <section
      aria-labelledby="places-heading"
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <header className="mb-10 max-w-2xl">
        <h1
          id="places-heading"
          className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100"
        >
          Places
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          Rating jujur dan ulasan singkat tempat-tempat yang pernah saya
          kunjungi—mulai dari coffee shop untuk WFC sampai kuliner favorit.
        </p>
      </header>

      {places.length === 0 ? (
        <UnderDevelopment section="Places" />
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {places.map((place) => (
            <li key={place.slug}>
              <PlaceCard place={place} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
