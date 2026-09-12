import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const { data: current, error: fetchError } = await supabase
  .from("products")
  .select("editorial")
  .eq("slug", "ikaria-lean-belly-juice")
  .maybeSingle();

if (fetchError || !current) {
  console.error(JSON.stringify({ fetchError }, null, 2));
  process.exit(1);
}

const editorial = {
  ...current.editorial,
  key_ingredients_summary: "Fucoxanthin, Panax Ginseng, Bioperine®, Resveratrol & Milk Thistle",
};

const { data, error } = await supabase
  .from("products")
  .update({ editorial })
  .eq("slug", "ikaria-lean-belly-juice")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
