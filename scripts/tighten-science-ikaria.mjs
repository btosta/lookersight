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

Fat oxidation and metabolism — Fucoxanthin, EGCG, Bioperine®, and Resveratrol are all studied for fat burning, thermogenesis, and metabolic rate.

Liver health — Milk Thistle (silymarin) supports the liver, the body's primary fat-metabolizing organ — an angle most weight-loss formulas overlook.

Digestive support and appetite regulation — Taraxacum, Citrus Pectin, and Panax Ginseng support healthy digestion, gut bacteria, and satiety signaling.

Antioxidant protection — A blend of 8 superfoods, including Beet Root, Acai, Blueberry, Hibiscus, African Mango, and Spirulina, supports cellular health and reduces oxidative stress that can impair metabolic function.

The multi-pathway approach is ambitious. For most users, it means the formula is addressing several potential metabolic barriers simultaneously — which increases the likelihood that something in the formula is relevant to their specific situation.`;

const editorial = { ...current.editorial, science };

const { data, error } = await supabase
  .from("products")
  .update({ editorial })
  .eq("slug", "ikaria-lean-belly-juice")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
