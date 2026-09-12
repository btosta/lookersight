import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

/**
 * Expands each product's `editorial.science` to exactly 4 "Label — explanation" mechanism
 * paragraphs (matching Ikaria/Nagano Tonic's structure), so The Science Behind renders a
 * full 2x2 grid everywhere. Every new/split mechanism reuses ingredients and claims already
 * present in that product's own `ingredients` descriptions or prior science paragraphs --
 * either by giving a previously-uncovered ingredient (already in the DB, just not yet in the
 * science narrative) its own card, or by splitting one broad paragraph into two along a
 * distinction the ingredient descriptions already draw. No new ingredients, claims, or
 * evidence are introduced.
 */
const SCIENCE = {
  burntide: `The formula rests on two compounds, each contributing to metabolic support through two distinct pathways.

Blood sugar regulation — Apple Cider Vinegar (ACV) has been studied for its potential to reduce postprandial glucose spikes after meals, one of several peer-reviewed effects relevant to weight management.

Appetite and satiety — the same ACV has also been studied for supporting feelings of fullness, a mechanism that can help reduce overall calorie intake.

Fat utilization — Beta-Hydroxybutyrate (BHB) Salts (Calcium, Magnesium, Sodium) are exogenous ketones studied for supporting the body's ability to use fat as a fuel source.

Energy and endurance — the same BHB Salts are also studied for sustaining energy during low-carb phases and reducing the fatigue often associated with dietary transitions.

The combination is logical: ACV to support metabolic signaling and appetite, BHB to support energy and fat utilization. What the science doesn't confirm — and what Burntide doesn't explicitly claim — is dramatic fat loss without dietary change. The honest read: these ingredients can support a healthy metabolism. They don't replace one.`,

  "glp-1-plus": `The formula takes a multi-angle approach to metabolic support:

Insulin sensitivity and glucose metabolism — through GlucoVantage® (Dihydroberberine), the formula's standout ingredient, absorbed roughly 5x more effectively than standard Berberine and active about twice as long.

Blood sugar stabilization — through Chromium Picolinate and Cinnamon Cassia Extract, which support a more gradual rise in blood sugar after meals.

Appetite and craving control — through Gymnema Sylvestre, which has been studied for its ability to reduce sweet taste perception and sugar absorption in the gut.

Thermogenesis and calorie burning — through CaloriBurn GP®, a patented Grains of Paradise extract with human clinical data showing activation of brown adipose tissue — the fat that burns calories rather than storing them.

The combination is coherent and each ingredient has a defined role. That's less common than it sounds in this category.`,

  gluco6: `The formula operates on three interconnected mechanisms:

GLUT-4 receptor support — through Sukre™, which research suggests helps reduce pressure on glucose transporters so the body processes sugar for energy rather than storing it as fat.

Blood sugar stabilization — through Gymnema Sylvestre, Chromium, and Ceylon Cinnamon, all of which have published research on insulin sensitivity, glucose regulation, and reducing postprandial blood sugar spikes.

Thermogenesis and fat oxidation — through Green Tea Extract and its EGCG content, supporting metabolic rate and calorie burning.

Sustained energy without the crash — through TeaCrine®, a compound structurally similar to caffeine that supports mental energy and motivation without the tolerance buildup of standard stimulants.

The combination is well-structured. Each ingredient reinforces the others — and the inclusion of two patented compounds (Sukre™ and TeaCrine®) gives the formula a clinical credibility that generic supplement blends lack.`,

  ignitra: `The formula operates across four interconnected mechanisms:

Blood sugar and glucose metabolism — through Berberine HCL, Mangosteen Powder, and Prickly Pear Extract, all of which have published research on insulin sensitivity, glucose regulation, and healthy carbohydrate metabolism.

Appetite control and fat absorption — through Konjac Extract (Glucomannan), a soluble fiber with some of the strongest clinical evidence available for appetite suppression and reduced fat absorption in any natural ingredient category.

Anti-inflammatory and antioxidant support — through Turmeric Extract (curcumin) and Mangosteen, which reduce systemic inflammation that impairs metabolic function and drives fat storage.

Cellular energy production — through Riboflavin (Vitamin B2), a foundational B-vitamin essential for converting food into usable cellular energy, supporting the energetic foundation the other mechanisms depend on.

The combination is coherent and mechanistically sound. Berberine and Glucomannan alone represent two of the most studied natural compounds for metabolic health — their presence in the same formula is a meaningful signal of formula intent.`,

  electroslim: `The formula operates on three levels:

GLP-1 support — through Sukre™ and Metabolyte™, both of which have published research suggesting they may support healthy GLP-1 levels. GLP-1 is the hormone that signals fullness and supports healthy glucose metabolism — the same pathway targeted by prescription weight loss medications.

Blood sugar support — through Chromium Picolinate, a highly bioavailable trace mineral that supports insulin function and helps reduce the glucose spikes that drive cravings and fat storage.

Thermogenesis — through CapsiMax®, a concentrated capsaicin extract shown in research to support healthy metabolic rate and calorie expenditure.

Electrolyte and metabolic balance — through Magnesium Citrate, Potassium Dodecanedioate, Sodium Dodecanedioate, and L-Taurine, supporting hydration, blood sugar regulation, and overall metabolic function.

The combination is more coherent than it first appears. Each ingredient has a defined role — and several of them are patented compounds with clinical data, not generic extracts.`,

  "keyslim-drops": `The formula is organized around a three-stage sequence — but Stage 2 operates through two distinct mechanisms, giving four active mechanisms in total:

Stage 1 — Appetite Control: L-Ornithine, Chromium, Gymnema Sylvestre, Eleuthero, and GABA work together to reduce hunger signaling, blunt sweet cravings, and support mood and stress eating patterns — addressing the behavioral and neurological drivers of overeating.

Stage 2 — Fat Mobilization: L-Glutamine, L-Carnitine, African Mango Extract, and Forskolin support the release and transport of stored fat into the body's energy system, converting the reduced caloric intake from Stage 1 into fuel the body can actually use.

Stage 2 — Thermogenic Acceleration: Guarana, Raspberry Ketones, Green Tea, and Capsicum add a second layer to Stage 2 — supporting thermogenesis and metabolic rate so the mobilized fat is burned rather than simply released.

Stage 3 — Long-Term Maintenance: Maca Root, Grapefruit Extract, Grape Seed Extract, Tyrosine, L-Tryptophan, Beta-Alanine, and L-Arginine support sustainable calorie burning, thyroid hormone regulation, appetite suppression, and sleep quality — creating the conditions for long-term weight maintenance rather than short-term results that reverse.

The three-stage logic is sound. Each stage addresses a distinct aspect of weight management, and the ingredients within each stage have defined and complementary roles.`,

  leptozan: `The formula operates on the principle that metabolism is heavily regulated by mineral cofactors — and that deficiencies in key minerals impair the enzymatic processes responsible for fat oxidation, insulin sensitivity, and thyroid function. Ionic form matters here: these minerals carry an electrical charge that allows them to be absorbed directly through cell membranes, bypassing the digestive conversion required by many standard mineral supplements.

Glucose regulation and insulin sensitivity — Ionic Chromium, Ionic Potassium, and Ionic Zinc each play a documented role in supporting insulin sensitivity and glucose transport.

Mitochondrial energy production — Ionic Magnesium, involved in over 300 enzymatic processes, including the mitochondrial conversion of fat into usable energy.

Thyroid function — Ionic Zinc and Ionic Selenium, both critically involved in regulating the thyroid gland that governs overall metabolic rate.

Fat-burning receptor sensitivity — Natural Calcium and Chloride, which support cellular communication and help restore the sensitivity of the receptors that receive the body's fat-burning signals.

This isn't a formula that will produce a dramatic overnight effect. It's designed to restore the mineral foundations that metabolic function depends on — and for people who are genuinely mineral-deficient, that can be meaningful.`,

  bellyflush: `The gut-weight connection is more established than most people realize. Research consistently links gut microbiome composition, intestinal permeability, and chronic digestive inflammation to metabolic dysfunction, increased fat storage, and difficulty losing weight — and BellyFlush addresses it through four mechanisms.

Gut lining protection — through Marshmallow Root and Slippery Elm, which form a protective gel layer along the intestinal wall, reducing inflammation and supporting mucosal integrity.

Intestinal motility and regularity — through Cascara Sagrada, Cape Aloe, and Senna Extract, which support the natural muscle contractions that move waste through the colon.

Toxin binding and bloat relief — through Bentonite Clay, which binds to waste and debris in the digestive tract to support their elimination, and Fennel Seed, which helps reduce trapped intestinal gas.

Microbiome and long-term digestive balance — through Triphala and Licorice Root, which support beneficial gut bacteria and help maintain a healthy digestive environment over time.

The approach is systematic — not just a laxative effect, but a full digestive reset.`,
};

for (const [slug, science] of Object.entries(SCIENCE)) {
  const { data: current, error: fetchError } = await supabase
    .from("products")
    .select("editorial")
    .eq("slug", slug)
    .maybeSingle();

  if (fetchError || !current) {
    console.error(slug, "FETCH ERROR", fetchError);
    continue;
  }

  const editorial = { ...current.editorial, science };
  const { error } = await supabase.from("products").update({ editorial }).eq("slug", slug);
  console.log(slug, error ? `ERROR: ${error.message}` : "OK");
}
