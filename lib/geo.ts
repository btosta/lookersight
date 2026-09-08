/**
 * Vercel sets x-vercel-ip-country (ISO 3166-1 alpha-2) on every request at the edge,
 * based on the visitor's IP. Falls back to null locally or off-Vercel.
 */
export function resolveCountry(headers: Headers): string | null {
  const country = headers.get("x-vercel-ip-country")?.toUpperCase();
  return country || null;
}
