import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const { data: categories } = await supabase.from("categories").select("id,slug");
const catId = (slug) => categories.find((c) => c.slug === slug)?.id ?? null;

const products = [
  {
    slug: "burntide",
    name: "BurnTide",
    category_id: catId("fat-burner"),
    ingredients: ["Apple Cider Vinegar", "BHB Salts (Calcium, Magnesium, Sodium)"],
    guarantee_info: "60-day money-back guarantee.",
    shipping_info: "Shipping charged on the 1-bottle order; free shipping on 3 and 6 bottles.",
    price: 79,
    currency: "USD",
    pricing: [
      { name: "1 Bottle", price_per_unit: 79, total_price: 79 },
      { name: "3 Bottles", price_per_unit: 69, total_price: 207 },
      { name: "6 Bottles", price_per_unit: 49, total_price: 294, is_popular: true },
    ],
  },
  {
    slug: "glp-1-plus",
    name: "GLP-1 Plus",
    category_id: catId("glp-1-adjacent"),
    ingredients: [
      "GlucoVantage® (Dihydroberberine)",
      "Chromium Picolinate",
      "Gymnema Sylvestre",
      "Cinnamon Extract",
      "CaloriBurn GP®",
    ],
    guarantee_info: "90-day money-back guarantee.",
    shipping_info: "Shipping charged on the 1-bottle order; free shipping on 3 and 6 bottles.",
    price: 79.95,
    currency: "USD",
    pricing: [
      { name: "1 Bottle", price_per_unit: 79.95, total_price: 79.95 },
      { name: "3 Bottles", price_per_unit: 71.65, total_price: 214.95 },
      { name: "6 Bottles", price_per_unit: 66.65, total_price: 399.9, is_popular: true },
    ],
  },
  {
    slug: "electroslim",
    name: "ElectroSlim",
    category_id: catId("glp-1-adjacent"),
    ingredients: [
      "Sukre™",
      "Metabolyte™",
      "CapsiMax®",
      "Chromium Picolinate",
      "Magnesium Citrate",
      "L-Taurine",
    ],
    guarantee_info: "1-year money-back guarantee.",
    shipping_info: "Shipping charged on the 1-jar order; free shipping on 3 and 6 jars.",
    price: 59,
    currency: "USD",
    pricing: [
      { name: "1 Jar", price_per_unit: 59, total_price: 59 },
      { name: "3 Jars", price_per_unit: 49, total_price: 147 },
      { name: "6 Jars", price_per_unit: 33, total_price: 198, is_popular: true },
    ],
  },
  {
    slug: "leptozan",
    name: "LeptoZan",
    category_id: catId("metabolism"),
    ingredients: [
      "Ionic Magnesium",
      "Potassium",
      "Zinc",
      "Chromium",
      "Selenium",
      "Natural Calcium & Chloride",
    ],
    guarantee_info: "90-day money-back guarantee.",
    shipping_info: "$19.95 shipping on the 2-bottle order; free shipping on 3 and 6 bottles.",
    price: 79,
    currency: "USD",
    pricing: [
      { name: "2 Bottles", price_per_unit: 79, total_price: 158 },
      { name: "3 Bottles", price_per_unit: 69, total_price: 207 },
      { name: "6 Bottles", price_per_unit: 49, total_price: 294, is_popular: true },
    ],
  },
  {
    slug: "bellyflush",
    name: "BellyFlush",
    category_id: catId("detox-cleanse"),
    ingredients: [
      "Marshmallow Root",
      "Slippery Elm",
      "Cascara Sagrada",
      "Cape Aloe",
      "Licorice Root",
      "Bentonite Clay",
      "Fennel Seed",
      "Senna Extract",
      "Triphala",
    ],
    guarantee_info: "1-year money-back guarantee.",
    shipping_info: "Shipping charged on the 1-bottle order; free shipping on 3 and 6 bottles.",
    price: 59,
    currency: "USD",
    pricing: [
      { name: "1 Bottle", price_per_unit: 59, total_price: 59 },
      { name: "3 Bottles", price_per_unit: 49, total_price: 147 },
      { name: "6 Bottles", price_per_unit: 33, total_price: 198, is_popular: true },
    ],
  },
  {
    slug: "gluco6",
    name: "Gluco6",
    category_id: catId("fat-burner"),
    ingredients: ["Sukre™", "TeaCrine®", "Gymnema Sylvestre", "Chromium", "Ceylon Cinnamon", "Green Tea"],
    guarantee_info: "60-day money-back guarantee.",
    shipping_info: "$9.95 shipping on the 2-bottle order; free shipping on 3 and 6 bottles.",
    price: 69,
    currency: "USD",
    pricing: [
      { name: "2 Bottles", price_per_unit: 69, total_price: 138 },
      { name: "3 Bottles", price_per_unit: 49, total_price: 147 },
      { name: "6 Bottles", price_per_unit: 39, total_price: 234, is_popular: true },
    ],
  },
  {
    slug: "ikaria-lean-belly-juice",
    name: "Ikaria Lean Belly Juice",
    category_id: catId("fat-burner"),
    ingredients: [
      "Fucoxanthin",
      "Panax Ginseng",
      "Bioperine",
      "Resveratrol",
      "EGCG",
      "Taraxacum",
      "Citrus Pectin",
      "Milk Thistle",
      "+8 additional antioxidants",
    ],
    guarantee_info: "180-day money-back guarantee.",
    shipping_info: "Shipping charged on the 1-bottle order; free shipping plus bonuses on 3 and 6 bottles.",
    price: 69,
    currency: "USD",
    pricing: [
      { name: "1 Bottle", price_per_unit: 69, total_price: 69 },
      { name: "3 Bottles", price_per_unit: 59, total_price: 177 },
      { name: "6 Bottles", price_per_unit: 39, total_price: 234, is_popular: true },
    ],
  },
  {
    slug: "keyslim-drops",
    name: "KeySlim Drops",
    category_id: catId("fat-burner"),
    ingredients: [
      "L-Ornithine",
      "Chromium",
      "Gymnema",
      "GABA",
      "L-Glutamine",
      "L-Carnitine",
      "Guarana",
      "Raspberry Ketones",
      "Green Tea",
      "African Mango",
      "Maca Root",
      "Grapefruit Extract",
    ],
    guarantee_info: "60-day money-back guarantee.",
    shipping_info: "Shipping charged on the 1-bottle order; free shipping plus bonuses on 3 and 6 bottles.",
    price: 79,
    currency: "USD",
    pricing: [
      { name: "1 Bottle (was $99)", price_per_unit: 79, total_price: 79 },
      { name: "3 Bottles", price_per_unit: 59, total_price: 177 },
      { name: "6 Bottles", price_per_unit: 49, total_price: 294, is_popular: true },
    ],
  },
];

const rows = products.map((p) => ({
  ...p,
  is_published: false,
  affiliate_links: {},
  default_affiliate_link: null,
}));

const { data, error } = await supabase.from("products").upsert(rows, { onConflict: "slug" }).select("slug,name");
console.log(JSON.stringify({ inserted: data?.map((d) => d.slug), error }, null, 2));
