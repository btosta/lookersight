import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

async function printSection(slug, idx) {
  const { data } = await supabase.from("articles").select("body").eq("slug", slug).single();
  const s = data.body.sections[idx];
  console.log(`\n[${slug}] section[${idx}]:`);
  console.log(JSON.stringify(s, null, 2));
}

await printSection("best-glp1-telehealth-services-2026", 7);
await printSection("best-glp1-telehealth-services-2026", 9);
await printSection("compounded-semaglutide-vs-ozempic", 10);
await printSection("how-to-get-glp1-prescription-online", 10);
