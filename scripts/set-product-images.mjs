import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const IMAGES = {
  burntide: { hero: "/images/products/burntide-hero.png", label: "/images/products/burntide-label.png" },
  "glp-1-plus": { hero: "/images/products/glp-1-plus-hero.webp", label: "/images/products/glp-1-plus-label.webp" },
  electroslim: { hero: "/images/products/electroslim-hero.webp", label: "/images/products/electroslim-label.webp" },
  leptozan: { hero: "/images/products/leptozan-hero.webp", label: null },
  bellyflush: { hero: "/images/products/bellyflush-hero.webp", label: "/images/products/bellyflush-label.webp" },
  gluco6: { hero: "/images/products/gluco6-hero.webp", label: "/images/products/gluco6-label.webp" },
  "ikaria-lean-belly-juice": { hero: "/images/products/ikaria-lean-belly-juice-hero.webp", label: null },
  "keyslim-drops": { hero: "/images/products/keyslim-drops-hero.webp", label: null },
  "nagano-tonic": { hero: "/images/products/nagano-tonic-hero.webp", label: "/images/products/nagano-tonic-label.webp" },
  ignitra: { hero: "/images/products/ignitra-hero.png", label: null },
};

// Pass 1: image_url (column already exists -- always safe to run).
for (const [slug, { hero }] of Object.entries(IMAGES)) {
  const { data, error } = await supabase.from("products").update({ image_url: hero }).eq("slug", slug).select("slug");
  if (error) console.error(slug, "image_url ERROR", error.message);
  else if (!data?.length) console.error(slug, "image_url NOT FOUND");
  else console.log(slug, "image_url ->", hero, "OK");
}

// Pass 2: label_image_url -- only succeeds once the 0008_label_image_url.sql migration
// has been applied to the database. Reports clearly per-row either way.
console.log("\n--- label_image_url (requires migration 0008 to be applied) ---");
for (const [slug, { label }] of Object.entries(IMAGES)) {
  if (!label) {
    console.log(slug, "no label image uploaded -- skipped");
    continue;
  }
  const { data, error } = await supabase.from("products").update({ label_image_url: label }).eq("slug", slug).select("slug");
  if (error) console.error(slug, "label_image_url ERROR", error.message);
  else if (!data?.length) console.error(slug, "label_image_url NOT FOUND");
  else console.log(slug, "label_image_url ->", label, "OK");
}
