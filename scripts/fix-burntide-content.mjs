import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const { data: current, error: fetchError } = await supabase
  .from("products")
  .select("editorial,pros,cons")
  .eq("slug", "burntide")
  .maybeSingle();
if (fetchError || !current) throw new Error(fetchError?.message ?? "not found");

// 1. What We Found: replace the 3 purchase-related findings (guarantee, package size,
// bonuses -- indices 3-5, cards "04"-"06") with real formula findings drawn from the
// product's own (already-tightened) science content -- not invented.
const key_findings = [...current.editorial.key_findings];
key_findings[3] = "Apple Cider Vinegar has been studied for reducing post-meal blood sugar spikes";
key_findings[4] = "BHB Salts support the body's ability to use fat as a fuel source during low-carb phases";
key_findings[5] =
  "ACV and BHB work through complementary metabolic mechanisms — blood sugar regulation and fat utilization";

// 4. Benefits: 5 -> 6, adding a real, previously-uncovered angle (ACV's blood-sugar effect,
// distinct from the existing appetite/cravings benefit) so the grid is a clean 3x2.
const benefits = [
  ...current.editorial.benefits,
  "May help reduce blood sugar spikes after meals",
];

const editorial = { ...current.editorial, key_findings, benefits };

// 6. Cons: the "exclusively through the official website" line is a selling point framed
// as a limitation, not a real reason to look elsewhere -- drop it rather than just
// reordering it, since it isn't a genuine con either way.
const cons = current.cons.filter(
  (c) => !c.startsWith("Available exclusively through the official website"),
);

const { error } = await supabase.from("products").update({ editorial, cons }).eq("slug", "burntide");
console.log("burntide", error ? `ERROR: ${error.message}` : "OK", { finalConsCount: cons.length, finalBenefitsCount: benefits.length });
