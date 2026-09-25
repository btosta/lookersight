import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

// Inserts (or updates) the "compounded-semaglutide-vs-ozempic" article in Supabase.
// Usage: node scripts/article-compounded-semaglutide-vs-ozempic.mjs [--dry]

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const raw = readFileSync("content/compounded-semaglutide-vs-ozempic.md", "utf8").replace(/\r\n/g, "\n");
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
    .filter((l) => l.match(/^[-*] /))
    .map((l) => l.replace(/^[-*] /, "").trim());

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
        const q = lines[0].replace(/\*\*/g, "").replace(/\s*$/, "");
        const a = lines
          .slice(1)
          .join(" ")
          .trim();
        return { question: q, answer: a };
      });
    sections.push({ type: "faq", heading, items });
    continue;
  }

  // "What's the Same" is a bullet list section
  if (heading === "What's the Same") {
    const items = bullets(content);
    const introPart = paras(content.split("\n").filter((l) => !l.match(/^[-*] /)).join("\n"));
    sections.push({
      type: "list",
      heading,
      intro: introPart.join("\n\n") || undefined,
      items,
    });
    continue;
  }

  // "Who Should Consider" has two sub-blocks with **...** headers
  if (heading === "Who Should Consider Compounded Semaglutide") {
    // Keep as prose — the **bold** sub-headers and lists render via linkifyText
    sections.push({ type: "prose", heading, body: paras(content).join("\n\n") });
    continue;
  }

  // "How to Start Safely" is a numbered list
  if (heading === "How to Start Safely") {
    const items = content
      .split("\n")
      .filter((l) => /^\d+\./.test(l))
      .map((l) => l.replace(/^\d+\.\s*/, "").trim());
    const notems = paras(content.split("\n").filter((l) => !/^\d+\./.test(l)).join("\n"));
    sections.push({ type: "list", heading, intro: notems[0], items, note: notems.slice(1).join("\n\n") || undefined });
    continue;
  }

  // Default: prose
  sections.push({ type: "prose", heading, body: paras(content).join("\n\n") });
}

const excerpt =
  "Compounded semaglutide costs a fraction of Ozempic — but is it the same? We break down exactly what’s different, what’s the same, and what you need to know before choosing.";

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
