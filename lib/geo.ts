/**
 * Cloudflare sets cf-ipcountry and Vercel sets x-vercel-ip-country (both ISO
 * 3166-1 alpha-2) on every request at the edge, based on the visitor's IP.
 * Checking both keeps this working regardless of host. Falls back to null
 * locally or off either platform.
 */
export function resolveCountry(headers: Headers): string | null {
  const country =
    headers.get("cf-ipcountry")?.toUpperCase() ?? headers.get("x-vercel-ip-country")?.toUpperCase();
  return country && country !== "XX" ? country : null;
}
