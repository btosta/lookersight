import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Merges related_articles into AbundRX editorial and sets image_url.
// These use existing columns and do NOT require migration 0010.
// Usage: node scripts/update-abundrx-editorial.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const relatedArticles = [
  {
    slug: "compounded-semaglutide-vs-ozempic",
    label: "Compounded Semaglutide vs Ozempic: What’s the Difference?",
  },
  {
    slug: "how-to-get-glp1-prescription-online",
    label: "How to Get a GLP-1 Prescription Online: Step-by-Step Guide",
  },
];

if (process.argv.includes("--dry")) {
  console.log("DRY RUN — would update abundrx:");
  console.log(JSON.stringify({ image_url: "/images/reviews/abundrx-hero.webp", "editorial.related_articles": relatedArticles }, null, 2));
  process.exit(0);
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const { data: current, error: fetchError } = await supabase
  .from("products")
  .select("editorial")
  .eq("slug", "abundrx")
  .single();
if (fetchError) throw fetchError;

const editorial = { ...current.editorial, related_articles: relatedArticles };

const { error, count } = await supabase
  .from("products")
  .update({ image_url: "/images/reviews/abundrx-hero.webp", editorial }, { count: "exact" })
  .eq("slug", "abundrx");
if (error) throw error;
console.log(`Updated ${count} row(s): image_url + editorial.related_articles`);
