import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Upserts the AbundRX review into `products` from content/reviews/abundrx.md: frontmatter ->
// product metadata, body sections -> the structured `editorial` fields the review template
// renders (it has no slot for a raw markdown body). Usage: node scripts/review-abundrx.mjs

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const raw = readFileSync("content/reviews/abundrx.md", "utf8").replace(/\r\n/g, "\n");
const [, fm, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

const meta = {};
let listKey = null;
for (const line of fm.split("\n")) {
  const item = line.match(/^\s+-\s+(.*)$/);
  if (item && listKey) {
    meta[listKey].push(item[1].trim());
    continue;
  }
  const kv = line.match(/^([a-z_]+):\s*(.*)$/);
  if (!kv) continue;
  const [, key, value] = kv;
  if (value === "" || value === "[]") {
    meta[key] = [];
    listKey = key;
  } else {
    meta[key] = value.replace(/^"(.*)"$/, "$1");
    listKey = null;
  }
}

const strip = (s) =>
  s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/[ \t]*\n[ \t]*/g, " ")
    .trim();
const paras = (text) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && p !== "---");

const sections = {};
const [intro, ...rest] = body.split(/^## /m);
for (const chunk of rest) {
  const nl = chunk.indexOf("\n");
  sections[chunk.slice(0, nl).trim()] = chunk.slice(nl + 1).replace(/\n---\s*$/, "").trim();
}
const introParas = paras(intro.replace(/^\s*# .*\n/, "")).map(strip);

const bullets = (text) =>
  text
    .split("\n")
    .filter((l) => l.startsWith("- "))
    .map((l) => strip(l.slice(2)));
const nonBullet = (text) => paras(text.split("\n").filter((l) => !l.startsWith("- ") && !/^\d+\.\s/.test(l)).join("\n"));

// What Is AbundRX? -> overview (also carries medications + cost, which have no template slot)
const whatIs = sections["What Is AbundRX?"];
const steps = whatIs
  .split("\n")
  .filter((l) => /^\d+\.\s/.test(l))
  .map((l) => strip(l.replace(/^\d+\.\s*/, "")));
const [whatIsLead, stepsLead, ...whatIsTail] = nonBullet(whatIs).map(strip);
const meds = paras(sections["What Medications Does AbundRX Offer?"]).map((p) => {
  const t = strip(p);
  return /^\*\*Compounded/.test(p) ? t.replace(/\)? (?=A once-weekly)/, ": ") : t;
});
const cost = paras(sections["How Much Does AbundRX Cost?"].split("\n").filter((l) => !l.startsWith("|")).join("\n")).map(strip);
const overview = [...introParas, whatIsLead, stepsLead, ...steps, ...whatIsTail, ...meds, ...cost].join("\n\n");

// Is AbundRX Legit? -> "signals" first, then the lead sentence as the "Our take" callout
const legit = sections["Is AbundRX Legit?"];
const legitLead = strip(nonBullet(legit)[0]).replace(/:$/, ".");
const legitTail = nonBullet(legit).slice(1).map(strip);
const legitimacy = [...bullets(legit), ...legitTail, legitLead].join("\n\n");

const pros = paras(sections["What We Like"]).map(strip);
const consRaw = paras(sections["What Could Be Better"]).map(strip);
// The verdict card's "look elsewhere" note is the first con, so lead with the brand-name one.
const cons = [...consRaw.filter((c) => c.startsWith("Compounded")), ...consRaw.filter((c) => !c.startsWith("Compounded"))];

const verdictParas = paras(sections["Our Verdict"])
  .filter((p) => !p.startsWith("**Rating") && !p.startsWith("**[") && !p.startsWith("Not ready") && !p.startsWith("*LookerSight"))
  .map(strip);
const who = sections["Who Is AbundRX Best For?"];
const whoLead = strip(nonBullet(who)[0]).replace(/:$/, "");
const whoItems = bullets(who).map((b) => b.charAt(0).toLowerCase() + b.slice(1));
const whoTail = nonBullet(who).slice(1).map(strip);
const bestFor = `${whoLead} ${whoItems.join("; ")}. ${whoTail.join(" ")}`;
const verdict = [...verdictParas, bestFor].join("\n\n");

const faq = sections["Frequently Asked Questions"]
  .split(/\n\s*\n/)
  .filter((b) => b.startsWith("**"))
  .map((b) => {
    const [q, ...a] = b.split("\n");
    return { question: strip(q), answer: strip(a.join(" ")) };
  });

const editorial = {
  review_title: meta.title,
  score_overall: Number(meta.rating),
  key_findings: [
    "Compounded semaglutide from $99/month and tirzepatide from $149/month",
    "LegitScript certified, with licensed provider review and pharmacy fulfillment",
    "Simple 3-step process: eligibility review, provider review, treatment access",
    "$120 first-month discount applied automatically through the quiz",
    "Compounded medication, not FDA-approved as a finished product",
    "Heavily hedged website with no published delivery timeline",
  ],
  form: "Compounded weekly injections",
  key_ingredients_summary: "Compounded semaglutide, compounded tirzepatide",
  overview,
  how_to_use: paras(sections["The Intake Process: What to Expect"]).map(strip).join("\n\n"),
  legitimacy,
  faq,
};

if (process.argv.includes("--dry")) {
  console.log(JSON.stringify({ meta, verdict, pros, cons, editorial }, null, 2));
  process.exit(0);
}

const slug = "abundrx";
const { data: categories } = await supabase.from("categories").select("id,slug");
let category = categories.find((c) => c.slug === meta.category);
if (!category) {
  const { data, error } = await supabase
    .from("categories")
    .insert({
      slug: meta.category,
      name: "Weight Management",
      description: "Prescription-based weight management and GLP-1 telehealth services.",
    })
    .select("id,slug")
    .single();
  if (error) throw error;
  category = data;
  console.log(`Created category ${category.slug}`);
}

const row = {
  slug,
  name: "AbundRX",
  brand: "AbundRX",
  category_id: category.id,
  tagline: meta.verdict,
  verdict,
  pros,
  cons,
  price: 99,
  currency: "USD",
  pricing: [],
  affiliate_platform: "smartadv",
  default_affiliate_link: meta.affiliate_url_quiz,
  seo_title: meta.title,
  seo_description: meta.meta_description,
  is_published: meta.status === "published",
  published_at: new Date(meta.last_updated).toISOString(),
  editorial,
};

const { error } = await supabase.from("products").upsert(row, { onConflict: "slug" });
if (error) throw error;
console.log(`Upserted product ${slug} (${pros.length} pros, ${cons.length} cons, ${faq.length} FAQ items)`);
