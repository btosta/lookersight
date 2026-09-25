import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Fills in missing editorial fields on AbundRX that cause the review page
// to look visually incomplete compared to other reviews:
//   - score_breakdown (the 4-panel sub-score grid in the hero score block)
//   - verdict_label  (badge next to score + Verdict row in Quick Overview)
//   - benefits       (the BenefitsGrid section)
// Usage: node scripts/update-abundrx-score-and-benefits.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const updates = {
  verdict_label: "Recommended",
  score_breakdown: [
    { label: "Legitimacy", score: 8.0 },
    { label: "Pricing",    score: 8.5 },
    { label: "Process",    score: 7.0 },
    { label: "Transparency", score: 5.5 },
  ],
  benefits: [
    "Compounded semaglutide from $99/month — one of the most affordable entry points in the GLP-1 telehealth market",
    "$120 first-month discount applied automatically through the quiz",
    "LegitScript certified service with named, licensed medical providers",
    "Two medication options: semaglutide (GLP-1) and tirzepatide (GLP-1 + GIP dual pathway)",
    "No clinic visit required — fully online intake, provider review, and home delivery",
    "Ongoing provider support included — not a one-and-done prescription",
  ],
};

if (process.argv.includes("--dry")) {
  console.log("DRY RUN — editorial fields to merge:");
  console.log(JSON.stringify(updates, null, 2));
  process.exit(0);
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

// SELECT first so we can merge into the existing editorial object
const { data: current, error: fetchErr } = await supabase
  .from("products")
  .select("editorial")
  .eq("slug", "abundrx")
  .single();
if (fetchErr) throw fetchErr;

const editorial = { ...current.editorial, ...updates };

const { error } = await supabase
  .from("products")
  .update({ editorial }, { count: "exact" })
  .eq("slug", "abundrx");
if (error) throw error;

console.log("Updated AbundRX editorial: score_breakdown, verdict_label, benefits");
