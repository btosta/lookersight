/**
 * Shared parsing helpers for the review page. Product editorial copy (written across all
 * 10 products) consistently uses a "Label — explanation" paragraph shape for findings,
 * science pathways, etc. These helpers extract structure that's already implicit in real
 * copy -- they never invent text, only reorganize what's there. Every helper degrades
 * gracefully (returns the whole string as one part) when a paragraph doesn't match the
 * pattern, since not all products' copy follows it identically.
 */

export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** "Fat oxidation — through X, Y." -> { title: "Fat oxidation", body: "through X, Y." } */
export function splitOnDash(text: string): { title: string; body: string | null } {
  const match = text.match(/^(.+?)\s+—\s+([\s\S]+)$/);
  if (!match) return { title: text, body: null };
  return { title: match[1], body: match[2] };
}

/** Pulls "30-day supply" / "30 day supply" out of FAQ copy, e.g. for Quick Overview + cost-per-day. */
export function findSupplyDays(faq: { question: string; answer: string }[] | undefined): number | null {
  if (!faq) return null;
  for (const item of faq) {
    const match = item.answer.match(/(\d+)[\s-]?day supply/i);
    if (match) return parseInt(match[1], 10);
  }
  return null;
}
