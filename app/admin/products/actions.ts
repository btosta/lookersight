"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { isValidAdminSessionToken, ADMIN_COOKIE_NAME } from "@/lib/auth";
import { cookies } from "next/headers";
import type { AffiliateLinks, PricingTier } from "@/lib/types";

async function assertAdmin() {
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  if (!isValidAdminSessionToken(token)) {
    throw new Error("Unauthorized");
  }
}

function linesToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseJson<T>(value: FormDataEntryValue | null, fallback: T, label: string): T {
  const raw = String(value ?? "").trim();
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new Error(`${label} must be valid JSON`);
  }
}

function productPayload(formData: FormData) {
  const rating = formData.get("rating");
  const price = formData.get("price");

  return {
    slug: String(formData.get("slug") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    brand: String(formData.get("brand") ?? "").trim() || null,
    category_id: String(formData.get("category_id") ?? "").trim() || null,

    tagline: String(formData.get("tagline") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim() || null,
    verdict: String(formData.get("verdict") ?? "").trim() || null,
    pros: linesToArray(formData.get("pros")),
    cons: linesToArray(formData.get("cons")),

    image_url: String(formData.get("image_url") ?? "").trim() || null,
    gallery_urls: linesToArray(formData.get("gallery_urls")),

    rating: rating ? Number(rating) : null,
    price: price ? Number(price) : null,
    currency: String(formData.get("currency") ?? "USD").trim() || "USD",

    pricing: parseJson<PricingTier[]>(formData.get("pricing"), [], "Pricing"),
    shipping_info: String(formData.get("shipping_info") ?? "").trim() || null,
    guarantee_info: String(formData.get("guarantee_info") ?? "").trim() || null,

    affiliate_platform: String(formData.get("affiliate_platform") ?? "").trim() || null,
    affiliate_links: parseJson<AffiliateLinks>(formData.get("affiliate_links"), {}, "Affiliate links"),
    default_affiliate_link: String(formData.get("default_affiliate_link") ?? "").trim() || null,

    badge: String(formData.get("badge") ?? "").trim() || null,
    is_featured: formData.get("is_featured") === "on",
    is_published: formData.get("is_published") === "on",
    published_at: formData.get("is_published") === "on" ? new Date().toISOString() : null,

    seo_title: String(formData.get("seo_title") ?? "").trim() || null,
    seo_description: String(formData.get("seo_description") ?? "").trim() || null,
  };
}

export async function createProduct(formData: FormData) {
  await assertAdmin();
  const supabase = createAdminClient();

  const { error } = await supabase.from("products").insert(productPayload(formData));
  if (error) throw new Error(error.message);

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(id: string, formData: FormData) {
  await assertAdmin();
  const supabase = createAdminClient();

  const { error } = await supabase.from("products").update(productPayload(formData)).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}`);
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing product id");

  const supabase = createAdminClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/products");
}
