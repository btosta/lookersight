import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Category, Product } from "@/lib/types";
import { ProductForm } from "../product-form";
import { updateProduct } from "../actions";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createAdminClient();

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase.from("products").select("*").eq("id", id).maybeSingle<Product>(),
    supabase.from("categories").select("*").order("name").returns<Category[]>(),
  ]);

  if (!product) notFound();

  const updateProductWithId = updateProduct.bind(null, id);

  return (
    <div>
      <h1>Edit product</h1>
      <ProductForm action={updateProductWithId} categories={categories ?? []} product={product} />
    </div>
  );
}
