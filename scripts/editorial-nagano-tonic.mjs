import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "Nagano Tonic Review 2026: The Japanese Longevity Formula for Weight Loss — Does the Science Hold Up?",
  score_overall: 8.3,
  score_breakdown: [
    { label: "Formula", score: 8.6 },
    { label: "Evidence", score: 8.1 },
    { label: "Transparency", score: 8.2 },
    { label: "Value", score: 8.2 },
  ],
  key_findings: [
    "20+ ingredient formula combining a primary metabolic blend with a proprietary antioxidant complex",
    "Inspired by the dietary patterns of Nagano — a Japanese region consistently associated with longevity and low obesity rates",
    "Ashwagandha and Eleuthero Root address cortisol and stress — a real weight management barrier most supplements ignore",
    "180-day money-back guarantee — exceptional risk protection",
    "Free shipping on 6-bottle orders",
    "Three digital bonuses on 3 and 6-bottle orders",
    "Formula shares structural similarities with Ikaria Lean Belly Juice — the adaptogenic emphasis here is the meaningful differentiator",
    "No patented or clinically branded ingredients — relies on well-researched botanicals rather than proprietary compounds",
  ],
  product_type: "Metabolic support powder",
  form: "Powder (drink mix)",
  key_ingredients_summary:
    "Camu Camu, EGCG, Mangosteen, Panax Ginseng, Ashwagandha, Acerola, Eleuthero Root, Cinnamon Cassia, Ginger, Inulin + 8 antioxidants",
  verdict_label: "Strong Overall Pick",
  overview: `Nagano Tonic is a powdered metabolic support supplement drawing inspiration from the dietary traditions of Nagano Prefecture — a mountainous region of Japan that has consistently recorded some of the lowest obesity rates and highest longevity figures in a country already known for exceptional health outcomes.

The formula combines 12 primary ingredients with a proprietary blend of 8 antioxidant superfoods — creating a broad-spectrum metabolic, energy, and longevity support formula designed for daily use.

Where many weight management supplements focus narrowly on appetite or thermogenesis, Nagano Tonic takes a wider view: metabolism, energy, gut health, stress resilience, and cellular antioxidant protection — addressing the systemic conditions that healthy weight management depends on.`,
  science: `The formula operates across four interconnected mechanisms:

Metabolism and fat oxidation — through EGCG, Cinnamon Cassia, Ginger, and Mangosteen, all of which have published research on thermogenesis, fat burning, and metabolic rate support.

Energy and adaptogenic support — through Ashwagandha, Eleuthero Root, and Panax Ginseng, which help the body manage stress, sustain energy, and maintain hormonal balance — all of which directly influence weight regulation.

Gut health and appetite regulation — through Inulin (a prebiotic fiber) and Panax Ginseng, supporting healthy gut bacteria, satiety signaling, and digestive efficiency.

Cellular antioxidant protection — through Camu Camu, Acerola, and the proprietary superfood blend (Barley Grass, Spinach, Blueberry, Asparagus, Cranberry, Pomegranate, Broccoli, Spirulina), supporting the cellular environment in which metabolic processes operate.

The adaptogenic emphasis — Ashwagandha and Eleuthero — is a meaningful differentiator. Chronic stress elevates cortisol, which drives fat storage and appetite dysregulation. A formula that addresses stress physiology alongside metabolism is tackling a real and often overlooked weight management barrier.`,
  benefits: [
    "Supports fat oxidation and thermogenesis through multiple botanical pathways",
    "Addresses stress and cortisol — a frequently overlooked driver of fat storage",
    "Prebiotic Inulin supports gut health and sustained satiety",
    "Broad adaptogenic support for energy, sleep, and hormonal balance",
    "Exceptional antioxidant coverage through Camu Camu, Acerola, and the superfood blend",
    "180-day guarantee makes long-term trial essentially risk-free",
  ],
  how_to_use: `Mix one scoop into water or a beverage of your choice once daily. Morning use is most effective — taken before or with breakfast to activate metabolic and adaptogenic benefits throughout the day.

Consistent daily use over 90-180 days allows the adaptogenic and metabolic ingredients to build their full effect — particularly Ashwagandha and Eleuthero, which produce cumulative benefits with regular use.`,
  customer_feedback: {
    positives:
      "improved energy and stress resilience within 2-3 weeks, reduced stress-related cravings, improved sleep quality attributed to Ashwagandha, gradual but consistent metabolic improvements over 90+ days.",
    observations:
      "adaptogenic benefits — energy, sleep, stress — often noticed before scale weight changes, most impactful for users who identify stress or cortisol as a factor in their weight struggles.",
    complaints:
      "results take longer than marketing implies for users expecting rapid fat loss, powder format not ideal for all lifestyles.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — and its adaptogenic emphasis gives it a genuine differentiator in a crowded market.

The inclusion of Ashwagandha and Eleuthero Root alongside metabolic ingredients like EGCG, Ginger, and Cinnamon creates a formula that addresses both the metabolic and the physiological stress factors that drive weight gain and make weight loss difficult.

The 180-day guarantee removes almost all financial risk. Six months is enough time to experience meaningful results — and request a refund if you don't.`,
  faq: [
    {
      question: "What is the connection between Nagano and this formula?",
      answer:
        "Nagano Prefecture in Japan consistently records some of the lowest obesity rates and highest longevity figures in the world. The formula draws inspiration from the dietary and lifestyle patterns associated with that region — particularly the emphasis on whole-food antioxidants, adaptogens, and metabolic botanicals found in traditional Japanese diets.",
    },
    {
      question: "How is Nagano Tonic different from Ikaria Lean Belly Juice?",
      answer:
        "Both are comprehensive metabolic powders with antioxidant blends. The key differentiator is Nagano Tonic's adaptogenic emphasis — Ashwagandha and Eleuthero Root address stress, cortisol, and sleep in a way Ikaria Lean Belly Juice doesn't prioritize. If stress and cortisol are factors in your weight management, Nagano Tonic is the more targeted choice.",
    },
    {
      question: "How long before I notice results?",
      answer:
        "Adaptogenic benefits — improved energy, reduced stress cravings, better sleep — are typically the first changes noticed within 2-3 weeks. Meaningful metabolic and fat oxidation benefits develop over 90-180 days of consistent daily use.",
    },
    {
      question: "Does Nagano Tonic contain caffeine?",
      answer:
        "EGCG from Green Tea Extract contains naturally occurring caffeine in small amounts. The formula does not contain added caffeine or stimulants — the energy support comes primarily from the adaptogenic and metabolic ingredients.",
    },
    {
      question: "Can I mix it with something other than water?",
      answer: "Yes — the powder format is flexible. Many users add it to smoothies, juice, or morning beverages.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Nagano Tonic comes with a 180-day money-back guarantee. Contact the official website within 180 days of purchase for a full refund if you're not satisfied.",
    },
  ],
  sources: [
    { label: 'PubMed: "Ashwagandha cortisol stress weight management"' },
    { label: 'PubMed: "EGCG green tea thermogenesis fat oxidation"' },
    { label: 'PubMed: "Panax ginseng gut microbiome metabolism"' },
    { label: 'PubMed: "Inulin prebiotic satiety gut health"' },
    { label: 'PubMed: "Momordica charantia glucose metabolism fat"' },
    { label: 'PubMed: "Camu Camu antioxidant metabolism"' },
    { label: 'PubMed: "Ginger gingerol thermogenesis blood sugar"' },
    { label: 'PubMed: "Eleuthero adaptogen energy endurance"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "ikaria-lean-belly-juice", reason: "a similarly comprehensive metabolic powder with stronger liver and gut health emphasis" },
    { slug: "keyslim-drops", reason: "if liquid format and three-stage appetite control are your preference" },
    { slug: "electroslim", reason: "if GLP-1 support and electrolyte balance are your primary focus" },
  ],
};

const ingredients = [
  {
    name: "Camu Camu",
    description:
      "A South American superfruit exceptionally rich in Vitamin C and antioxidants. Research suggests it supports metabolism by igniting fat-burning pathways at a cellular level while providing a natural energy boost and supporting overall vitality.",
  },
  {
    name: "EGCG (Green Tea Extract)",
    description:
      "One of the most researched thermogenic compounds available. Supports fat oxidation, healthy metabolic rate, and energy levels through well-documented catechin-driven thermogenesis.",
  },
  {
    name: "Mangosteen",
    description:
      "A nutrient-dense tropical fruit rich in xanthones — antioxidants studied for their anti-inflammatory, immune-supporting, and metabolic properties. Research suggests Mangosteen supports fat loss through its fiber content, antioxidant activity, and ability to maintain healthy blood sugar levels.",
  },
  {
    name: "Panax Ginseng",
    description:
      "Used therapeutically for millennia across East Asia. Research suggests Panax Ginseng supports the composition of healthy gut bacteria — influencing how calories are burned rather than stored. Also studied for energy and metabolic support.",
  },
  {
    name: "Momordica Charantia (Bitter Melon)",
    description:
      "A remarkable botanical with a long history in traditional medicine for metabolic support. Research suggests it helps the body convert carbohydrates into energy rather than storing them as fat — supporting healthy glucose metabolism and sustained energy levels.",
  },
  {
    name: "Ashwagandha",
    description:
      "One of the most researched adaptogens available. Supports healthy cortisol regulation, stress-induced craving management, and metabolic efficiency. Also studied for sleep quality and energy — both relevant to weight management. A meaningful addition that most metabolic formulas omit entirely.",
  },
  {
    name: "Acerola",
    description:
      "Rich in Vitamin C and antioxidants — supports appetite regulation, energy production, and broad cellular health. Its antioxidant density contributes to the formula's overall protective and vitality-supporting profile.",
  },
  {
    name: "Eleuthero Root (Siberian Ginseng)",
    description:
      "A well-studied adaptogen that supports endurance, cardiac function, and metabolic rate. Also supports brain health and stress resilience — helping the body maintain metabolic efficiency under the conditions that typically derail weight management efforts.",
  },
  {
    name: "Alfalfa Leaf",
    description:
      "Supports healthy blood sugar levels and contributes calming, focus-supporting properties. A foundational wellness ingredient that supports the metabolic baseline.",
  },
  {
    name: "Cinnamon Cassia",
    description:
      "Supports blood sugar regulation and metabolic rate through its polyphenol content. Its warming thermogenic effect enhances calorie expenditure and supports steady energy throughout the day.",
  },
  {
    name: "Ginger",
    description:
      "Supports thermogenesis through gingerol — enhancing calorie burning by raising body temperature. Also supports healthy blood sugar levels, reducing hunger and optimizing energy reserves.",
  },
  {
    name: "Inulin",
    description:
      "A prebiotic soluble fiber that promotes satiety, supports beneficial gut bacteria, and helps maintain healthy blood sugar levels — providing consistent energy and reducing cravings between meals.",
  },
  {
    name: "Proprietary Antioxidant Blend",
    description:
      "Barley Grass, Spinach, Blueberry, Asparagus, Cranberry, Pomegranate, Broccoli, Spirulina — eight superfoods providing broad cellular antioxidant protection and supporting the systemic health that metabolic efficiency depends on.",
  },
];

const pros = [
  "20+ ingredient formula covering metabolism, stress, gut health, and antioxidant protection",
  "Ashwagandha and Eleuthero address cortisol and stress — a real weight management barrier most supplements ignore",
  "180-day money-back guarantee — exceptional risk protection",
  "Three free digital bonuses on 3 and 6-bottle orders",
  "Strong value at $39/bottle on the 6-bottle package",
  "Inulin provides prebiotic gut support alongside metabolic ingredients",
];

const cons = [
  "Formula shares structural similarities with Ikaria Lean Belly Juice — the adaptogenic emphasis is the key differentiator between the two",
  "Powder format requires daily mixing — less convenient than capsules for some users",
  "No patented ingredients — third-party testing not publicly confirmed, common across most supplement brands in this category",
];

const verdict = `Nagano Tonic earns its score through genuine formula breadth and a meaningful differentiator: the adaptogenic emphasis on stress, cortisol, and energy management that most weight management supplements don't address at all.

If stress, poor sleep, or cortisol-driven cravings are part of your weight management picture — Nagano Tonic is addressing those factors directly with a well-constructed, comprehensively supported formula.

For someone who has tried stimulant-based fat burners without lasting results, the adaptogenic, stress-first approach here is worth serious consideration.`;

const { data: current } = await supabase.from("products").select("pricing").eq("slug", "nagano-tonic").maybeSingle();
const pricing = current.pricing.map((tier) => ({ ...tier, original_price_per_unit: 127 }));

const { data, error } = await supabase
  .from("products")
  .update({ editorial, ingredients, pros, cons, verdict, pricing })
  .eq("slug", "nagano-tonic")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
