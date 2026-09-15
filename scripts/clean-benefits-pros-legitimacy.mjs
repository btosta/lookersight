import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const PURCHASE_RE = /guarantee|refund|money-back|bonus|bonuses|shipping|price point|per bottle|package|\$|value at/i;

/** Replacement benefits for products whose 6th benefit was a purchase-term (guarantee/trial
 * window) rather than a formula claim -- each pulls from an ingredient/mechanism already in
 * that product's own science/ingredients data but not yet reflected in its benefits list. */
const BENEFIT_REPLACEMENTS = {
  "glp-1-plus": {
    match: /guarantee/i,
    replacement:
      "GlucoVantage® is absorbed roughly 5x more effectively than standard Berberine — meaningfully more bioavailable than most blood sugar ingredients in this category",
  },
  ignitra: {
    match: /guarantee/i,
    replacement: "Riboflavin (Vitamin B2) supports the cellular energy production the other mechanisms depend on",
  },
  "nagano-tonic": {
    match: /guarantee/i,
    replacement:
      "Panax Ginseng contributes to both fat oxidation and gut health — one ingredient reinforcing two separate mechanisms",
  },
};

/** Extra pro added only where filtering out purchase-term pros would leave the product with
 * fewer pros than cons -- drawn from an ingredient/mechanism already in the product's own
 * data, not a new claim. */
const PRO_ADDITIONS = {
  burntide:
    "BHB Salts also deliver Magnesium and Sodium — supporting the electrolyte balance that often slips during low-carb dietary transitions",
};

/** Formula-focused replacements for the closing "Our take" paragraph of `legitimacy`, for
 * products where it currently talks about the guarantee/refund window instead of the
 * formula itself. */
const OUR_TAKE_REPLACEMENTS = {
  bellyflush:
    "The gut-weight connection is real and frequently ignored by supplements that only target appetite or thermogenesis. If bloating and sluggish digestion are part of your picture, BellyFlush addresses something most fat-loss formulas skip entirely.",
  ignitra:
    "Berberine and Glucomannan together represent two of the most clinically studied natural compounds in this category — pairing a well-evidenced blood sugar ingredient with an equally well-evidenced appetite-control fiber is a mechanistically sound combination, not just a marketing pairing.",
  "ikaria-lean-belly-juice":
    "Fucoxanthin is the real differentiator here — a marine carotenoid with growing research support that almost never appears in mainstream weight management formulas. Paired with Milk Thistle's liver-health angle, the formula addresses two pathways most competitors skip entirely.",
  "nagano-tonic":
    "The adaptogenic angle is real and underserved. If stress and cortisol are part of your picture, this formula addresses something most supplements don't touch.",
};

function splitParagraphs(text) {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

const { data: products } = await supabase.from("products").select("slug,pros,editorial").order("slug");

for (const p of products) {
  const updates = {};
  let changed = false;

  // Benefits: drop purchase-term items, optionally replace to hold the grid at 6.
  const benefits = p.editorial?.benefits ?? [];
  const cleanedBenefits = benefits.filter((b) => !PURCHASE_RE.test(b));
  if (cleanedBenefits.length !== benefits.length) {
    const repl = BENEFIT_REPLACEMENTS[p.slug];
    const finalBenefits = repl ? [...cleanedBenefits, repl.replacement] : cleanedBenefits;
    updates.editorial = { ...(updates.editorial ?? p.editorial), benefits: finalBenefits };
    changed = true;
    console.log(p.slug, `benefits: ${benefits.length} -> ${finalBenefits.length}`);
  }

  // Pros: drop purchase-term items, add back one real pro only where it's listed above.
  const pros = p.pros ?? [];
  const cleanedPros = pros.filter((pro) => !PURCHASE_RE.test(pro));
  if (cleanedPros.length !== pros.length) {
    const addition = PRO_ADDITIONS[p.slug];
    const finalPros = addition ? [...cleanedPros, addition] : cleanedPros;
    updates.pros = finalPros;
    changed = true;
    console.log(p.slug, `pros: ${pros.length} -> ${finalPros.length}`);
  }

  // Legitimacy "Our take": swap the guarantee-focused closing paragraph for a formula-focused one.
  const legitimacy = p.editorial?.legitimacy;
  const takeReplacement = OUR_TAKE_REPLACEMENTS[p.slug];
  if (legitimacy && takeReplacement) {
    const paragraphs = splitParagraphs(legitimacy);
    paragraphs[paragraphs.length - 1] = takeReplacement;
    updates.editorial = { ...(updates.editorial ?? p.editorial), legitimacy: paragraphs.join("\n\n") };
    changed = true;
    console.log(p.slug, "legitimacy: our take rewritten");
  }

  if (!changed) {
    console.log(p.slug, "no change needed");
    continue;
  }

  const { error } = await supabase.from("products").update(updates).eq("slug", p.slug);
  if (error) console.error(p.slug, "ERROR", error.message);
}
