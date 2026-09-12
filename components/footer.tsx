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
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-xs text-white/70 md:flex-row md:items-center md:justify-between md:py-7">
          <p className="text-white">© {new Date().getFullYear()} LookerSight. All rights reserved.</p>
          <p>
            LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
            extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}
