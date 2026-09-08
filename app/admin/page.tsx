import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";

export default async function AdminDashboard() {
  const supabase = createAdminClient();

  const [
    { count: productCount, error: productsError },
    { count: articleCount, error: articlesError },
    { count: clickCount, error: clicksError },
    { count: leadCount, error: leadsError },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("articles").select("*", { count: "exact", head: true }),
    supabase.from("clicks").select("*", { count: "exact", head: true }),
    supabase.from("leads").select("*", { count: "exact", head: true }),
  ]);

  const error = productsError ?? articlesError ?? clicksError ?? leadsError;
  if (error) throw new Error(error.message);

  return (
    <div>
      <h1>Dashboard</h1>
      <ul>
        <li>
          <Link href="/admin/products">Products</Link>: {productCount ?? 0}
        </li>
        <li>
          <Link href="/admin/articles">Articles</Link>: {articleCount ?? 0}
        </li>
        <li>
          <Link href="/admin/clicks">Clicks</Link>: {clickCount ?? 0}
        </li>
        <li>Leads: {leadCount ?? 0}</li>
      </ul>
    </div>
  );
}
