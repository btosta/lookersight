import Link from "next/link";
import { Logo } from "./logo";

const COLUMNS = [
  {
    heading: "Explore",
    links: [
      { href: "/reviews", label: "Reviews" },
      { href: "/articles", label: "Articles" },
      { href: "/articles/ikaria-vs-nagano-tonic", label: "Comparisons" },
      { href: "/categories", label: "Categories" },
    ],
  },
  {
    heading: "LookerSight",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-of-use", label: "Terms of Use" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-sand bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-soft-gray">
              Independent reviews, comparisons and insights for smarter product decisions.
            </p>
          </div>

          <div className="flex gap-12">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="text-sm font-semibold text-charcoal">{col.heading}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-soft-gray transition-colors hover:text-navy"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-6 md:py-7">
          <div className="flex flex-col gap-3 text-xs text-white/70 md:flex-row md:items-start md:justify-between">
            <p className="text-white">© {new Date().getFullYear()} LookerSight. All rights reserved.</p>
            <p className="md:max-w-xl md:text-right">
              LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at
              no extra cost to you.
            </p>
          </div>
        </div>
        <p className="border-t border-white/10 px-6 py-4 text-center text-[11px] text-white/60">
          The information on this site is for informational purposes only and is not intended to diagnose, treat,
          cure, or prevent any disease. Always consult a healthcare professional before using any supplement.
        </p>
      </div>
    </footer>
  );
}
