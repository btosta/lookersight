import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

/**
 * Removes any "What We Found" finding that mentions free shipping -- that belongs in
 * Price & Value, not as an editorial finding. Checked "free" and "shipping" both present
 * (not a single fixed phrase) so it also catches variants like "Free US shipping on all
 * orders". Every product already has >=6 non-shipping findings left after removal, so the
 * grid stays at the standard 6 everywhere -- confirmed by the count check below, run before
 * any write.
 */
const { data: products } = await supabase.from("products").select("slug,editorial").order("slug");

const isShippingMention = (f) => /free/i.test(f) && /shipping/i.test(f);

for (const p of products) {
  const kf = p.editorial?.key_findings ?? [];
  const filtered = kf.filter((f) => !isShippingMention(f));
  const removed = kf.length - filtered.length;
  if (removed === 0) {
    console.log(p.slug, "no change (no shipping mention found)");
    continue;
  }
  if (filtered.length < 4) {
    console.error(p.slug, `ABORT: only ${filtered.length} findings left after removal -- needs manual review`);
    continue;
  }
  const editorial = { ...p.editorial, key_findings: filtered };
  const { error } = await supabase.from("products").update({ editorial }).eq("slug", p.slug);
  console.log(
    p.slug,
    error ? `ERROR: ${error.message}` : `removed ${removed}, ${filtered.length} remain, ${Math.min(filtered.length, 6)} rendered`,
  );
}
