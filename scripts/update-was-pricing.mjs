import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

// Keyed by current total_price so each entry only touches the tier it actually matches.
// BurnTide's "2 bottles $158" entry from the source data has no matching tier (BurnTide's
// first tier is "1 Bottle" $79, not "2 Bottles" $158) and is deliberately omitted here.
const wasSaveByTotal = {
  burntide: { 207: { was: 447, save: 240 }, 294: { was: 894, save: 600 } },
  "glp-1-plus": { 214.95: { was: 299.85, save: 84.9 }, 399.9: { was: 599.7, save: 199.8 } },
  leptozan: { 158: { was: 358, save: 200 }, 207: { was: 537, save: 330 }, 294: { was: 1074, save: 780 } },
  bellyflush: { 59: { was: 118, save: 59 }, 147: { was: 294, save: 147 }, 198: { was: 396, save: 198 } },
  gluco6: { 138: { was: 276, save: 138 }, 147: { was: 294, save: 147 }, 234: { was: 588, save: 354 } },
  "ikaria-lean-belly-juice": {
    69: { was: 179, save: 110 },
    177: { was: 537, save: 360 },
    234: { was: 1074, save: 840 },
  },
  "keyslim-drops": { 79: { was: 99, save: 20 }, 177: { was: 297, save: 120 }, 294: { was: 594, save: 300 } },
  "nagano-tonic": { 79: { was: 127, save: 48 }, 177: { was: 381, save: 204 }, 234: { was: 762, save: 528 } },
  ignitra: { 158: { was: 358, save: 200 }, 207: { was: 537, save: 330 }, 294: { was: 1074, save: 780 } },
  // electroslim intentionally omitted: no "was" pricing given.
};

// These two tiers had a "(was $X)" note baked into the name before this field existed.
const nameCleanup = {
  "1 Bottle (was $99)": "1 Bottle",
  "1 Bottle (was $127)": "1 Bottle",
};

const { data: products, error: fetchError } = await supabase
  .from("products")
  .select("slug,pricing")
  .in("slug", Object.keys(wasSaveByTotal));
if (fetchError) throw fetchError;

const results = [];
for (const product of products) {
  const map = wasSaveByTotal[product.slug];
  const updatedPricing = product.pricing.map((tier) => {
    const match = map[tier.total_price];
    const name = nameCleanup[tier.name] ?? tier.name;
    if (!match) return { ...tier, name };
    return { ...tier, name, original_total_price: match.was, savings: match.save };
  });

  const { error } = await supabase.from("products").update({ pricing: updatedPricing }).eq("slug", product.slug);
  results.push({ slug: product.slug, error: error?.message, pricing: updatedPricing });
}

console.log(JSON.stringify(results, null, 2));
