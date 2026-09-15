/** Every published product's display name, for turning cross-references in editorial prose
 * (e.g. "...compared to Ikaria Lean Belly Juice...") into links to that product's review.
 * Shared between the review-page prose renderer and the article-page renderer. */
export const PRODUCT_LINKS = [
  { name: "Ikaria Lean Belly Juice", slug: "ikaria-lean-belly-juice" },
  { name: "Nagano Tonic", slug: "nagano-tonic" },
  { name: "KeySlim Drops", slug: "keyslim-drops" },
  { name: "Burntide", slug: "burntide" },
  { name: "GLP-1 Plus", slug: "glp-1-plus" },
  { name: "ElectroSlim", slug: "electroslim" },
  { name: "Leptozan", slug: "leptozan" },
  { name: "BellyFlush", slug: "bellyflush" },
  { name: "Gluco6", slug: "gluco6" },
  { name: "Ignitra", slug: "ignitra" },
] as const;
