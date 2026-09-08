"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { isValidAdminSessionToken, ADMIN_COOKIE_NAME } from "@/lib/auth";

async function assertAdmin() {
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  if (!isValidAdminSessionToken(token)) {
    throw new Error("Unauthorized");
  }
}

function articlePayload(formData: FormData) {
  const status = String(formData.get("status") ?? "draft");

  return {
    slug: String(formData.get("slug") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    excerpt: String(formData.get("excerpt") ?? "").trim() || null,
    content: String(formData.get("content") ?? "").trim() || null,
    cover_image_url: String(formData.get("cover_image_url") ?? "").trim() || null,
    category_id: String(formData.get("category_id") ?? "").trim() || null,
    article_type: String(formData.get("article_type") ?? "article"),
    author_name: String(formData.get("author_name") ?? "").trim() || null,
    status,
    published_at: status === "published" ? new Date().toISOString() : null,
    seo_title: String(formData.get("seo_title") ?? "").trim() || null,
    seo_description: String(formData.get("seo_description") ?? "").trim() || null,
  };
}

export async function createArticle(formData: FormData) {
  await assertAdmin();
  const supabase = createAdminClient();

  const { error } = await supabase.from("articles").insert(articlePayload(formData));
  if (error) throw new Error(error.message);

  revalidatePath("/admin/articles");
  redirect("/admin/articles");
}

export async function updateArticle(id: string, formData: FormData) {
  await assertAdmin();
  const supabase = createAdminClient();

  const { error } = await supabase.from("articles").update(articlePayload(formData)).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/articles");
  revalidatePath(`/admin/articles/${id}`);
  redirect("/admin/articles");
}

export async function deleteArticle(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing article id");

  const supabase = createAdminClient();
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/articles");
}
