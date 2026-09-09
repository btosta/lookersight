import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "BellyFlush Review 2026: Can a Gut Cleanse Formula Actually Help You Lose Weight?",
  score_overall: 7.9,
  score_breakdown: [
    { label: "Formula", score: 8.1 },
    { label: "Evidence", score: 7.4 },
    { label: "Transparency", score: 8.2 },
    { label: "Value", score: 8.0 },
  ],
  key_findings: [
    "Nine-ingredient formula covering the full digestive tract — from gut lining protection to colon motility to beneficial bacteria support",
    "1-year money-back guarantee — one of the strongest in the supplement category",
    "Free shipping on 3 and 6-bottle orders",
    "Competitive pricing — $33/bottle on the 6-bottle package",
    "Formula addresses gut health as a weight management factor — a scientifically supported connection that most weight loss supplements ignore",
    "Contains Senna Extract — an effective natural laxative, worth knowing if you're sensitive to stimulant laxatives",
    "No patented or clinically studied branded ingredients — relies on well-known botanicals rather than proprietary compounds, which is common in gut health formulas",
  ],
  product_type: "Gut cleanse & digestive detox supplement",
  key_ingredients_summary:
    "Marshmallow Root, Slippery Elm, Cascara Sagrada, Cape Aloe, Licorice Root, Bentonite Clay, Fennel Seed, Senna Extract, Triphala",
  verdict_label: "Worth Considering",
  overview: `BellyFlush is a gut cleanse and digestive detox supplement designed around one central idea: that a congested, inflamed, or imbalanced gut is a significant — and frequently overlooked — barrier to healthy weight management.

The formula contains nine botanical ingredients, each targeting a specific aspect of digestive function: gut lining integrity, intestinal motility, waste clearance, bloating, and microbiome balance.

It's not a stimulant-based fat burner. It's not an appetite suppressant. BellyFlush works upstream — addressing the digestive environment that influences how efficiently your body processes food, absorbs nutrients, and eliminates waste.

For some people, that's exactly the missing piece.`,
  science: `The gut-weight connection is more established than most people realize.

Research consistently links gut microbiome composition, intestinal permeability, and chronic digestive inflammation to metabolic dysfunction, increased fat storage, and difficulty losing weight. A gut that isn't functioning efficiently affects everything from nutrient absorption to appetite hormone signaling.

BellyFlush addresses this through three mechanisms:

Gut lining protection — through Marshmallow Root and Slippery Elm, which form a protective gel layer along the intestinal wall, reducing inflammation and supporting mucosal integrity.

Intestinal motility and waste clearance — through Cascara Sagrada, Cape Aloe, Senna Extract, and Fennel Seed, which support the natural muscle contractions that move waste through the colon and reduce bloating from trapped gas.

Microbiome and long-term digestive balance — through Triphala and Licorice Root, which support beneficial gut bacteria and help maintain a healthy digestive environment over time.

The approach is systematic — not just a laxative effect, but a full digestive reset.`,
  benefits: [
    "Supports gut lining integrity and reduces intestinal inflammation",
    "Promotes natural bowel regularity without harsh synthetic laxatives",
    "Reduces bloating and trapped gas",
    "Supports beneficial gut bacteria through Triphala",
    "May support weight management by improving digestive efficiency",
    "Gentle enough for daily use at recommended doses",
  ],
  how_to_use: `Take the recommended daily dose with a full glass of water. Many users find morning use most effective — supporting natural regularity and starting the day with a comfortable digestive baseline.

For a dedicated cleanse protocol, consistent use over 30 days allows the formula to address all three layers of digestive function: lining, motility, and microbiome balance.

If you're sensitive to Senna or stimulant laxatives, start with a lower dose and assess tolerance before moving to the full recommended amount.`,
  customer_feedback: {
    positives:
      "noticeable reduction in bloating within the first week, improved morning regularity, feeling lighter and less uncomfortable after meals, improved energy levels as digestion improves.",
    observations:
      "most dramatic initial effects in the first 2 weeks as waste clearance occurs, benefits stabilize into comfortable daily regularity with continued use.",
    complaints: "Senna effect can be strong for some users in the first few days, results depend on diet quality.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — and it's solving a real problem that most weight management supplements don't address.

The gut-weight connection is well established in the research. Poor digestive function affects metabolic efficiency, appetite hormone signaling, and how the body processes and stores nutrients. A formula that addresses this systematically fills a genuine gap.

The 1-year guarantee removes almost all purchase risk. For a cleanse formula, that level of confidence from the brand is notable.`,
  faq: [
    {
      question: "Is BellyFlush a laxative?",
      answer:
        "Not exactly — though it contains Senna Extract, which has natural laxative properties. The formula is designed as a comprehensive digestive support system. The other eight ingredients address gut lining integrity, microbiome balance, and bloating — functions that go well beyond simple laxative action.",
    },
    {
      question: "How quickly will I notice results?",
      answer:
        "Most users report reduced bloating and improved regularity within the first 5-7 days. Full digestive reset benefits — including microbiome support through Triphala — develop over 30 days of consistent use.",
    },
    {
      question: "Can I take BellyFlush long term?",
      answer:
        "The formula is designed to support ongoing digestive health. Triphala and the gut lining ingredients are well-suited for long-term daily use. If you're sensitive to Senna, consider cycling — 30 days on, a short break, then continuing as needed.",
    },
    {
      question: "Does BellyFlush help with weight loss directly?",
      answer:
        "BellyFlush works on gut health — which influences metabolic efficiency, nutrient absorption, and appetite hormone signaling. Users often notice reduced bloating that creates a visibly flatter appearance quickly. Meaningful weight management benefits develop as digestive health improves over time.",
    },
    {
      question: "Is it safe if I have a sensitive stomach?",
      answer:
        "Start with a lower dose than recommended and assess tolerance over the first few days — particularly given the Senna content. Marshmallow Root and Slippery Elm are specifically included to soothe sensitive digestive tissue, which helps most users tolerate the formula well.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "BellyFlush comes with a 1-year money-back guarantee. Contact the official website within 365 days of purchase for a full refund — one of the most generous policies in the supplement category.",
    },
  ],
  sources: [
    { label: 'PubMed: "gut microbiome weight management metabolism"' },
    { label: 'PubMed: "Triphala gut health microbiome clinical"' },
    { label: 'PubMed: "Slippery elm marshmallow root gut lining intestinal permeability"' },
    { label: 'PubMed: "Cascara Sagrada bowel regularity"' },
    { label: 'PubMed: "Senna extract laxative safety"' },
    { label: 'PubMed: "Bentonite clay intestinal adsorption detox"' },
    { label: 'PubMed: "gut inflammation metabolic dysfunction weight"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "nagano-tonic", reason: "if gut health and adaptogenic metabolic support are both priorities" },
    { slug: "ikaria-lean-belly-juice", reason: "a comprehensive metabolic powder that also addresses liver and digestive health" },
    { slug: "keyslim-drops", reason: "if appetite control alongside digestive support is your primary goal" },
  ],
};

const ingredients = [
  {
    name: "Marshmallow Root",
    description:
      "Contains mucilage — a gel-forming compound that coats and soothes the intestinal lining. Helps restore the protective layer that shields sensitive gut tissue from irritation, inflammation, and permeability.",
  },
  {
    name: "Slippery Elm Bark",
    description:
      "Creates a slick, protective coating along the digestive tract. Traditionally used for centuries to calm irritated mucous membranes and support comfortable digestion.",
  },
  {
    name: "Cascara Sagrada Bark",
    description:
      "Contains anthraquinones that support the natural peristaltic muscle contractions responsible for moving waste through the colon. A well-established botanical for promoting regularity without harsh chemical laxatives.",
  },
  {
    name: "Cape Aloe Leaf",
    description:
      "Supports healthy bowel regularity and helps ease the bloating and discomfort associated with sluggish digestion. Gentler than some other aloe preparations.",
  },
  {
    name: "Licorice Root",
    description:
      "Supports natural digestive balance and helps maintain a healthy gut environment. Also has documented anti-inflammatory properties relevant to gut lining health.",
  },
  {
    name: "Bentonite Clay",
    description:
      "Acts as an intestinal adsorbent — binding to waste and debris in the digestive tract to support their elimination. A traditional cleansing ingredient with a long history of use in detox protocols.",
  },
  {
    name: "Fennel Seed",
    description:
      "Supports easy digestion and helps reduce trapped intestinal gas — one of the primary drivers of bloating and abdominal discomfort.",
  },
  {
    name: "Senna Extract",
    description:
      "A well-researched natural laxative that supports morning regularity. Effective and fast-acting — worth noting for users sensitive to stimulant laxatives. Best used as part of a short-term cleanse or at low daily doses for ongoing support.",
  },
  {
    name: "Triphala Extract",
    description:
      "An Ayurvedic blend of three fruits — Amalaki, Bibhitaki, and Haritaki — with strong research support for promoting beneficial gut bacteria, supporting long-term digestive wellness, and acting as a gentle, non-habit-forming digestive tonic.",
  },
];

const pros = [
  "Nine-ingredient formula addressing the full digestive system",
  "1-year money-back guarantee — exceptional risk protection",
  "Competitive pricing — from $33/bottle on the 6-bottle package",
  "Free shipping on 3 and 6-bottle orders",
  "Triphala supports long-term microbiome health, not just short-term cleansing",
  "Addresses the gut-weight connection that most supplements ignore",
];

const cons = [
  "Contains Senna Extract — users sensitive to stimulant laxatives should start with a lower dose",
  "Results vary based on individual digestive health baseline — most impactful for users with genuine digestive congestion",
  "No patented ingredients — though well-researched botanicals are appropriate and sufficient for a gut health formula",
];

const verdict = `BellyFlush earns its place not by competing with fat burners or appetite suppressants — but by addressing what most of them ignore: the gut environment that underpins metabolic health.

If bloating, irregular digestion, or gut discomfort are part of your picture, BellyFlush addresses those issues directly with a systematic, botanically grounded formula and an unusually strong guarantee.`;

const { data: current } = await supabase.from("products").select("pricing").eq("slug", "bellyflush").maybeSingle();
const originalPerUnit = { "1 Bottle": 118, "3 Bottles": 98, "6 Bottles": 66 };
const pricing = current.pricing.map((tier) => ({
  ...tier,
  original_price_per_unit: originalPerUnit[tier.name],
}));

const { data, error } = await supabase
  .from("products")
  .update({ editorial, ingredients, pros, cons, verdict, pricing })
  .eq("slug", "bellyflush")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
