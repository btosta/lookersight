import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Audits all articles and reviews for disclosure/disclaimer text that
// duplicates what the global layout already renders.
// Usage: node scripts/audit-disclosures.mjs

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const DISCLOSURE_PATTERNS = [
  /lookersight is reader.supported/i,
  /lookersight is an independent editorial/i,
  /we may earn a commission/i,
  /affiliate\s+disclosure/i,
  /last updated:/i,
  /editorial positions/i,
];

function matchesDisclosure(text) {
  if (!text || typeof text !== "string") return null;
  for (const re of DISCLOSURE_PATTERNS) {
    const m = text.match(re);
    if (m) return { match: m[0], snippet: text.slice(Math.max(0, m.index - 20), m.index + 60).replace(/\n/g, " ") };
  }
  return null;
}

function scanValue(val, path, hits) {
  if (!val) return;
  if (typeof val === "string") {
    const found = matchesDisclosure(val);
    if (found) hits.push({ path, match: found.match, snippet: found.snippet });
    return;
  }
  if (Array.isArray(val)) {
    val.forEach((item, i) => scanValue(item, `${path}[${i}]`, hits));
    return;
  }
  if (typeof val === "object") {
    for (const [k, v] of Object.entries(val)) scanValue(v, `${path}.${k}`, hits);
  }
}

// ── Articles ────────────────────────────────────────────────────────────────
const { data: articles, error: aErr } = await supabase
  .from("articles")
  .select("slug, title, body, content")
  .order("slug");
if (aErr) throw aErr;

console.log(`\n=== ARTICLES (${articles.length}) ===`);
let articleHits = 0;
for (const a of articles) {
  const hits = [];
  if (a.body) scanValue(a.body, "body", hits);
  if (a.content) scanValue(a.content, "content", hits);
  if (hits.length) {
    articleHits++;
    console.log(`\n[ARTICLE] ${a.slug}`);
    hits.forEach((h) => console.log(`  path: ${h.path}\n  match: "${h.match}"\n  snippet: "...${h.snippet}..."`));
  }
}
if (articleHits === 0) console.log("  No hits.");

// ── Reviews (products with editorial) ───────────────────────────────────────
const { data: products, error: pErr } = await supabase
  .from("products")
  .select("slug, name, editorial")
  .not("editorial", "is", null)
  .order("slug");
if (pErr) throw pErr;

console.log(`\n=== REVIEWS (${products.length} with editorial) ===`);
let reviewHits = 0;
for (const p of products) {
  const hits = [];
  if (p.editorial) scanValue(p.editorial, "editorial", hits);
  if (hits.length) {
    reviewHits++;
    console.log(`\n[REVIEW] ${p.slug}`);
    hits.forEach((h) => console.log(`  path: ${h.path}\n  match: "${h.match}"\n  snippet: "...${h.snippet}..."`));
  }
}
if (reviewHits === 0) console.log("  No hits.");

console.log(`\n=== SUMMARY ===`);
console.log(`Articles with hits: ${articleHits}/${articles.length}`);
console.log(`Reviews with hits: ${reviewHits}/${products.length}`);
