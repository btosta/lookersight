import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

/**
 * The flat-list Ingredients layout (components/review/ingredients.tsx) always features
 * whichever ingredient is FIRST in the array as the full-width card. Moves each product's
 * most differentiating ingredient to index 0. Ikaria (Fucoxanthin), GLP-1 Plus (GlucoVantage®),
 * ElectroSlim (Sukre™) and Gluco6 (Sukre™) are already first -- no change needed there.
 */
const FLAT_FEATURE_TARGETS = {
  "nagano-tonic": "Ashwagandha",
  ignitra: "Berberine HCL",
  burntide: "Calcium Beta-Hydroxybutyrate", // representative of the BHB Salts group
  bellyflush: "Triphala Extract",
  leptozan: "Ionic Selenium",
};

for (const [slug, targetName] of Object.entries(FLAT_FEATURE_TARGETS)) {
  const { data: current, error: fetchError } = await supabase
    .from("products")
    .select("ingredients")
    .eq("slug", slug)
    .maybeSingle();
  if (fetchError || !current) {
    console.error(slug, "FETCH ERROR", fetchError);
    continue;
  }
  const list = current.ingredients;
  const idx = list.findIndex((ing) => (typeof ing === "string" ? ing : ing.name) === targetName);
  if (idx === -1) {
    console.error(slug, `NOT FOUND: "${targetName}"`);
    continue;
  }
  if (idx === 0) {
    console.log(slug, "already featured, no change");
    continue;
  }
  const reordered = [list[idx], ...list.slice(0, idx), ...list.slice(idx + 1)];
  const { error } = await supabase.from("products").update({ ingredients: reordered }).eq("slug", slug);
  console.log(slug, error ? `ERROR: ${error.message}` : `featured "${targetName}"`);
}

// KeySlim Drops uses the sectioned/staged layout, which has no full-width "featured" card
// mechanism -- the closest available prominence is ordering L-Carnitine and Forskolin first
// within Stage 2, since they're the requested "Stage 2 anchor" pair.
{
  const { data: current } = await supabase
    .from("products")
    .select("ingredients")
    .eq("slug", "keyslim-drops")
    .maybeSingle();
  const list = current.ingredients;
  const stage2Names = ["L-Carnitine", "Forskolin"];
  const stage2Start = list.findIndex((ing) => ing.section?.includes("Stage 2"));
  const stage2End = list.findIndex((ing) => ing.section?.includes("Stage 3"));
  const stage2 = list.slice(stage2Start, stage2End);
  const anchors = stage2Names.map((n) => stage2.find((ing) => ing.name === n)).filter(Boolean);
  const rest = stage2.filter((ing) => !stage2Names.includes(ing.name));
  const reorderedStage2 = [...anchors, ...rest];
  const reordered = [...list.slice(0, stage2Start), ...reorderedStage2, ...list.slice(stage2End)];
  const { error } = await supabase.from("products").update({ ingredients: reordered }).eq("slug", "keyslim-drops");
  console.log("keyslim-drops", error ? `ERROR: ${error.message}` : "Stage 2 reordered: L-Carnitine + Forskolin first");
}
