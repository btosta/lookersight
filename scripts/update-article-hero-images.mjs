import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Sets cover_image_url on the three GLP-1 informational articles.
// Usage: node scripts/update-article-hero-images.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const updates = [
  {
    slug: "compounded-semaglutide-vs-ozempic",
    cover_image_url: "/images/articles/compounded-semaglutide-vs-ozempic-hero.png",
  },
  {
    slug: "how-to-get-glp1-prescription-online",
    cover_image_url: "/images/articles/how-to-get-glp1-prescription-online-hero.png",
  },
  {
    slug: "best-glp1-telehealth-services-2026",
    cover_image_url: "/images/articles/best-glp1-telehealth-services-hero.png",
  },
];

if (process.argv.includes("--dry")) {
  console.log("DRY RUN — updates:");
  updates.forEach((u) => console.log(`  ${u.slug} → ${u.cover_image_url}`));
  process.exit(0);
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

for (const { slug, cover_image_url } of updates) {
  const { error, count } = await supabase
    .from("articles")
    .update({ cover_image_url }, { count: "exact" })
    .eq("slug", slug);
  if (error) throw error;
  console.log(`Updated ${count} row(s): ${slug} → ${cover_image_url}`);
}
