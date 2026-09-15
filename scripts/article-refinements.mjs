import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

async function getBody(slug) {
  const { data, error } = await supabase.from("articles").select("body").eq("slug", slug).maybeSingle();
  if (error || !data) throw new Error(`${slug}: ${error?.message ?? "not found"}`);
  return data.body;
}

async function saveBody(slug, body) {
  const { error } = await supabase.from("articles").update({ body }).eq("slug", slug);
  console.log(slug, error ? `ERROR: ${error.message}` : "OK");
}

// ---------------------------------------------------------------------------
// Article 1 — best-weight-loss-supplements-2026: Burntide (#9) gains a gummy-
// format reference in its ranked-entry description.
// ---------------------------------------------------------------------------
{
  const body = await getBody("best-weight-loss-supplements-2026");
  const ranked = body.sections.find((s) => s.type === "ranked_entries");
  const burntide = ranked.entries.find((e) => e.slug === "burntide");
  const paragraphs = burntide.body.split(/\n\n/);
  paragraphs[0] =
    "Burntide earns its place through simplicity: two well-researched ingredients — Apple Cider Vinegar and BHB Salts — in an easy-to-take gummy format. No stimulants, no proprietary blends, no hidden complexity.";
  burntide.body = paragraphs.join("\n\n");
  await saveBody("best-weight-loss-supplements-2026", body);
}

// ---------------------------------------------------------------------------
// Article 2 — best-natural-glp1-supplements-2026: reorder ranked entries by
// score (ElectroSlim 8.3, Gluco6 8.2, GLP-1 Plus 8.1, Ignitra 8.0).
// ---------------------------------------------------------------------------
{
  const body = await getBody("best-natural-glp1-supplements-2026");
  const ranked = body.sections.find((s) => s.type === "ranked_entries");
  const bySlug = Object.fromEntries(ranked.entries.map((e) => [e.slug, e]));
  ranked.entries = ["electroslim", "gluco6", "glp-1-plus", "ignitra"].map((slug) => bySlug[slug]);
  await saveBody("best-natural-glp1-supplements-2026", body);
}

// ---------------------------------------------------------------------------
// Article 4 — acv-supplements-science: soften the gummies column, fix
// Burntide's format + add a link-ready convenience paragraph, soften the
// verdict's gummy line, and rewrite the "are ACV gummies effective?" FAQ.
// ---------------------------------------------------------------------------
{
  const body = await getBody("acv-supplements-science");
  const sections = body.sections;

  const table = sections.find((s) => s.heading === "ACV Supplements vs. Liquid ACV");
  const sugarRow = table.rows.find((r) => r.attribute === "Added sugar");
  sugarRow.values[2] = "Check label";
  const bestForRow = table.rows.find((r) => r.attribute === "Best for");
  bestForRow.values[2] = "Those who prefer a chewable format";

  const combined = sections.find((s) => s.heading === "ACV Combined With Other Ingredients");
  combined.body =
    "Several supplements combine ACV with complementary metabolic ingredients — most commonly BHB Salts (exogenous ketones), which support fat utilization and energy during low-carb dietary phases.\n\nThe combination is logical: ACV supports blood sugar regulation and satiety, while BHB Salts support fat oxidation and energy — two complementary metabolic mechanisms.\n\nBurntide is the product we reviewed that uses this specific combination — ACV alongside Calcium, Magnesium, and Sodium BHB Salts — in a stimulant-free gummy format.\n\nBurntide combines ACV with BHB Salts in a gummy format — making it easier to build into a daily routine without the taste or inconvenience of liquid ACV.";

  const verdict = sections.find((s) => s.heading === "Our Verdict on ACV Supplements");
  verdict.body = verdict.body.replace(
    "Avoid gummies with high sugar content.",
    "Look for gummies with standardized acetic acid content and minimal added sugar.",
  );

  const faq = sections.find((s) => s.type === "faq");
  const gummyQ = faq.items.find((i) => i.question === "Are ACV gummies effective?");
  gummyQ.answer =
    "Quality varies significantly between brands. Look for gummies that disclose standardized acetic acid content and have minimal added sugar — those are the ones worth considering. Burntide is an example that combines ACV with BHB Salts in gummy format.";

  const related = sections.find((s) => s.type === "related_products");
  const burntideRel = related.items.find((r) => r.slug === "burntide");
  burntideRel.reason = "the ACV + BHB gummy formula we reviewed: stimulant-free, clean label, 60-day guarantee";

  await saveBody("acv-supplements-science", body);
}

// ---------------------------------------------------------------------------
// Article 5 — ikaria-vs-nagano-tonic: strip purchase-terms from the overlap
// and "choose Ikaria" lists, and simplify the two differentiator headings.
// ---------------------------------------------------------------------------
{
  const body = await getBody("ikaria-vs-nagano-tonic");
  const sections = body.sections;

  const overlap = sections.find((s) => s.heading === "Where They Overlap");
  overlap.items = overlap.items.filter(
    (i) => !/180-day money-back guarantee|\$39\/bottle at the 6-bottle tier/.test(i),
  );

  const ikariaHeading = sections.find(
    (s) => s.heading === "Where They Differ — and Why It Matters: Ikaria Lean Belly Juice — Fat Oxidation and Liver Health",
  );
  ikariaHeading.heading = "Where They Differ: Ikaria Lean Belly Juice";

  const naganoHeading = sections.find((s) => s.heading === "Nagano Tonic — Stress, Cortisol, and Adaptogenic Support");
  naganoHeading.heading = "Where They Differ: Nagano Tonic";

  const chooseIkaria = sections.find((s) => s.heading === "Which One Is Right for You? — Choose Ikaria Lean Belly Juice if:");
  chooseIkaria.items = chooseIkaria.items.filter((i) => i !== "You want free shipping on the 3-bottle option");

  await saveBody("ikaria-vs-nagano-tonic", body);
}
