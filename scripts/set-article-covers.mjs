import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

// Note: the user's slug for #3 was "what-is-glp1-natural-support" -- the real slug in the
// DB is "what-is-glp-1-natural-support" (dash between "glp" and "1"), confirmed by querying
// the articles table directly.
const COVERS = {
  "best-weight-loss-supplements-2026": "/images/articles/top_10_supplements.png",
  "best-natural-glp1-supplements-2026": "/images/articles/best-natural-glp1-supplements-cover.png",
  "what-is-glp-1-natural-support": "/images/articles/what-is-glp1-cover.png",
  "acv-supplements-science": "/images/articles/acv-supplements-cover.png",
  "ikaria-vs-nagano-tonic": "/images/articles/ikaria-vs-nagano-cover.png",
};

for (const [slug, cover_image_url] of Object.entries(COVERS)) {
  const { data, error } = await supabase
    .from("articles")
    .update({ cover_image_url })
    .eq("slug", slug)
    .select("slug");
  if (error) {
    console.error(slug, "ERROR", error.message);
  } else if (!data || data.length === 0) {
    console.error(slug, "NOT FOUND -- no row updated");
  } else {
    console.log(slug, "->", cover_image_url, "OK");
  }
}
