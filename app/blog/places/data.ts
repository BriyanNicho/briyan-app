import type { PlaceReview } from "./types";

export const placeReviews: PlaceReview[] = [];

export function getAllPlaces(): PlaceReview[] {
  return [...placeReviews].sort((a, b) =>
    b.visitedAt.localeCompare(a.visitedAt)
  );
}

export function getPlaceBySlug(slug: string): PlaceReview | undefined {
  return placeReviews.find((place) => place.slug === slug);
}
