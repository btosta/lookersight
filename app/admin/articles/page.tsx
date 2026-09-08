import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Article } from "@/lib/types";
import { deleteArticle } from "./actions";

export default async function AdminArticlesPage() {
  const supabase = createAdminClient();
  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Article[]>();

  if (error) throw new Error(error.message);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Articles</h1>
        <Link href="/admin/articles/new">+ New article</Link>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
            <th>Title</th>
            <th>Slug</th>
            <th>Type</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {articles?.map((article) => (
            <tr key={article.id} style={{ borderBottom: "1px solid #eee" }}>
              <td>{article.title}</td>
              <td>{article.slug}</td>
              <td>{article.article_type}</td>
              <td>{article.status}</td>
              <td style={{ display: "flex", gap: 8 }}>
                <Link href={`/admin/articles/${article.id}`}>Edit</Link>
                <form action={deleteArticle}>
                  <input type="hidden" name="id" value={article.id} />
                  <button type="submit">Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {articles?.length === 0 && <p>No articles yet.</p>}
    </div>
  );
}
