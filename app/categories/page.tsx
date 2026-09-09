import Link from "next/link";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SectionHeading } from "@/components/section-heading";
import type { Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "Categories — LookerSight",
  description: "Browse LookerSight reviews and articles by category.",
};

export default async function CategoriesIndexPage() {
  const supabase = await createClient();
  const { data: categories, error } = await supabase.from("categories").select("*").order("name").returns<Category[]>();

  if (error) throw new Error(error.message);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading eyebrow="Categories" title="Browse by category" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories?.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="rounded-xl border border-sand bg-white p-6 transition-shadow hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-charcoal">{category.name}</h3>
            {category.description && <p className="mt-2 text-sm text-soft-gray">{category.description}</p>}
          </Link>
        ))}
      </div>
      {categories?.length === 0 && <p className="mt-6 text-soft-gray">No categories yet.</p>}
    </div>
  );
}
