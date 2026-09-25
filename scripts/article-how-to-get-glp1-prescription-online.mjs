import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Inserts (or updates) the "how-to-get-glp1-prescription-online" article in Supabase.
// Usage: node scripts/article-how-to-get-glp1-prescription-online.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const raw = readFileSync("content/how-to-get-glp1-prescription-online.md", "utf8").replace(/\r\n/g, "\n");
const [, fm, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

const meta = {};
for (const line of fm.split("\n")) {
  const kv = line.match(/^([a-z_]+):\s*(.+)$/);
  if (kv) meta[kv[1]] = kv[2].trim().replace(/^"(.*)"$/, "$1");
}

const paras = (text) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && p !== "---");

const bullets = (text) =>
  text
    .split("\n")
    .filter((l) => l.match(/^[-*✓✗] /))
    .map((l) => l.replace(/^[-*✓✗] /, "").trim());

const [introRaw, ...chunks] = body.split(/^## /m);

const sections = [];

// Intro
const introPs = paras(introRaw.replace(/^\s*# .*\n/, ""));
if (introPs.length > 0) sections.push({ type: "prose", body: introPs.join("\n\n") });

for (const chunk of chunks) {
  const nl = chunk.indexOf("\n");
  const heading = chunk.slice(0, nl).trim();
  const content = chunk.slice(nl + 1).replace(/\n---\s*$/, "").trim();

  if (heading === "Frequently Asked Questions") {
    const items = content
      .split(/\n\s*\n/)
      .filter((b) => b.trimStart().startsWith("**"))
      .map((b) => {
        const lines = b.split("\n");
        const q = lines[0].replace(/\*\*/g, "").replace(/  $/, "");
        const a = lines.slice(1).join(" ").trim();
        return { question: q, answer: a };
      });
    sections.push({ type: "faq", heading, items });
    continue;
  }

  if (heading === "Step-by-Step: How the Online Process Works") {
    // Each ### sub-step becomes a list item with its heading as the item label
    const steps = content.split(/^### /m).slice(1);
    const items = steps.map((s) => {
      const snl = s.indexOf("\n");
      const stepHeading = s.slice(0, snl).trim();
      const stepBody = paras(s.slice(snl + 1));
      return `**${stepHeading}** — ${stepBody.join(" ")}`;
    });
    sections.push({ type: "list", heading, items });
    continue;
  }

  if (heading === "What Does It Cost?") {
    // Table: extract rows, build attribute_comparison_table
    const lines = content.split("\n");
    const tableLines = lines.filter((l) => l.startsWith("|"));
    const note = paras(lines.filter((l) => !l.startsWith("|")).join("\n")).join("\n\n");
    if (tableLines.length >= 3) {
      const cells = (l) => l.split("|").slice(1, -1).map((c) => c.trim());
      const [head, , ...data] = tableLines;
      const columns = cells(head).slice(1); // skip first col (Service)
      const rows = data.map((r) => {
        const [attr, ...values] = cells(r);
        return { attribute: attr, values };
      });
      sections.push({ type: "attribute_comparison_table", heading, columns, rows, note });
    } else {
      sections.push({ type: "prose", heading, body: paras(content).join("\n\n") });
    }
    continue;
  }

  if (heading === "How to Choose a Legitimate Service") {
    // Two sub-blocks: green flags and red flags — render as prose (bold sub-headers + bullets)
    sections.push({ type: "prose", heading, body: paras(content).join("\n\n") });
    continue;
  }

  if (heading === "Do You Qualify? Eligibility Basics") {
    const items = bullets(content);
    const nonBullet = paras(content.split("\n").filter((l) => !l.match(/^[-*] /) && !/^(OR|AND)$/.test(l.trim())).join("\n"));
    sections.push({
      type: "list",
      heading,
      intro: nonBullet.join("\n\n"),
      items: items.length > 0 ? items : undefined,
    });
    continue;
  }

  // Default: prose
  sections.push({ type: "prose", heading, body: paras(content).join("\n\n") });
}

const excerpt =
  "GLP-1 medications like semaglutide are now available online without an in-person doctor visit. Here’s exactly how the process works, what to expect, and how to choose a service.";

const row = {
  slug: meta.slug,
  title: meta.title,
  excerpt,
  article_type: "guide",
  status: "published",
  published_at: new Date(meta.last_updated).toISOString(),
  seo_title: meta.title,
  seo_description: meta.meta_description,
  body: { sections },
};

if (process.argv.includes("--dry")) {
  console.log("DRY RUN — would upsert:");
  console.log(JSON.stringify(row, null, 2));
  process.exit(0);
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);
const { error } = await supabase
  .from("articles")
  .upsert(row, { onConflict: "slug" });
if (error) throw error;
console.log(`Upserted article: ${meta.slug} (${sections.length} sections)`);
