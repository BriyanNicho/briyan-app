import type { AffiliateProduct } from "./types";

export const affiliateProducts: AffiliateProduct[] = [];

export function getAllAffiliateProducts(): AffiliateProduct[] {
  return affiliateProducts;
}
