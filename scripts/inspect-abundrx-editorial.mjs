import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const { data, error } = await supabase
  .from("products")
  .select("editorial, pricing, pros, cons, ingredients, who_its_for, subscription_plans, competitor_comparison, cta_url_secondary, cta_text_secondary")
  .eq("slug", "abundrx")
  .single();
if (error) throw error;

console.log("=== editorial fields ===");
const e = data.editorial;
console.log("score_overall:", e?.score_overall);
console.log("score_breakdown:", JSON.stringify(e?.score_breakdown));
console.log("verdict_label:", e?.verdict_label);
console.log("key_findings:", JSON.stringify(e?.key_findings));
console.log("key_ingredients_summary:", e?.key_ingredients_summary);
console.log("benefits:", JSON.stringify(e?.benefits));
console.log("customer_feedback:", JSON.stringify(e?.customer_feedback));
console.log("faq length:", e?.faq?.length);
console.log("sources length:", e?.sources?.length);
console.log("related_products:", JSON.stringify(e?.related_products));
console.log("related_articles:", JSON.stringify(e?.related_articles));
console.log("\n=== product fields ===");
console.log("pricing:", JSON.stringify(data.pricing));
console.log("pros count:", data.pros?.length);
console.log("cons count:", data.cons?.length);
console.log("ingredients:", JSON.stringify(data.ingredients));
