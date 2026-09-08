import type { Product } from "@/lib/types";

/**
 * Country-specific link if the product has one for the visitor's country,
 * otherwise the product's default link, otherwise null.
 */
export function resolveAffiliateLink(product: Product, countryCode: string | null): string | null {
  const perCountry = countryCode ? product.affiliate_links?.[countryCode] : undefined;
  return perCountry ?? product.default_affiliate_link ?? null;
}
