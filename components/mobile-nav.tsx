"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "./nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-9 items-center justify-center text-white"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          {open ? (
            <path
              d="M4 4l14 14M18 4L4 18"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M3 6h16M3 11h16M3 16h16"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full border-t border-sand bg-white px-6 py-6 shadow-sm">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-charcoal"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/reviews"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex items-center gap-2 rounded-md border border-navy px-6 py-3 text-sm font-medium text-navy"
          >
            Explore Reviews →
          </Link>
        </div>
      )}
    </div>
  );
}
