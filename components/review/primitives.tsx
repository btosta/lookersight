import Link from "next/link";
import type { ReactNode } from "react";
import { splitParagraphs } from "./utils";

export const LINK_CLASS = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";

/** Every published product's display name, for turning cross-references in editorial prose
 * (e.g. "...compared to Ikaria Lean Belly Juice...") into links to that product's review. */
const PRODUCT_LINKS = [
  { name: "Ikaria Lean Belly Juice", slug: "ikaria-lean-belly-juice" },
  { name: "Nagano Tonic", slug: "nagano-tonic" },
  { name: "KeySlim Drops", slug: "keyslim-drops" },
  { name: "Burntide", slug: "burntide" },
  { name: "GLP-1 Plus", slug: "glp-1-plus" },
  { name: "ElectroSlim", slug: "electroslim" },
  { name: "Leptozan", slug: "leptozan" },
  { name: "BellyFlush", slug: "bellyflush" },
  { name: "Gluco6", slug: "gluco6" },
  { name: "Ignitra", slug: "ignitra" },
] as const;

/** Turns every "official website" mention in `text` into a link to the current product's
 * /go/ redirect, and every mention of another LookerSight product's name into a link to
 * that product's review page (the current product, inferred from `href`, is excluded so a
 * product's own name in its own copy never self-links). */
export function linkify(text: string, href: string) {
  const currentSlug = href.match(/^\/go\/(.+)$/)?.[1];
  const candidates = PRODUCT_LINKS.filter((p) => p.slug !== currentSlug);
  const namePattern = [...candidates]
    .sort((a, b) => b.name.length - a.name.length)
    .map((p) => p.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const pattern = new RegExp(`(official website${namePattern ? `|${namePattern}` : ""})`, "i");
  const parts = text.split(pattern);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (/^official website$/i.test(part)) {
      return (
        <a key={i} href={href} rel="nofollow sponsored" className={LINK_CLASS}>
          {part}
        </a>
      );
    }
    const match = candidates.find((p) => p.name.toLowerCase() === part.toLowerCase());
    if (match) {
      return (
        <Link key={i} href={`/reviews/${match.slug}`} className={LINK_CLASS}>
          {part}
        </Link>
      );
    }
    return part;
  });
}

export function Prose({ text, href, className = "" }: { text: string; href: string; className?: string }) {
  return (
    <div className={`space-y-4 text-base leading-relaxed text-charcoal ${className}`}>
      {splitParagraphs(text).map((p, i) => (
        <p key={i}>{linkify(p, href)}</p>
      ))}
    </div>
  );
}

/** Consistent section shell: top rule, alternating tint, and one of two reading widths. */
export function ReviewSection({
  id,
  width = "prose",
  tint = false,
  className = "",
  children,
}: {
  id?: string;
  width?: "prose" | "wide";
  tint?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`border-t border-sand py-14 md:py-16 ${tint ? "bg-white" : ""} ${className}`}>
      <div className={`mx-auto px-6 ${width === "wide" ? "max-w-5xl" : "max-w-3xl"}`}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{children}</p>;
}

export function SectionTitle({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-charcoal md:text-3xl">{children}</h2>
      {subtitle && <p className="mt-2 text-base text-soft-gray">{subtitle}</p>}
    </div>
  );
}
