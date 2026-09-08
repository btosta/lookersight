import type { Article, Category } from "@/lib/types";

const fieldStyle: React.CSSProperties = { display: "block", width: "100%", padding: 8, marginTop: 4 };
const rowStyle: React.CSSProperties = { marginBottom: 16 };

export function ArticleForm({
  action,
  categories,
  article,
}: {
  action: (formData: FormData) => void;
  categories: Category[];
  article?: Article;
}) {
  return (
    <form action={action} style={{ maxWidth: 640 }}>
      <div style={rowStyle}>
        <label>
          Slug
          <input name="slug" defaultValue={article?.slug} required style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Title
          <input name="title" defaultValue={article?.title} required style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Excerpt
          <textarea name="excerpt" defaultValue={article?.excerpt ?? ""} rows={2} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Content
          <textarea name="content" defaultValue={article?.content ?? ""} rows={10} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Cover image URL
          <input name="cover_image_url" defaultValue={article?.cover_image_url ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Category
          <select name="category_id" defaultValue={article?.category_id ?? ""} style={fieldStyle}>
            <option value="">— none —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Type
          <select name="article_type" defaultValue={article?.article_type ?? "article"} style={fieldStyle}>
            <option value="article">Article</option>
            <option value="review">Review</option>
            <option value="listicle">Listicle</option>
            <option value="guide">Guide</option>
            <option value="news">News</option>
          </select>
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Author name
          <input name="author_name" defaultValue={article?.author_name ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Status
          <select name="status" defaultValue={article?.status ?? "draft"} style={fieldStyle}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          SEO title
          <input name="seo_title" defaultValue={article?.seo_title ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          SEO description
          <textarea name="seo_description" defaultValue={article?.seo_description ?? ""} rows={2} style={fieldStyle} />
        </label>
      </div>

      <button type="submit" style={{ padding: "8px 16px" }}>
        {article ? "Save changes" : "Create article"}
      </button>
    </form>
  );
}
