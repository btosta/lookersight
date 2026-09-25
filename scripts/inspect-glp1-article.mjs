import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const { data, error } = await supabase
  .from("articles")
  .select("body")
  .eq("slug", "how-to-get-glp1-prescription-online")
  .single();
if (error) throw error;

const sections = data.body.sections;
sections.forEach((s, i) => {
  console.log(`[${i}] type=${s.type} heading=${JSON.stringify(s.heading)}`);
});

console.log("\n--- Last 3 sections in full ---");
sections.slice(-3).forEach((s) => {
  console.log(JSON.stringify(s, null, 2));
});
