import Link from "next/link";
import { Logo } from "./logo";
import { CtaLink } from "./button";
import { MobileNav } from "./mobile-nav";
import { NAV_LINKS } from "./nav-links";

export function Header() {
  return (
    <header className="relative border-b border-sand bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <CtaLink href="/reviews">Explore Reviews →</CtaLink>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
