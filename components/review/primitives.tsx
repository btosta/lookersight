import Link from "next/link";
import type { ReactNode } from "react";
import { PRODUCT_LINKS } from "@/lib/product-links";
import { splitParagraphs } from "./utils";

export const LINK_CLASS = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";

/** Same link treatment, for text rendered on navy/dark backgrounds (e.g. the Verdict card)
 * where the default navy link text would be invisible against a navy fill. */
export const LINK_CLASS_ON_DARK =
  "font-medium text-[#93c5fd] underline decoration-[#93c5fd]/40 underline-offset-2 hover:text-white hover:decoration-white/60";

/** Turns every "official website" mention in `text` into a link to the current product's
 * /go/ redirect, and every mention of another LookerSight product's name into a link to
 * that product's review page (the current product, inferred from `href`, is excluded so a
 * product's own name in its own copy never self-links). Pass `linkClassName` to override
 * the default (navy-on-light) styling -- e.g. `LINK_CLASS_ON_DARK` on a navy background. */
export function linkify(text: string, href: string, linkClassName: string = LINK_CLASS) {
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
        <a key={i} href={href} rel="nofollow sponsored" target="_blank" className={linkClassName}>
          {part}
        </a>
      );
    }
    const match = candidates.find((p) => p.name.toLowerCase() === part.toLowerCase());
    if (match) {
      return (
        <Link key={i} href={`/reviews/${match.slug}`} className={linkClassName}>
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
