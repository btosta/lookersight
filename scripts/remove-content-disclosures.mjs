import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Removes disclosure/disclaimer text duplicated inside article body content.
// The global layout already renders these on every article and review page.
//
// Changes:
//   best-glp1-telehealth-services-2026
//     section[7].note  — strip trailing "*LookerSight earns a commission..." sentence
//     section[9].body  — strip trailing "*Last updated: ... LookerSight is an independent editorial publisher...*"
//   compounded-semaglutide-vs-ozempic
//     section[10].body — strip trailing "*LookerSight is an independent editorial publisher...*"
//                        + fix slug best-glp1-telehealth-services → best-glp1-telehealth-services-2026
//   how-to-get-glp1-prescription-online
//     section[10]      — remove entire disclaimer section (body IS the disclosure text)
//
// Usage: node scripts/remove-content-disclosures.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const isDry = process.argv.includes("--dry");
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

async function patch(slug, transform) {
  const { data, error: fetchErr } = await supabase
    .from("articles")
    .select("body")
    .eq("slug", slug)
    .single();
  if (fetchErr) throw fetchErr;

  const sections = transform(data.body.sections);

  if (isDry) {
    console.log(`\n[DRY] ${slug} — resulting sections:`);
    sections.forEach((s, i) => {
      const preview = s.body
        ? s.body.slice(-120).replace(/\n/g, "↵")
        : s.note
          ? `note: ...${s.note.slice(-80).replace(/\n/g, "↵")}`
          : "(no body/note)";
      console.log(`  [${i}] ${s.type} "${s.heading ?? ""}" — tail: ${preview}`);
    });
    return;
  }

  const { error } = await supabase
    .from("articles")
    .update({ body: { sections } })
    .eq("slug", slug);
  if (error) throw error;
  console.log(`Patched: ${slug}`);
}

// ── 1. best-glp1-telehealth-services-2026 ───────────────────────────────────
await patch("best-glp1-telehealth-services-2026", (sections) =>
  sections.map((s, i) => {
    // section[7]: remove disclosure sentence from the note
    if (i === 7 && s.type === "list") {
      return {
        ...s,
        note: s.note
          .replace(/\n\n\*LookerSight earns a commission[^*]*\*\s*$/s, "")
          .trimEnd(),
      };
    }
    // section[9]: strip trailing disclosure from prose body
    if (i === 9 && s.type === "prose") {
      return {
        ...s,
        body: s.body
          .replace(/\n\n\*Last updated:.*$/s, "")
          .trimEnd(),
      };
    }
    return s;
  })
);

// ── 2. compounded-semaglutide-vs-ozempic ────────────────────────────────────
await patch("compounded-semaglutide-vs-ozempic", (sections) =>
  sections.map((s, i) => {
    if (i === 10 && s.type === "prose") {
      return {
        ...s,
        body: s.body
          // fix slug while here
          .replace(/\/articles\/best-glp1-telehealth-services(?!-2026)/g, "/articles/best-glp1-telehealth-services-2026")
          // strip trailing disclosure paragraph
          .replace(/\n\n\*LookerSight is an independent editorial[^]*$/s, "")
          .trimEnd(),
      };
    }
    return s;
  })
);

// ── 3. how-to-get-glp1-prescription-online ──────────────────────────────────
await patch("how-to-get-glp1-prescription-online", (sections) =>
  // drop the disclaimer section entirely
  sections.filter((s) => s.type !== "disclaimer")
);

if (!isDry) console.log("\nDone. All content disclosures removed.");
