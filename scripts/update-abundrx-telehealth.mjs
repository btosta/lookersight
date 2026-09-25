import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Updates the AbundRX product row with product_type and telehealth-specific fields.
// Requires migration 0010_product_type.sql to be applied first.
// Usage: node scripts/update-abundrx-telehealth.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const fields = {
  product_type: "telehealth",
  image_url: "/images/reviews/abundrx-hero.webp",
  subscription_plans: [
    { plan: "Semaglutide", price: "$99/month", notes: "Once-weekly, GLP-1 pathway" },
    { plan: "Tirzepatide", price: "$149/month", notes: "Once-weekly, GLP-1 + GIP dual pathway" },
  ],
  cta_url_secondary: "https://www.traceroutehub.com/2W8NHCFB/246CW5DR/?uid=5793",
  cta_text_secondary: "Learn More About AbundRX",
  who_its_for:
    "Best for adults with BMI ≥30 (or ≥27 with a weight-related condition) who want affordable, medically supervised GLP-1 access without a premium program. Not suitable for those who need brand-name medication or insurance coverage.",
};

if (process.argv.includes("--dry")) {
  console.log("DRY RUN — would update abundrx with:");
  console.log(JSON.stringify(fields, null, 2));
  process.exit(0);
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);
const { error, count } = await supabase
  .from("products")
  .update(fields, { count: "exact" })
  .eq("slug", "abundrx");
if (error) throw error;
console.log(`Updated ${count} row(s) for abundrx`);
