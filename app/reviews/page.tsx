import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import type { Product } from "@/lib/types";

export const metadata: Metadata = {
  title: "Reviews — LookerSight",
  description: "Independent, evidence-checked reviews scored with the LookerSight Method.",
};

export default async function ReviewsIndexPage() {
  const supabase = await createClient();
  const { data: products, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .returns<Product[]>();

  if (error) throw new Error(error.message);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading eyebrow="Reviews" title="Every product we've looked closer at" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {products?.length === 0 && <p className="mt-6 text-soft-gray">No reviews published yet.</p>}
    </div>
  );
}
