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

const science = `The formula operates across four metabolic pathways simultaneously:

Fat oxidation and metabolism — Fucoxanthin, EGCG, Bioperine®, and Resveratrol are studied for fat oxidation, thermogenesis, and metabolic rate.

Liver health — Milk Thistle (silymarin) supports liver function — an important but often overlooked angle in metabolic health.

Digestive support and appetite regulation — Taraxacum, Citrus Pectin, and Panax Ginseng support digestion, gut health, and satiety-related pathways.

Antioxidant protection — An 8-superfood blend provides antioxidant support and helps protect against oxidative stress.

The multi-pathway approach is ambitious. For most users, it means the formula is addressing several potential metabolic barriers simultaneously — which increases the likelihood that something in the formula is relevant to their specific situation.`;

const editorial = { ...current.editorial, science };

const { data, error } = await supabase
  .from("products")
  .update({ editorial })
  .eq("slug", "ikaria-lean-belly-juice")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
