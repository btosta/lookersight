import { createAdminClient } from "@/lib/supabase/admin";
import type { Category } from "@/lib/types";
import { ProductForm } from "../product-form";
import { createProduct } from "../actions";

export default async function NewProductPage() {
  const supabase = createAdminClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name")
    .returns<Category[]>();

  return (
    <div>
      <h1>New product</h1>
      <ProductForm action={createProduct} categories={categories ?? []} />
    </div>
  );
}
