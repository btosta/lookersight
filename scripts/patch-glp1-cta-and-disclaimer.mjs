import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Splits the "Ready to Start?" prose section into three sections:
//   1. The prose section (intro + main CTA only)
//   2. A cta_links section ("Want to compare your options first?" with two clean arrow links)
//   3. A disclaimer section (italic, muted, visually separated)
// Usage: node scripts/patch-glp1-cta-and-disclaimer.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const { data, error: fetchErr } = await supabase
  .from("articles")
  .select("body")
  .eq("slug", "how-to-get-glp1-prescription-online")
  .single();
if (fetchErr) throw fetchErr;

const sections = data.body.sections.flatMap((s) => {
  if (s.type !== "prose" || s.heading !== "Ready to Start?") return [s];

  // Replace this one section with three
  return [
    {
      type: "prose",
      heading: "Ready to Start?",
      body: "If you meet the basic eligibility criteria — BMI of 30 or above, or 27+ with a weight-related health condition — the most direct next step is completing a short health intake with a licensed telehealth service.\n\nAbundRX offers one of the simplest and most affordable starting points: a free quiz, licensed provider review, and compounded semaglutide from $99/month with a $120 first-month discount.\n\n**[Check your eligibility now — free, no obligation →](https://www.traceroutehub.com/2W8NHCFB/246CW5DR/?uid=5794)**",
    },
    {
      type: "cta_links",
      heading: "Want to compare your options first?",
      links: [
        {
          label: "→ Best GLP-1 Telehealth Services in 2026",
          href: "/articles/best-glp1-telehealth-services-2026",
        },
        {
          label: "→ AbundRX Full Review",
          href: "/reviews/abundrx",
        },
      ],
    },
    {
      type: "disclaimer",
      body: "LookerSight is an independent editorial publisher. We may earn a commission when you use our links. This does not influence our editorial positions. Last updated: September 2026.",
    },
  ];
});

if (process.argv.includes("--dry")) {
  const idx = sections.findIndex((s) => s.heading === "Ready to Start?");
  console.log("DRY RUN — new sections replacing 'Ready to Start?':");
  console.log(JSON.stringify(sections.slice(idx, idx + 3), null, 2));
  process.exit(0);
}

const { error } = await supabase
  .from("articles")
  .update({ body: { sections } }, { count: "exact" })
  .eq("slug", "how-to-get-glp1-prescription-online");
if (error) throw error;
console.log("Patched article: split Ready to Start? into prose + cta_links + disclaimer");
