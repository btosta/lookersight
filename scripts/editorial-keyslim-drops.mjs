import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "KeySlim Drops Review 2026: 24 Ingredients in a Liquid Drop — Impressive Formula or Overcrowded Label?",
  score_overall: 7.9,
  score_breakdown: [
    { label: "Formula", score: 8.0 },
    { label: "Evidence", score: 7.5 },
    { label: "Transparency", score: 7.8 },
    { label: "Value", score: 8.2 },
  ],
  key_findings: [
    "24 ingredients across three distinct metabolic stages — one of the most comprehensive formulas in liquid drop format",
    "Three-stage mechanism is well-structured: appetite control → fat burning → long-term weight maintenance",
    "Liquid sublingual format offers a bioavailability advantage over standard capsules",
    "60-day money-back guarantee",
    "Free shipping and three digital bonuses on 3 and 6-bottle orders",
    "Strong value at $49/bottle on the 6-bottle package",
    "24 ingredients raises a legitimate question about individual dosage levels — more ingredients doesn't always mean more effect",
    "Contains Guarana — a natural caffeine source worth knowing about if you're sensitive to stimulants",
  ],
  product_type: "Liquid metabolic support supplement",
  form: "Liquid drops",
  key_ingredients_summary:
    "L-Ornithine, Chromium, Gymnema Sylvestre, GABA, L-Glutamine, L-Carnitine, Guarana, Raspberry Ketones, Green Tea, African Mango, Maca Root, Grapefruit Extract + 12 more",
  verdict_label: "Worth Considering",
  overview: `KeySlim Drops is a liquid metabolic support supplement containing 24 ingredients organized around a three-stage weight management framework: turning off the hunger switch, accelerating fat burning, and sustaining long-term results.

The liquid drop format is the immediate differentiator. Unlike capsules that must be broken down in the digestive system, liquid drops absorb sublingually — directly through the tissues under the tongue — which can result in faster and more complete absorption of certain compounds.

With 24 ingredients across amino acids, botanical extracts, and metabolic cofactors, KeySlim Drops is one of the most ambitious formulas in the weight management category. The honest question — which the product earns — is whether 24 ingredients in a liquid formula can each be present at a meaningful dose.

The three-stage framework, however, is genuinely well-structured.`,
  science: `The formula is organized around three sequential metabolic mechanisms:

Stage 1 — Appetite Control: L-Ornithine, Chromium, Gymnema Sylvestre, Eleuthero, and GABA work together to reduce hunger signaling, blunt sweet cravings, and support mood and stress eating patterns — addressing the behavioral and neurological drivers of overeating.

Stage 2 — Fat Burning Acceleration: L-Glutamine, L-Carnitine, Guarana, Raspberry Ketones, Green Tea, African Mango, Forskolin, and Capsicum target fat oxidation, thermogenesis, and metabolic rate — converting the reduced caloric intake from Stage 1 into active fat burning.

Stage 3 — Long-Term Maintenance: Maca Root, Grapefruit Extract, Grape Seed Extract, Tyrosine, L-Tryptophan, Beta-Alanine, and L-Arginine support sustainable calorie burning, thyroid hormone regulation, appetite suppression, and sleep quality — creating the conditions for long-term weight maintenance rather than short-term results that reverse.

The three-stage logic is sound. Each stage addresses a distinct aspect of weight management, and the ingredients within each stage have defined and complementary roles.`,
  benefits: [
    "Three-stage approach addresses appetite, fat burning, and long-term maintenance simultaneously",
    "Liquid sublingual format supports faster, more complete absorption",
    "Broad amino acid and botanical coverage addresses multiple metabolic pathways",
    "Supports thyroid hormone regulation through Tyrosine",
    "GABA and L-Tryptophan support sleep quality — a frequently overlooked weight management factor",
    "Stimulant content from Guarana is natural and moderate",
  ],
  how_to_use: `Take the recommended number of drops under the tongue before meals — the sublingual format works best when held briefly before swallowing. Consistent daily use across all three stages is important for the full framework to operate as designed.

For best results, take before the two largest meals of the day to maximize appetite control and metabolic support at the moments most relevant to caloric intake.`,
  customer_feedback: {
    positives:
      "reduced appetite and sugar cravings within the first 1-2 weeks, improved sleep quality attributed to GABA and L-Tryptophan, convenient liquid format preferred over large capsules.",
    observations:
      "appetite control effects noticed before fat burning effects, works best when taken consistently before meals, three-stage benefits become clearer after 60+ days.",
    complaints:
      "taste is an adjustment for some users, caffeine-sensitive users notice Guarana effect, results vary significantly based on dietary habits.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — with a realistic understanding of what 24 ingredients in a liquid formula means in practice.

The three-stage framework is genuinely well-structured, and several ingredients — L-Carnitine, Forskolin, Gymnema, Green Tea, GABA, L-Tryptophan — have solid research support for their stated roles.

The honest caveat: 24 ingredients in a liquid drop format raises legitimate questions about whether each compound is present at a clinically meaningful dose. The formula is broad by design — it increases the likelihood that something in the formula is relevant to your specific metabolic situation.

For someone who struggles with sleep, stress eating, or thyroid-related metabolic sluggishness — KeySlim Drops addresses angles that most single-mechanism supplements miss.`,
  faq: [
    {
      question: "Why liquid drops instead of capsules?",
      answer:
        "Liquid drops taken sublingually — under the tongue — absorb directly through the mucous membranes without passing through the full digestive system first. This can result in faster and more complete absorption for certain compounds, particularly amino acids and botanical extracts.",
    },
    {
      question: "Does KeySlim Drops contain caffeine?",
      answer:
        "Yes — through Guarana, a natural caffeine source from the Amazon. The release profile of Guarana caffeine is generally smoother than isolated caffeine. If you're sensitive to caffeine, start with a lower dose and assess tolerance.",
    },
    {
      question: "How long before I notice results?",
      answer:
        "Appetite control and reduced sugar cravings are typically the first changes — often within 1-2 weeks. Improved sleep quality is also commonly reported early. Meaningful fat burning and metabolic changes develop over 60-90 days of consistent use.",
    },
    {
      question: "Can I take KeySlim Drops if I have a thyroid condition?",
      answer:
        "KeySlim Drops contains Tyrosine, which supports thyroid hormone regulation. If you have a diagnosed thyroid condition or are on thyroid medication, consult your healthcare provider before use.",
    },
    {
      question: "What makes the three-stage approach different?",
      answer:
        "Most supplements target one mechanism — appetite, thermogenesis, or fat oxidation. KeySlim Drops addresses all three sequentially: first reducing hunger, then accelerating fat burning, then creating the conditions for long-term weight maintenance.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "KeySlim Drops comes with a 60-day money-back guarantee. Contact the official website within 60 days of purchase for a full refund if you're not satisfied.",
    },
  ],
  sources: [
    { label: 'PubMed: "L-Carnitine fat oxidation weight loss clinical"' },
    { label: 'PubMed: "Forskolin lipolysis fat cell metabolism"' },
    { label: 'PubMed: "GABA appetite sleep weight management"' },
    { label: 'PubMed: "L-Tryptophan serotonin appetite suppression"' },
    { label: 'PubMed: "Gymnema sylvestre sugar craving blood sugar"' },
    { label: 'PubMed: "African mango leptin fat oxidation"' },
    { label: 'PubMed: "Tyrosine thyroid hormone metabolism"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "glp-1-plus", reason: "if patented GLP-1 support and appetite control are your primary focus" },
    { slug: "ignitra", reason: "a focused 6-ingredient formula built around Berberine and Glucomannan" },
    { slug: "nagano-tonic", reason: "if adaptogenic stress and cortisol support are part of your weight management picture" },
  ],
};

const ingredients = [
  { section: "Stage 1 — Turn Off the Hunger Switch", name: "L-Ornithine", description: "An amino acid used by athletes and bodybuilders for performance and appetite management. Supports healthy growth hormone levels, which play a role in fat metabolism and muscle preservation during weight loss." },
  { section: "Stage 1 — Turn Off the Hunger Switch", name: "Chromium Picolinate", description: "A highly bioavailable trace mineral that supports insulin sensitivity and blood sugar regulation — breaking the spike-and-crash cycle that drives constant snacking and carbohydrate cravings." },
  { section: "Stage 1 — Turn Off the Hunger Switch", name: "Gymnema Sylvestre", description: 'The "sugar destroyer" — reduces sweet taste perception on the tongue and slows sugar absorption in the gut. A well-studied botanical for appetite control and blood sugar management.' },
  { section: "Stage 1 — Turn Off the Hunger Switch", name: "Eleuthero (Siberian Ginseng)", description: "An adaptogen that helps the body manage stress-related eating. Also supports energy, endurance, and bone strength." },
  { section: "Stage 1 — Turn Off the Hunger Switch", name: "GABA (Gamma-Aminobutyric Acid)", description: "The brain's primary inhibitory neurotransmitter. Supports appetite control, mood stability, stress reduction, and sleep quality — all of which influence weight management through behavioral and hormonal pathways." },

  { section: "Stage 2 — Accelerate Fat Burning", name: "L-Glutamine", description: "An essential amino acid that supports fat burning and muscle preservation during caloric restriction. Helps maintain lean mass while the body uses stored fat for energy." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "L-Carnitine", description: "Plays a direct role in transporting fatty acids into mitochondria — where they're burned for energy. One of the most researched amino acids for fat oxidation and metabolic support." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "Guarana", description: "A natural source of caffeine from the Amazon — providing sustained metabolic stimulation and thermogenesis. The natural release profile of Guarana is generally smoother than isolated caffeine." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "Raspberry Ketones", description: "Natural compounds that may support the breakdown of fat cells and enhance thermogenesis. Most studied in combination with other metabolic ingredients rather than as a standalone compound." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "Green Tea Leaf Extract", description: "Rich in EGCG — one of the most researched thermogenic compounds available. Supports fat oxidation, healthy blood pressure, and metabolic rate through well-documented mechanisms." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "African Mango Extract", description: "Studied for its effects on leptin sensitivity — the hormone that regulates hunger and fat storage. May support healthy fat oxidation without affecting lean muscle mass." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "Forskolin", description: "A plant extract studied for its ability to support the release of stored fat from fat cells through lipolysis. Works synergistically with L-Carnitine to support fat mobilization and oxidation." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "Capsicum (Cayenne)", description: "Supports thermogenesis and healthy metabolic rate through capsaicin. One of the most consistently studied thermogenic botanical ingredients." },
  { section: "Stage 2 — Accelerate Fat Burning", name: "Licorice Extract", description: "Supports digestive health and has anti-inflammatory properties relevant to gut lining health — a dual-function ingredient that supports both metabolic and general wellness." },

  { section: "Stage 3 — Long-Term Fat Burning", name: "Maca Root", description: "An adaptogenic root studied for its ability to support daily calorie burning, energy levels, and hormonal balance — creating a sustainable metabolic baseline for long-term weight management." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "Grapefruit Extract", description: "Contains naringenin — a flavonoid studied for its ability to help prevent long-term fat deposits and support healthy fat metabolism." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "Grape Seed Extract", description: "Rich in proanthocyanidins — antioxidants that support fat metabolism and help reduce fat absorption over time." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "Tyrosine", description: "An amino acid that supports the regulation of thyroid hormones — which directly control metabolic rate. Also supports cognitive function and stress resilience." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "L-Tryptophan", description: "A precursor to serotonin — the neurotransmitter that regulates appetite, mood, and sleep. Supports long-term appetite suppression and healthy sleep cycles, both critical for sustained weight management." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "Beta-Alanine", description: "Supports endurance and allows the body to use accumulated fat as an energy source during physical activity — extending the fat-burning window beyond rest." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "L-Arginine", description: "Supports nitric oxide production and blood flow — helping the body efficiently use stored fat as fuel during activity." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "Astragalus & Panax Ginseng", description: "Two adaptogens included for their broad support of energy, stamina, immune function, and stress resilience — creating the systemic wellness foundation that long-term weight management requires." },
  { section: "Stage 3 — Long-Term Fat Burning", name: "HCL (Hydrochloric Acid)", description: "Supports gastric acid levels essential for breaking down food and absorbing the nutrients in the formula itself — a practical inclusion that supports the bioavailability of the other ingredients." },
];

const pros = [
  "24-ingredient formula covering appetite, fat burning, and long-term maintenance",
  "Liquid sublingual format — faster absorption than standard capsules",
  "L-Carnitine and Forskolin combination is well-supported for fat mobilization",
  "GABA and L-Tryptophan address sleep and stress — often the missing piece in weight management",
  "Free shipping and three digital bonuses on 3 and 6-bottle orders",
  "Strong value at $49/bottle on the 6-bottle package",
];

const cons = [
  "24 ingredients raises questions about individual dosage levels — more ingredients doesn't always equal more effect per compound",
  "Contains Guarana — a natural caffeine source that may not suit caffeine-sensitive users",
  "60-day guarantee is shorter than some competitors — though sufficient for an initial trial",
];

const verdict = `KeySlim Drops earns its place through a genuinely differentiated approach — liquid sublingual delivery, a three-stage metabolic framework, and 24 ingredients that collectively address weight management from angles most supplements ignore: sleep quality, thyroid regulation, stress eating, and long-term fat storage prevention.

The formula complexity is both its greatest strength and the one honest question worth asking before you buy. If you're looking for a broad-spectrum metabolic support formula in liquid format — particularly if sleep, stress, or thyroid function are factors — KeySlim Drops is worth serious consideration.`;

const { data: current } = await supabase.from("products").select("pricing").eq("slug", "keyslim-drops").maybeSingle();
const pricing = current.pricing.map((tier) => ({ ...tier, original_price_per_unit: 99 }));

const { data, error } = await supabase
  .from("products")
  .update({
    editorial,
    ingredients,
    pros,
    cons,
    verdict,
    pricing,
    bonus_note: "Included with 3 and 6 bottle orders.",
  })
  .eq("slug", "keyslim-drops")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
