import Link from "next/link";
import { Logo } from "./logo";
import { CtaLink } from "./button";
import { MobileNav } from "./mobile-nav";
import { SearchBar } from "./search-bar";
import { NAV_LINKS } from "./nav-links";

export function Header() {
  return (
    <header className="relative bg-navy">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Logo variant="light" />

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SearchBar />
          <div className="hidden md:block">
            <CtaLink href="/reviews" variant="outline-light">
              Explore Reviews →
            </CtaLink>
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
