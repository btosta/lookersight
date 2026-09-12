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

const benefits = [
  "Supports fat oxidation through multiple proven pathways",
  "Targets visceral abdominal fat through Fucoxanthin",
  "Supports liver health",
  "Promotes healthy gut bacteria and digestive function",
  "Broad antioxidant protection supports overall metabolic health",
  "Powder format for daily convenience — a simple daily scoop makes the formula easy to incorporate into a routine.",
];

const editorial = { ...current.editorial, benefits };

const { data, error } = await supabase
  .from("products")
  .update({ editorial })
  .eq("slug", "ikaria-lean-belly-juice")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
