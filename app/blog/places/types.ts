export interface PlaceReview {
  slug: string;
  name: string;
  category: string;
  city: string;
  rating: number;
  priceRange: string;
  visitedAt: string;
  summary: string;
  highlights: string[];
  review: string[];
  mapsUrl: string;
}
