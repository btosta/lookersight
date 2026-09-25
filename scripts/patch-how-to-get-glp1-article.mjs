import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Patches the "how-to-get-glp1-prescription-online" article body:
//   1. Fixes internal link slug best-glp1-telehealth-services → best-glp1-telehealth-services-2026
//   2. Removes duplicate leading → arrow from the cost-table note
//   3. Converts "How to Choose a Legitimate Service" from prose to two_col_compare
// Usage: node scripts/patch-how-to-get-glp1-article.mjs [--dry]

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

const sections = data.body.sections.map((s) => {
  // Fix 1 + Fix 2: cost table note — remove leading → and fix slug
  if (s.type === "attribute_comparison_table" && s.heading === "What Does It Cost?") {
    return {
      ...s,
      note: s.note
        .replace(
          "→ [See our full comparison of GLP-1 telehealth services →](/articles/best-glp1-telehealth-services)",
          "[See our full comparison of GLP-1 telehealth services →](/articles/best-glp1-telehealth-services-2026)"
        ),
    };
  }

  // Fix 1: "Ready to Start?" prose — fix both internal slugs and clean up duplicate arrows
  if (s.type === "prose" && s.heading === "Ready to Start?") {
    return {
      ...s,
      body: s.body
        .replace(/\/articles\/best-glp1-telehealth-services(?!-2026)/g, "/articles/best-glp1-telehealth-services-2026")
        // Remove redundant leading → before bold links (→ **[text →](url)**)
        .replace(/→ \*\*\[([^\]]+) →\](\([^)]+\))\*\*/g, "**[$1 →]$2**"),
    };
  }

  // Fix 3: "How to Choose a Legitimate Service" — replace prose with two_col_compare
  if (s.type === "prose" && s.heading === "How to Choose a Legitimate Service") {
    return {
      type: "two_col_compare",
      heading: "How to Choose a Legitimate Service",
      intro: "The GLP-1 telehealth market includes both reputable operators and services you should avoid. Here’s how to tell the difference:",
      left_heading: "Green flags ✓",
      right_heading: "Red flags ✗",
      rows: [
        {
          left: "**LegitScript certified** — a real third-party compliance credential. Look for the badge and verify it at legitscript.com",
          right: "No provider review required before prescribing",
        },
        {
          left: "**Named licensed providers** — you should be able to see who the licensed clinicians are",
          right: "No physical address, no phone support",
        },
        {
          left: "**Physical address and phone number** — a real business with real contact information",
          right: "Extremely low prices with no medical oversight structure",
        },
        {
          left: "**Explicit mention of provider review** — the service should clearly state that a licensed provider reviews your intake",
          right: "Promises of guaranteed weight loss outcomes",
        },
        {
          left: "**Refund and cancellation policy** — clearly stated before you purchase",
          right: "Payment required before any eligibility check",
        },
        {
          left: "**Licensed compounding pharmacy** — medications come from a licensed facility, not the telehealth company itself",
        },
      ],
      note: "A service that sends you medication without a provider review isn’t operating legally. Protect yourself by choosing services with verifiable compliance credentials.",
    };
  }

  return s;
});

const body = { sections };

if (process.argv.includes("--dry")) {
  // Show only the changed sections
  const changed = sections.filter((s) =>
    s.heading === "What Does It Cost?" || s.heading === "Ready to Start?" || s.heading === "How to Choose a Legitimate Service"
  );
  console.log("DRY RUN — changed sections:");
  console.log(JSON.stringify(changed, null, 2));
  process.exit(0);
}

const { error } = await supabase
  .from("articles")
  .update({ body }, { count: "exact" })
  .eq("slug", "how-to-get-glp1-prescription-online");
if (error) throw error;
console.log("Patched article: how-to-get-glp1-prescription-online");
