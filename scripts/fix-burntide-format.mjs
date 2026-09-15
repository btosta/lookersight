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
  .eq("slug", "burntide")
  .maybeSingle();
if (fetchError || !current) throw new Error(fetchError?.message ?? "not found");

const editorial = { ...current.editorial, form: "Gummies" };
editorial.customer_feedback = {
  ...editorial.customer_feedback,
  observations: editorial.customer_feedback.observations.replace(
    "capsule form preferred over liquid ACV alternatives",
    "gummy format preferred over liquid ACV alternatives",
  ),
};

const { error } = await supabase.from("products").update({ editorial }).eq("slug", "burntide");
console.log("burntide", error ? `ERROR: ${error.message}` : "OK — form: Gummies, observations fixed");
