"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Result = { type: "product" | "article"; slug: string; title: string; subtitle?: string | null };

export function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const handle = setTimeout(async () => {
      const safeTerm = term.replace(/[,()%*]/g, "");
      const supabase = createClient();
      const [{ data: products }, { data: articles }] = await Promise.all([
        supabase
          .from("products")
          .select("slug,name,tagline")
          .eq("is_published", true)
          .or(
            `name.ilike.%${safeTerm}%,tagline.ilike.%${safeTerm}%,editorial->>key_ingredients_summary.ilike.%${safeTerm}%`,
          )
          .limit(5)
          .returns<{ slug: string; name: string; tagline: string | null }[]>(),
        supabase
          .from("articles")
          .select("slug,title,excerpt")
          .eq("status", "published")
          .ilike("title", `%${safeTerm}%`)
          .limit(4)
          .returns<{ slug: string; title: string; excerpt: string | null }[]>(),
      ]);
      setResults([
        ...(products ?? []).map((p) => ({ type: "product" as const, slug: p.slug, title: p.name, subtitle: p.tagline })),
        ...(articles ?? []).map((a) => ({ type: "article" as const, slug: a.slug, title: a.title, subtitle: a.excerpt })),
      ]);
      setLoading(false);
    }, 250);
    return () => clearTimeout(handle);
  }, [query]);

  const showDropdown = open && query.trim().length >= 2;

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        aria-label={open ? "Close search" : "Search"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-9 shrink-0 items-center justify-center text-white/85 transition-colors hover:text-white"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 16l-3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Mobile: a full-width bar below the header, like MobileNav's own dropdown -- an
          inline-expanding input has no room next to the logo and hamburger on narrow
          screens. sm+: a compact inline-expanding input next to the icon. */}
      {open && (
        <div className="fixed inset-x-0 top-[68px] z-30 border-t border-white/10 bg-navy p-4 sm:static sm:ml-1 sm:w-48 sm:border-0 sm:bg-transparent sm:p-0 md:w-56">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, ingredients, articles…"
            className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 outline-none focus:border-white/40 sm:py-1.5"
          />
        </div>
      )}

      {showDropdown && (
        <div className="fixed inset-x-4 top-[124px] z-30 max-h-[60vh] overflow-y-auto rounded-xl border border-sand bg-white p-2 shadow-lg sm:absolute sm:inset-x-auto sm:inset-y-auto sm:right-0 sm:top-full sm:mt-2 sm:max-h-80 sm:w-80 sm:max-w-[85vw]">
          {loading ? (
            <p className="p-3 text-sm text-soft-gray">Searching…</p>
          ) : results.length === 0 ? (
            <p className="p-3 text-sm text-soft-gray">No results for &ldquo;{query.trim()}&rdquo;</p>
          ) : (
            <ul>
              {results.map((r) => (
                <li key={`${r.type}-${r.slug}`}>
                  <Link
                    href={r.type === "product" ? `/reviews/${r.slug}` : `/articles/${r.slug}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 transition-colors hover:bg-off-white"
                  >
                    <p className="text-sm font-medium text-charcoal">{r.title}</p>
                    {r.subtitle && <p className="mt-0.5 line-clamp-1 text-xs text-soft-gray">{r.subtitle}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
