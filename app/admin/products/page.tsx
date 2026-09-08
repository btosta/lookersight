import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Product } from "@/lib/types";
import { deleteProduct } from "./actions";

export default async function AdminProductsPage() {
  const supabase = createAdminClient();
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Product[]>();

  if (error) throw new Error(error.message);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Products</h1>
        <Link href="/admin/products/new">+ New product</Link>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
            <th>Name</th>
            <th>Slug</th>
            <th>Published</th>
            <th>Rating</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products?.map((product) => (
            <tr key={product.id} style={{ borderBottom: "1px solid #eee" }}>
              <td>{product.name}</td>
              <td>{product.slug}</td>
              <td>{product.is_published ? "Yes" : "No"}</td>
              <td>{product.rating ?? "—"}</td>
              <td style={{ display: "flex", gap: 8 }}>
                <Link href={`/admin/products/${product.id}`}>Edit</Link>
                <form action={deleteProduct}>
                  <input type="hidden" name="id" value={product.id} />
                  <button type="submit">Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {products?.length === 0 && <p>No products yet.</p>}
    </div>
  );
}
