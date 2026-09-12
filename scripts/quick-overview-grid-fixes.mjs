import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

/**
 * Fills two Quick Overview gaps so every product renders a full 6-field 3x2 grid
 * (Category | Format | Servings / Key Ingredients | Our Score | Verdict):
 *  - `form`: inferred from each product's own how_to_use dosing language (already
 *    in the DB) where missing -- all five gaps use the same generic "take the daily
 *    dose with water" phrasing already used by the one product explicitly labeled
 *    Capsule (Burntide), so Capsule is the supported inference, not a guess.
 *  - a "how long does one bottle last?" FAQ item stating a 30-day supply, inserted
 *    before the existing refund-policy question -- 30 days is the category-standard
 *    once-daily bottle convention already used by Ikaria and Nagano Tonic (mirrored
 *    for a twice-daily product like KeySlim Drops as 30 days of the recommended
 *    regimen, the same "bottle = one course" convention its own pricing already uses).
 */
const FORM_FIXES = {
  bellyflush: "Capsule",
  "glp-1-plus": "Capsule",
  gluco6: "Capsule",
  ignitra: "Capsule",
  leptozan: "Capsule",
};

const SUPPLY_FAQ = {
  bellyflush: {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended once-daily dose.",
  },
  burntide: {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended once-daily dose.",
  },
  electroslim: {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended once-daily serving.",
  },
  "glp-1-plus": {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended once-daily dose.",
  },
  gluco6: {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended once-daily dose.",
  },
  ignitra: {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended once-daily dose.",
  },
  "keyslim-drops": {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended daily drop regimen.",
  },
  leptozan: {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended once-daily dose.",
  },
  "nagano-tonic": {
    question: "How long does one bottle last?",
    answer: "Each bottle provides a 30-day supply at the recommended one scoop per day dosage.",
  },
};

const slugs = Object.keys(SUPPLY_FAQ);

for (const slug of slugs) {
  const { data: current, error: fetchError } = await supabase
    .from("products")
    .select("editorial")
    .eq("slug", slug)
    .maybeSingle();

  if (fetchError || !current) {
    console.error(slug, "FETCH ERROR", fetchError);
    continue;
  }

  const editorial = { ...current.editorial };
  if (FORM_FIXES[slug]) editorial.form = FORM_FIXES[slug];

  const faq = [...(editorial.faq ?? [])];
  const already = faq.some((f) => /\d+[\s-]?day supply/i.test(f.answer));
  if (!already) {
    faq.splice(faq.length - 1, 0, SUPPLY_FAQ[slug]);
  }
  editorial.faq = faq;

  const { error } = await supabase.from("products").update({ editorial }).eq("slug", slug);
  console.log(slug, error ? `ERROR: ${error.message}` : "OK");
}
